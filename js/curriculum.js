/* ============================================================
   SayStep — curriculum.js
   The three-level tree: level → section → group.

   A group is a slice of 10–12 sentences from ONE lesson, in the
   lesson's own order, keeping the lesson's exercise ids so every
   existing piece of progress still maps. 55-sentence lessons give
   exactly five groups of 11.

   Everything here is pure and Node-testable: no DOM, no storage.
   The views decide what to render; this module decides what
   exists and what is unlocked.
   ============================================================ */

/** Sentences per group. 55 / 11 = 5 exact groups per standard lesson. */
export const GROUP_SIZE = 11;

/** Group size bounds the curriculum was designed around. */
export const GROUP_MIN = 10;
export const GROUP_MAX = 12;

/* ---------- levels ----------
   A section belongs to the level that most of its lessons carry in
   the manifest's own CEFR field, so the tree never disagrees with
   the difficulty labels already printed on the lesson cards.      */

export const LEVELS = Object.freeze([
  {
    id: 'beginner',
    en: 'Beginner',
    ar: 'مبتدئ',
    descEn: 'Your first sentences: greet, introduce yourself, count, ask.',
    descAr: 'أول جمل ليك: سلّم، عرّف نفسك، عدّ، واسأل.',
    sections: ['numbers-time', 'family-basics', 'shopping-basics', 'getting-around', 'foundations'],
  },
  {
    id: 'elementary',
    en: 'Elementary',
    ar: 'ما قبل المتوسط',
    descEn: 'Everyday life: home, food, shopping, travel, people, health.',
    descAr: 'الحياة اليومية: البيت، الأكل، التسوق، السفر، الناس، الصحة.',
    sections: [
      'everyday-sentences',
      'daily-life', 'home-family', 'food-services',
      'travel', 'social-communication', 'health-emergency',
    ],
  },
  {
    id: 'intermediate',
    en: 'Intermediate',
    ar: 'متوسط',
    descEn: 'Work, study, rights and the specialist English around them.',
    descAr: 'الشغل والدراسة والحقوق والإنجليزي المتخصص اللي حواليهم.',
    sections: [
      'work-money', 'education-digital', 'data-analysis',
      'articles-posts', 'complex-rights', 'specialized',
    ],
  },
]);

const LEVEL_BY_ID = new Map(LEVELS.map((l) => [l.id, l]));

export function getLevel(levelId) {
  return LEVEL_BY_ID.get(String(levelId)) || null;
}

/** Which level a section sits in (null when the section is unknown). */
export function levelOfSection(sectionId) {
  for (const level of LEVELS) {
    if (level.sections.includes(sectionId)) return level;
  }
  return null;
}

/* ---------- groups ---------- */

/**
 * The groups of one manifest lesson, in reading order.
 * Ids are stable: "<lessonId>-g1", "<lessonId>-g2", …
 * `start`/`count` are indexes into the lesson's exercise list, so a
 * group session can hand the engine a slice without renumbering ids.
 */
export function groupsForLesson(lesson, size = GROUP_SIZE) {
  if (!lesson || !lesson.id) return [];
  const total = Number(lesson.exercises) || 0;
  if (total <= 0) return [];
  const out = [];
  for (let start = 0, n = 1; start < total; start += size, n += 1) {
    out.push({
      id: `${lesson.id}-g${n}`,
      lessonId: lesson.id,
      index: n,
      start,
      count: Math.min(size, total - start),
      total,
    });
  }
  return out;
}

/** Every group of one section, lessons in manifest order. */
export function groupsForSection(manifest, sectionId, size = GROUP_SIZE) {
  return (manifest || [])
    .filter((l) => l.section === sectionId)
    .flatMap((l) => groupsForLesson(l, size));
}

/**
 * The whole curriculum as a flat, ordered list of groups.
 * Order is the tree order (level → section → lesson → group), so the
 * unlock rule only ever has to look at the previous item.
 * Each group also carries its section and level ids for rendering.
 */
export function flattenGroups(manifest, size = GROUP_SIZE) {
  const out = [];
  for (const level of LEVELS) {
    for (const sectionId of level.sections) {
      const groups = groupsForSection(manifest, sectionId, size);
      for (const g of groups) {
        out.push({ ...g, sectionId, levelId: level.id, order: out.length });
      }
    }
  }
  return out;
}

/** Group counts and sentence totals per section, for the level screens. */
export function buildTree(manifest, size = GROUP_SIZE) {
  return LEVELS.map((level) => {
    const sections = level.sections.map((sectionId) => {
      const lessons = (manifest || []).filter((l) => l.section === sectionId);
      const groups = lessons.reduce(
        (n, l) => n + groupsForLesson(l, size).length, 0,
      );
      const sentences = lessons.reduce((n, l) => n + (Number(l.exercises) || 0), 0);
      return { id: sectionId, lessons: lessons.length, groups, sentences };
    });
    return {
      ...level,
      sections,
      lessons: sections.reduce((n, s) => n + s.lessons, 0),
      groups: sections.reduce((n, s) => n + s.groups, 0),
      sentences: sections.reduce((n, s) => n + s.sentences, 0),
    };
  });
}

/* ---------- progress ---------- */

/**
 * Unlocking: the first group of each section is always open, and any
 * other group opens when the group before it (in tree order) is done.
 * A learner can still jump between sections — only the chain inside a
 * section is gated, which is what "finishing a group unlocks the next"
 * means for him.
 */
export function isUnlocked(group, doneGroups) {
  if (!group) return false;
  if (group.index === 1) return true;
  const done = doneGroups instanceof Set ? doneGroups : new Set(doneGroups || []);
  if (done.has(group.id)) return true;
  const prevId = `${group.lessonId}-g${group.index - 1}`;
  return done.has(prevId);
}

/** 'done' | 'open' | 'locked', for the group row. */
export function groupStatus(group, doneGroups) {
  const done = doneGroups instanceof Set ? doneGroups : new Set(doneGroups || []);
  if (done.has(group.id)) return 'done';
  return isUnlocked(group, done) ? 'open' : 'locked';
}

/**
 * Where "continue where you stopped" points: the first group in tree
 * order that is open and not done. Null when everything is finished.
 */
export function continueTarget(groups, doneGroups) {
  const done = doneGroups instanceof Set ? doneGroups : new Set(doneGroups || []);
  for (const g of groups || []) {
    if (!done.has(g.id) && isUnlocked(g, done)) return g;
  }
  return null;
}

/** "3 of 11" — answered count for a group, clamped to the group's size. */
export function groupProgressLabel(answered, group) {
  const size = group ? group.count : GROUP_SIZE;
  const n = Math.max(0, Math.min(Number(answered) || 0, size));
  return `${n} of ${size}`;
}

/* ---------- rendering window ----------
   The group list of a section can hold hundreds of rows, so the view
   renders a window around the learner's position instead of the whole
   list. `windowGroups` returns the slice plus the index range it came
   from, which is all the view needs to place a "show more" control.   */

export function windowGroups(groups, { anchor = 0, size = 30, total = null } = {}) {
  const all = groups || [];
  const len = all.length;
  const win = Math.max(1, Math.min(Number(size) || 30, len || 1));
  const from = Math.max(0, Math.min(Number(anchor) || 0, Math.max(0, len - win)));
  const slice = all.slice(from, from + win);
  return {
    items: slice,
    from,
    to: from + slice.length,
    total: total == null ? len : total,
    hasMore: from + slice.length < len,
    hasPrev: from > 0,
  };
}
