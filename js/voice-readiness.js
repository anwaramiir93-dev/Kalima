/* ============================================================
   voice-readiness.js — when is speech actually usable?

   Browsers expose the Web Speech API even when no voice is loaded
   yet. Chrome on Android returns an EMPTY list from getVoices()
   until the engine finishes initialising and fires 'voiceschanged'
   (often a second or two after load, sometimes only after the first
   user gesture). Deciding "no voice" from that first empty read put
   devices that do have a voice into reading mode forever.

   This module answers one question, with injectable inputs so the
   behaviour can be tested outside a browser: wait a bounded time for
   an English voice, and never report a negative that a later
   voiceschanged event can overturn.
   ============================================================ */

const isEnglish = (v) => ((v && v.lang) || '').toLowerCase().replace('_', '-').startsWith('en');

function defaultSynth() {
  try {
    if (typeof window !== 'undefined' && window.speechSynthesis) return window.speechSynthesis;
  } catch { /* ignore */ }
  return null;
}

/**
 * Resolve with the current English voices, waiting up to `timeoutMs`
 * for the engine to publish them.
 *
 * @param {object}   [opts]
 * @param {Function} [opts.getVoices]        () => Voice[]        (default: speechSynthesis.getVoices)
 * @param {Function} [opts.addVoicesListener] (fn) => void        (default: speechSynthesis 'voiceschanged')
 * @param {number}   [opts.timeoutMs]        how long to wait      (default 2000)
 * @param {number}   [opts.pollMs]           backstop poll         (default 100)
 * @returns {Promise<Voice[]>} English voices, possibly empty.
 */
export function waitForEnglishVoices(opts = {}) {
  const synth = defaultSynth();
  const getVoices = opts.getVoices || (synth ? () => synth.getVoices() || [] : () => []);
  const addListener = opts.addVoicesListener
    || (synth && typeof synth.addEventListener === 'function'
      ? (fn) => synth.addEventListener('voiceschanged', fn)
      : () => {});
  const timeoutMs = Number.isFinite(opts.timeoutMs) ? opts.timeoutMs : 2000;
  const pollMs = Number.isFinite(opts.pollMs) ? opts.pollMs : 100;

  const read = () => {
    let all = [];
    try { all = getVoices() || []; } catch { all = []; }
    return all.filter(isEnglish);
  };

  const now = read();
  if (now.length) return Promise.resolve(now);

  return new Promise((resolve) => {
    let settled = false;
    let timer = null;
    let poll = null;

    const finish = (voices) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      if (poll) clearInterval(poll);
      resolve(voices);
    };

    // A late 'voiceschanged' is the normal path on Android Chrome.
    try {
      addListener(() => {
        const voices = read();
        if (voices.length) finish(voices);
      });
    } catch { /* ignore */ }

    // Backstop for engines that populate the list without an event.
    poll = setInterval(() => {
      const voices = read();
      if (voices.length) finish(voices);
    }, pollMs);

    timer = setTimeout(() => finish(read()), timeoutMs);
  });
}

/**
 * Decide the audio path for a session step.
 *
 * `mode` is 'audio' when an English voice exists, 'reading' otherwise.
 * A negative answer is never sticky: call it again (e.g. when the user
 * taps Listen) and a voice that has appeared since is picked up.
 *
 * @param {object}   [opts] same as waitForEnglishVoices, plus:
 * @param {Function} [opts.speak] optional; called with the first voice when
 *                                the audio path is chosen, so a test can
 *                                prove the audio path is actually taken.
 * @returns {Promise<{mode:'audio'|'reading', voices:Voice[], played:boolean}>}
 */
export async function resolveAudioPath(opts = {}) {
  const voices = await waitForEnglishVoices(opts);
  if (!voices.length) return { mode: 'reading', voices, played: false };
  let played = false;
  if (typeof opts.speak === 'function') {
    try { opts.speak(voices[0]); played = true; } catch { played = false; }
  }
  return { mode: 'audio', voices, played };
}

export { isEnglish };
