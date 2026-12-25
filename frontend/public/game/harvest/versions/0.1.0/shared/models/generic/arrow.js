import { group, part, slab } from '../kit.js';

/** Colours follow the Chinese market convention: red rises, green falls. */
const LOOKS = { up: { colour: 'red', turn: 0 }, down: { colour: 'leafDark', turn: Math.PI } };
const OUTLINE = [[-0.15, -0.45], [0.15, -0.45], [0.15, 0.02], [0.4, 0.02], [0, 0.45], [-0.4, 0.02], [-0.15, 0.02]];

const arrow = (id, name, direction) => ({
  meta: { id, name, game: 'generic', params: {}, clips: [{ id: 'popIn', bake: true }, { id: 'bounce', bake: true }, { id: 'nod', bake: true }] },
  build: () => group(id, [part('arrow', slab(OUTLINE, 0.2), LOOKS[direction].colour, { at: [0, 0.45, 0], turn: [0, 0, LOOKS[direction].turn] })]),
});

export const arrowUp = arrow('arrowUp', '上涨箭头', 'up');
export const arrowDown = arrow('arrowDown', '下跌箭头', 'down');
