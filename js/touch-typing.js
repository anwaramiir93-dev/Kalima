/* ============================================================
   LingoStep — touch-typing.js  (v9 keyboard-free answer surfaces)
   Typing answer surfaces for lessons, placement test and dialogue
   practice. The answer is typed on the device's OWN keyboard: a real
   <input> sits transparently over the letter slots, so tapping the
   sentence opens the Android/iOS keyboard and the letters land in the
   slots (same per-word locking, hints and punctuation policy).

   v9 BREAKING CHANGE — the built-in QWERTY touch pad is GONE.
   The old tt-keyboard (26-key layout + space + ⌫) was removed
   completely; there is no typing keyboard anywhere in the
   learning experience. Answers are built by TOUCH only:

   1) createTouchTypingField({ expected, ... })
      Dictation surface for listen-and-type / dialogue practice.
      - Letter slots grouped by word (same word-grouped track and
        punctuation policy as before — letter-track helpers).
      - The ACTIVE word is completed with letter TILES: the letters
        of the current word plus a few decoy letters, shuffled.
        Wrong letters are rejected (shake + buzz) — the same
        prefix policy as the original typing pipeline.
      - Words LOCK word-by-word: a completed word turns green and
        is frozen (cannot be deleted, edited or replaced). The
        space after it is inserted automatically.
      - Backspace (single ⌫ button) only ever removes the last
        letter of the ACTIVE word — locked words are untouchable.
        There is NO clear-all button anywhere.
      - Smart hints: revealHint() reveals the next hidden letter
        of the active word (capped at half the word, never the
        whole word) and styles it in the hint color.
      - Physical keyboards still work on desktop through a
        document-level keydown listener (no input to focus).

   2) createLetterTiles({ source, ... })
      Word/letter tile builder for fill-blank answers (original
      question + acceptedAnswers validation untouched): tiles of
      the blank word (or words for multi-word blanks), shuffled;
      tap to place, tap a placed tile to remove it, ⌫ removes the
      last one. The clear-all button was REMOVED. When the answer
      is validated correct, lockCorrect() freezes the placed tiles
      green; markIncorrect() shows the red state (never locks).

   Pure logic helpers (validateKeystroke / buildTiles) are DOM-free
   and Node-testable; the word state machine lives in
   exercise-state.js (pure, tested).
   ============================================================ */

import { splitSegments, alignTyped, isOptionalChar } from './letter-track.js';
import { createWordSession } from './exercise-state.js';
import { getSettings } from './settings.js';
import { el } from './utils.js';

/* ---------- shared feedback tones (same policy as before) ---------- */

let sharedCtx = null;

function audioCtx() {
  try {
    if (typeof window === 'undefined') return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!sharedCtx || sharedCtx.state === 'closed') sharedCtx = new Ctx();
    if (sharedCtx.state === 'suspended') sharedCtx.resume().catch(() => {});
    return sharedCtx;
  } catch {
    return null;
  }
}

function tone(freq, { dur = 0.09, delay = 0, gain = 0.06, type = 'sine' } = {}) {
  try {
    const ctx = audioCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
    osc.onended = () => {
      try { osc.disconnect(); g.disconnect(); } catch { /* ignore */ }
    };
  } catch { /* sound is optional; never block input */ }
}

function effectsEnabled() {
  try { return getSettings().soundEffects !== false; } catch { return true; }
}

function soundCorrect() { if (effectsEnabled()) tone(660, { dur: 0.07, gain: 0.045 }); }
function soundWrong() { if (effectsEnabled()) tone(180, { dur: 0.13, gain: 0.05, type: 'sawtooth' }); }
function soundComplete() {
  if (!effectsEnabled()) return;
  tone(523.25, { dur: 0.09, gain: 0.055, delay: 0 });
  tone(659.25, { dur: 0.09, gain: 0.055, delay: 0.09 });
  tone(783.99, { dur: 0.16, gain: 0.06, delay: 0.18 });
}
function soundErase() { if (effectsEnabled()) tone(440, { dur: 0.05, gain: 0.03 }); }
function soundLock() {
  if (!effectsEnabled()) return;
  tone(587.33, { dur: 0.07, gain: 0.05 });
  tone(880, { dur: 0.1, gain: 0.05, delay: 0.07 });
}

/* ============================================================
   Pure logic — Node-testable (kept for validation parity)
   ============================================================ */

/**
 * Validate one keystroke against the expected sentence.
 * Mirrors the ORIGINAL character-check policy exactly:
 *   - unmatched letters before completion  → rejected
 *   - real letters typed beyond completion → rejected (original `extraBad`)
 *   - punctuation at/after completion      → accepted & kept (grading
 *     ignores punctuation, same as the original input pipeline)
 */
export function validateKeystroke(expected, buffer, ch) {
  const candidate = String(buffer ?? '') + String(ch ?? '');
  const a = alignTyped(expected, candidate);
  const before = alignTyped(expected, String(buffer ?? ''));
  const rejected = (a.typedUsed < candidate.length && !a.complete) || a.extraBad;
  if (rejected) return { accepted: false, buffer, complete: before.complete };
  return { accepted: true, buffer: candidate, complete: a.complete, progress: a.typedUsed - before.typedUsed };
}

/**
 * Backspace over the buffer. Returns the next buffer value.
 * Trailing optional punctuation is never in the buffer (never
 * typed), so a plain slice matches the original behavior.
 */
export function backspaceBuffer(buffer) {
  return String(buffer ?? '').slice(0, -1);
}

/**
 * Build the tile list for a fill-blank answer.
 * Single-word blanks → letters; multi-word blanks → words.
 * Shuffle is deterministic-safe: short answers never render in
 * the exact expected order (that would give the answer away).
 * Returns array of string tiles.
 */
export function buildTiles(source, random = Math.random) {
  const src = String(source ?? '').trim();
  if (!src) return [];
  const multiWord = /\s/.test(src);
  const tiles = multiWord ? src.split(/\s+/) : Array.from(src);
  // Fisher–Yates on a copy
  const arr = [...tiles];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // never present the identity order for short tile sets
  const same = arr.length === tiles.length && arr.every((t, i) => t === tiles[i]);
  if (same && arr.length > 1) {
    [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];
  }
  return arr;
}

/** The characters a word may additionally require (' or -). */
export function requiredKeyChars(expected) {
  const need = new Set();
  const chars = Array.from(String(expected ?? ''));
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (/[a-z0-9]/i.test(ch)) continue;
    if (isOptionalChar(ch, chars[i - 1], chars[i + 1])) continue;
    if (ch === "'") need.add("'");
    if (ch === '-') need.add('-');
    if (ch === ' ') need.add('space');
  }
  return need;
}

/* ---------- letter tiles for the active word ---------- */

const DECOY_POOL = 'aeeiiooustnrlhcdmupgbfkwvyzxj';

/**
 * Build the tile bank for the active word: every required letter
 * (one tile per letter) plus a handful of decoys, shuffled.
 */
export function buildWordTiles(word, { extra = 6, random = Math.random } = {}) {
  const req = Array.from(String(word ?? ''));
  const decoyCount = Math.min(10, Math.max(4, Math.round(req.length * 0.8))) + (extra ?? 0);
  const pool = DECOY_POOL.split('');
  const decoys = [];
  for (let i = 0; i < decoyCount; i += 1) {
    decoys.push(pool[Math.floor(random() * pool.length)]);
  }
  const all = [...req, ...decoys];
  for (let i = all.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}

/* ============================================================
   1) Touch typing field (dictation, tile-driven, word locking)
   ============================================================ */

/**
 * Create a keyboard-free dictation field.
 * opts: {
 *   expected:      String  — the full expected sentence (unchanged content)
 *   ariaLabel:     String
 *   onChanged:     (value) => void
 *   onWrong:       () => void          (rejected letter)
 *   onWordLocked:  (index) => void     (a word just locked green)
 *   onComplete:    () => void          (sentence fully entered; fires once)
 *   onEnter:       () => void          (desktop Enter convenience)
 *   labels:        { backspace }       (space is automatic between words)
 *   tilesAria:     String
 * }
 * Returns { root, surface, getValue, isComplete, shake, render,
 *           revealHint, removeLast, setValue, destroy }.
 */
export function createTouchTypingField(opts = {}) {
  const expected = String(opts.expected ?? '');
  const labels = opts.labels || {};
  const session = createWordSession({ sentence: expected });
  const segments = splitSegments(expected);
  const targetChars = Array.from(expected);

  let completed = false;
  let destroyed = false;

  /* ----- slots surface + the device keyboard -----
     The sentence is shown as word-grouped slots (same per-word feedback:
     locked words turn green, the current letter is highlighted, hints are
     tinted). A real text input sits transparently on top of it, so tapping
     the sentence opens the phone's own keyboard and the letters land in the
     slots. No on-screen letter bank exists any more. */
  const surface = el('div', { class: 'lw-typing-surface is-touch is-input' });
  const track = el('div', { class: 'lw-letter-track', 'aria-hidden': 'true' });
  const input = el('input', {
    class: 'lw-type-input',
    type: 'text',
    inputmode: 'text',
    autocomplete: 'off',
    autocorrect: 'off',
    autocapitalize: 'none',
    spellcheck: 'false',
    enterkeyhint: 'done',
    'aria-label': opts.ariaLabel || labels.typeHere || 'Type the sentence you hear',
    dir: 'ltr',
  });
  surface.append(track, input);

  function renderSlots() {
    const views = session.wordsView();
    track.replaceChildren();
    let wordIdx = 0;
    for (const seg of segments) {
      if (seg.type === 'gap') {
        const prevLocked = wordIdx > 0 && views[wordIdx - 1] && views[wordIdx - 1].state === 'locked';
        for (let i = seg.start; i < seg.end; i += 1) {
          track.append(el('span', { class: `lw-word-gap ${prevLocked ? 'is-filled' : 'is-empty'}` }));
        }
        continue;
      }
      const view = views[wordIdx] || { state: 'empty', progress: 0, revealed: [] };
      const word = el('span', { class: `lw-word is-${view.state}` });
      let reqIdx = 0;
      for (let i = seg.start; i < seg.end; i += 1) {
        const expectedChar = targetChars[i] ?? '';
        if (isOptionalChar(expectedChar, targetChars[i - 1], targetChars[i + 1])) {
          const slot = el('span', {
            class: `lw-letter-slot is-punctuation ${view.state === 'locked' ? 'is-locked' : ''}`,
            text: expectedChar,
          });
          word.append(slot);
          continue;
        }
        const pos = reqIdx;
        reqIdx += 1;
        let cls = 'lw-letter-slot';
        if (view.state === 'locked') cls += ' is-locked is-filled';
        else if (pos < view.progress) cls += view.revealed[pos] ? ' is-filled is-hint' : ' is-filled';
        else if (view.state === 'active' && pos === view.progress) cls += ' is-current';
        else cls += ' is-empty';
        const slot = el('span', { class: cls });
        if (view.state === 'locked' || pos < view.progress) slot.textContent = expectedChar;
        word.append(slot);
      }
      track.append(word);
      wordIdx += 1;
    }
    surface.classList.toggle('is-complete', completed);
  }

  /** Keep the (invisible) input value equal to the accepted session value. */
  function syncInput() {
    if (input.value !== session.getValue()) input.value = session.getValue();
  }

  function shake() {
    surface.classList.remove('lw-shake');
    void surface.offsetWidth;
    surface.classList.add('lw-shake');
    window.setTimeout(() => surface.classList.remove('lw-shake'), 420);
  }

  /** Feed typed text into the validated word session. */
  function applyTyped(raw) {
    if (destroyed || completed) return;
    const next = String(raw ?? '').replace(/[\r\n]+/g, ' ');
    const current = session.getValue();
    if (next === current) { syncInput(); return; }

    // Shorter: the user deleted characters (possibly several at once).
    if (next.length < current.length) {
      let guard = 0;
      while (session.getValue().length > next.length && guard < 200) {
        const r = session.removeLastLetter();
        if (!r.removed) break;
        guard += 1;
      }
      soundErase();
      renderSlots();
      syncInput();
      if (typeof opts.onChanged === 'function') opts.onChanged(session.getValue());
      return;
    }

    // Longer: accept only the characters the session allows; reject the rest.
    let typed = next.slice(current.length);
    let rejected = false;
    for (const ch of Array.from(typed)) {
      if (ch === ' ' && session.activeWordIndex() < 0) { rejected = true; continue; }
      const res = session.placeLetter(String(ch).toLowerCase());
      if (!res.accepted) { rejected = true; break; }
      if (res.wordLocked) {
        soundLock();
        if (typeof opts.onWordLocked === 'function') opts.onWordLocked(session.activeWordIndex());
      }
      if (res.sessionComplete) {
        completed = true;
        renderSlots();
        syncInput();
        soundComplete();
        if (typeof opts.onChanged === 'function') opts.onChanged(session.getValue());
        if (typeof opts.onComplete === 'function') opts.onComplete();
        return;
      }
    }
    if (rejected) {
      // Wrong letter: the active word restarts from its first slot. Words
      // already completed stay locked; the shake and buzz stay the same.
      try { session.resetActiveWord(); } catch { /* older session object */ }
      soundWrong();
      shake();
      if (typeof opts.onWrong === 'function') opts.onWrong();
    } else {
      soundCorrect();
    }
    renderSlots();
    syncInput();
    if (typeof opts.onChanged === 'function') opts.onChanged(session.getValue());
  }

  input.addEventListener('input', () => applyTyped(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (typeof opts.onEnter === 'function') opts.onEnter();
    }
  });
  // Tapping anywhere on the sentence focuses the real input.
  surface.addEventListener('click', () => {
    if (destroyed) return;
    input.focus({ preventScroll: true });
  });

  /* ----- keep the field visible while the on-screen keyboard is open ----- */
  let vvHandler = null;
  function bindKeyboardInsets() {
    const vv = window.visualViewport;
    if (!vv) return;
    vvHandler = () => {
      const hidden = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty('--kb-inset', `${Math.round(hidden)}px`);
      document.body.classList.toggle('kb-open', hidden > 80);
    };
    vv.addEventListener('resize', vvHandler);
    vv.addEventListener('scroll', vvHandler);
    vvHandler();
  }
  function unbindKeyboardInsets() {
    const vv = window.visualViewport;
    if (vv && vvHandler) {
      vv.removeEventListener('resize', vvHandler);
      vv.removeEventListener('scroll', vvHandler);
    }
    document.documentElement.style.setProperty('--kb-inset', '0px');
    document.body.classList.remove('kb-open');
  }
  bindKeyboardInsets();
  input.addEventListener('focus', () => {
    // bring the sentence into view above the keyboard
    window.setTimeout(() => {
      try {
        // only move the page when the sentence is actually out of view,
        // so opening a lesson never scrolls its title under the header
        const r = surface.getBoundingClientRect();
        const vh = window.innerHeight || 0;
        if (r.top < 84 || r.bottom > vh - 140) {
          surface.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      } catch { /* ignore */ }
    }, 250);
  });

  /** Backspace for the ACTIVE word only (locked words are protected). */
  function removeLast() {
    if (destroyed) return;
    const r = session.removeLastLetter();
    if (!r.removed) { shake(); return; }
    soundErase();
    renderSlots();
    syncInput();
    if (typeof opts.onChanged === 'function') opts.onChanged(session.getValue());
  }

  /** Smart hint: reveal the next hidden letter of the active word. */
  function revealHint() {
    if (destroyed || completed) return { revealed: false, reason: 'complete' };
    const res = session.revealFirstLetter();
    if (res.revealed) {
      renderSlots();
      syncInput();
      if (res.wordLocked) {
        soundLock();
        if (typeof opts.onWordLocked === 'function') opts.onWordLocked(session.activeWordIndex());
        if (res.sessionComplete) {
          completed = true;
          renderSlots();
          soundComplete();
          if (typeof opts.onComplete === 'function') opts.onComplete();
        }
      }
      if (typeof opts.onChanged === 'function') opts.onChanged(session.getValue());
    }
    return res;
  }

  const root = el('div', { class: 'tt-field wt-field' }, [surface]);

  renderSlots();
  syncInput();

  // Open the keyboard straight away: this screen only exists to type.
  window.setTimeout(() => {
    if (!destroyed) { try { input.focus({ preventScroll: true }); } catch { /* ignore */ } }
  }, 120);

  return {
    root,
    surface,
    input,
    focus: () => { try { input.focus({ preventScroll: true }); } catch { /* ignore */ } },
    getValue: () => session.getValue(),
    setValue: (v) => {
      session.reset();
      completed = false;
      surface.classList.remove('is-complete');
      for (const ch of Array.from(String(v ?? ''))) {
        if (ch === ' ') continue;
        session.placeLetter(ch.toLowerCase());
      }
      renderSlots();
      syncInput();
    },
    isComplete: () => completed || session.isComplete(),
    shake,
    render: () => { renderSlots(); syncInput(); },
    revealHint,
    removeLast,
    wordsView: () => session.wordsView(),
    activeWordIndex: () => session.activeWordIndex(),
    destroy() {
      destroyed = true;
      unbindKeyboardInsets();
    },
  };
}

/* ============================================================
   2) Letter/word tiles (fill-blank)
   ============================================================ */

/**
 * Create a tile-based answer builder for fill-blank exercises.
 * opts: {
 *   source:      String — the blank word (or multi-word phrase)
 *   ariaLabel:   String
 *   labels:      { backspace }        (clear-all button REMOVED in v9)
 *   onChanged:   (value) => void
 *   onComplete:  () => void          (all tiles placed)
 * }
 * Returns { root, getValue, isComplete, reset, lockCorrect,
 *           markIncorrect, shake, destroy }.
 * The value is built ONLY from taps; validation stays with the
 * original checkAnswer(acceptedAnswers) pipeline. Nothing locks
 * until the engine confirms the answer is correct.
 */
export function createLetterTiles(opts = {}) {
  const labels = opts.labels || {};
  const source = String(opts.source ?? '');
  const target = source.trim();

  let locked = false;
  let completed = false;

  const root = el('div', { class: 'tiles-field typed-field', dir: 'ltr' });
  const input = el('input', {
    class: 'typed-blank-input',
    type: 'text',
    inputmode: 'text',
    autocomplete: 'off',
    autocorrect: 'off',
    autocapitalize: 'none',
    spellcheck: 'false',
    enterkeyhint: 'done',
    'aria-label': opts.ariaLabel || labels.typeHere || 'Type the missing word',
    placeholder: opts.placeholder || '',
    dir: 'ltr',
  });
  root.append(input);

  function emit() {
    if (typeof opts.onChanged === 'function') opts.onChanged(input.value);
    if (!locked && !completed && input.value.trim().length >= target.length) {
      completed = true;
      if (typeof opts.onComplete === 'function') opts.onComplete();
    }
  }

  input.addEventListener('input', () => {
    if (locked) return;
    if (completed && input.value.trim().length < target.length) completed = false;
    emit();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (typeof opts.onEnter === 'function') opts.onEnter();
    }
  });

  function getValue() { return input.value; }

  /** Engine confirmed the answer is correct → freeze green. */
  function lockCorrect() {
    locked = true;
    root.classList.add('is-locked');
    input.disabled = true;
    input.setAttribute('aria-label', `${opts.ariaLabel || 'Answer'}: ${input.value}`);
    soundLock();
  }

  /** Engine confirmed the answer is wrong → red state (editable). */
  function markIncorrect() {
    root.classList.remove('is-wrong');
    void root.offsetWidth;
    root.classList.add('is-wrong');
    window.setTimeout(() => root.classList.remove('is-wrong'), 700);
  }

  function reset() {
    if (locked) return;
    input.value = '';
    completed = false;
    emit();
  }

  function shake() {
    root.classList.remove('lw-shake');
    void root.offsetWidth;
    root.classList.add('lw-shake');
    window.setTimeout(() => root.classList.remove('lw-shake'), 420);
  }

  return {
    root,
    input,
    focus: () => { try { input.focus({ preventScroll: true }); } catch { /* ignore */ } },
    getValue,
    isComplete: () => completed || input.value.trim().length >= target.length,
    reset,
    lockCorrect,
    markIncorrect,
    shake,
    destroy() { root.remove(); },
  };
}
