/**
 * Building blocks for a market whose future is drawn before play: chance cannot depend on what the player does, and
 * what the player is told in advance is always true. Times are in whatever the game counts, seconds or lots.
 */
import { EPSILON } from '../core/math.js';

/**
 * Draws a list of things to come.
 * @param {{ first: number, next: (at: number) => number, until: number, draw?: (at: number) => object }} options
 *   `draw` gives the details of one entry and is called before `next`
 * @returns {{ at: number }[]} entries before `until`, in order of time
 */
export function drawSchedule({ first, next, until, draw = () => ({}) }) {
  const schedule = [];
  for (let at = first; at < until; at = next(at)) schedule.push({ at, ...draw(at) });
  return schedule;
}

/** What lies at most `ahead` from now: the announcements, or the shocks whose warning is on. */
export const upcoming = (schedule, now, ahead) =>
  schedule.filter(({ at }) => at > now + EPSILON && at <= now + ahead + EPSILON);

/** @returns {number[]} a new list for the line on screen, holding the newest `limit` values */
export const extendHistory = (history, value, limit) => [...history.slice(1 - limit), value];

/** @returns {'up' | 'down' | 'flat'} */
export function directionOf(change, flatBelow) {
  if (Math.abs(change) < flatBelow) return 'flat';
  return change > 0 ? 'up' : 'down';
}
