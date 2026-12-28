/* ============================================================
   SayStep — group-progress.js
   Completion of curriculum groups (a slice of 10–12 sentences from
   one lesson). Kept separate from lesson state so a group session
   never marks a whole lesson finished: a lesson is done when all of
   its groups are done, which `lessonCompleteFromGroups` answers.

   Storage: one kv record, so backup/export keeps carrying it.
   Node-safe: storage.js falls back to memory outside the browser.
   ============================================================ */

import { kvGet, kvSet } from './storage.js';
import { groupsForLesson } from './curriculum.js';

const K_GROUPS = 'groupProgress';

/** { done: { [groupId]: timestamp }, answered: { [groupId]: n } } */
async function readAll() {
  const raw = await kvGet(K_GROUPS, {});
  const done = raw && typeof raw.done === 'object' && raw.done ? raw.done : {};
  const answered = raw && typeof raw.answered === 'object' && raw.answered ? raw.answered : {};
  return { done, answered };
}

/** Set of finished group ids. */
export async function getDoneGroupIds() {
  const { done } = await readAll();
  return new Set(Object.keys(done));
}

/** Map of group id → answered count, for the "3 of 11" line. */
export async function getAnsweredByGroup() {
  const { answered } = await readAll();
  return { ...answered };
}

export async function markGroupDone(groupId, answeredCount = null) {
  if (!groupId) return;
  const all = await readAll();
  all.done[groupId] = Date.now();
  if (answeredCount != null) all.answered[groupId] = Number(answeredCount) || 0;
  await kvSet(K_GROUPS, all);
}

/** Live count while a group session runs, so the row shows real progress. */
export async function setGroupAnswered(groupId, n) {
  if (!groupId) return;
  const all = await readAll();
  const value = Math.max(0, Number(n) || 0);
  if ((all.answered[groupId] || 0) === value) return;
  all.answered[groupId] = value;
  await kvSet(K_GROUPS, all);
}

/** A lesson counts as complete when every one of its groups is done. */
export function lessonCompleteFromGroups(lesson, doneGroups) {
  const groups = groupsForLesson(lesson);
  if (!groups.length) return false;
  const done = doneGroups instanceof Set ? doneGroups : new Set(doneGroups || []);
  return groups.every((g) => done.has(g.id));
}

/** Progress for one group: how many of its sentences are finished. */
export function groupAnswered(group, answeredMap) {
  if (!group) return 0;
  const map = answeredMap || {};
  return Math.max(0, Math.min(Number(map[group.id]) || 0, group.count));
}
