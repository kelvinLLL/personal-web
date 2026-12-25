/**
 * Upgrades with levels. A catalog maps an id to { name, effect, costs: price per level, ... }; `levels` maps the ids
 * on offer to the level owned. The game keeps its own money and applies the effects.
 */

/** @param {string[]} ids the upgrades on offer */
export const newLevels = (ids) => Object.fromEntries(ids.map((id) => [id, 0]));

/** The next price, or null when nothing is left to buy. */
const nextCost = (catalog, levels, id) => (Object.hasOwn(levels, id) ? catalog[id].costs[levels[id]] ?? null : null);

/** @returns {{ id, name, effect, level, maxLevel, cost: number | null, affordable: boolean }[]} the shop as drawn on screen */
export function shopItems(catalog, levels, money) {
  return Object.entries(levels).map(([id, level]) => {
    const { name, effect, costs } = catalog[id];
    const cost = nextCost(catalog, levels, id);
    return { id, name, effect, level, maxLevel: costs.length, cost, affordable: cost !== null && cost <= money };
  });
}

/**
 * Raises one level if the money suffices. The caller takes `cost` out of its own purse.
 * @returns {{ id: string, level: number, cost: number } | null} null when refused
 */
export function buyLevel(catalog, levels, money, id) {
  const cost = nextCost(catalog, levels, id);
  if (cost === null || cost > money) return null;
  levels[id] += 1;
  return { id, level: levels[id], cost };
}
