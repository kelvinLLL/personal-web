/** Small helpers for the page around a game. The only place where chance is not seeded. */

export const randomSeed = () => Math.floor(Math.random() * 1e9);

/** A playtester's label ends up in a file name, so it is letters, digits, dashes and underscores only. */
const WHO = /^[\p{L}\p{N}_-]{1,24}$/u;

/**
 * Reads ?variant=, ?seed= and ?who= from the address.
 * @param {string} search location.search
 * @param {object} variants the game's variants by name; "moving" is the default
 * @returns {{ variant: string, seed: number, who: string }} who: the playtester's label, or '' when nobody is named
 */
export function sessionFromUrl(search, variants) {
  const params = new URLSearchParams(search);
  const variant = params.get('variant');
  const seed = params.get('seed') ?? '';
  const who = params.get('who') ?? '';
  return {
    variant: Object.hasOwn(variants, variant) ? variant : 'moving',
    seed: /^\d+$/.test(seed) ? Number(seed) : randomSeed(),
    who: WHO.test(who) ? who : '',
  };
}

/** Lets the player save data as a JSON file. */
export function downloadJson(name, data) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
}
