/** Slack for comparing times that were summed up from steps. */
export const EPSILON = 1e-9;

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const sum = (list) => list.reduce((a, b) => a + b, 0);

/** @returns {number} NaN for an empty list */
export const mean = (list) => sum(list) / list.length;

const sorted = (list) => [...list].sort((a, b) => a - b);

/** @returns {number} the middle value, or the average of the two middle ones */
export function median(list) {
  const values = sorted(list);
  return (values[Math.floor((values.length - 1) / 2)] + values[Math.ceil((values.length - 1) / 2)]) / 2;
}

/** @returns {number} the value with a share `q` of the list below it; NaN for an empty list */
export const quantile = (list, q) => sorted(list)[Math.floor((list.length - 1) * q)] ?? NaN;

/** @returns {number} the share of the list that passes the test */
export const share = (list, test) => list.filter(test).length / list.length;
