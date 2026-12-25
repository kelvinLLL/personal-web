import { box, digits, group, part, slab } from '../kit.js';

const TRENDS = { up: ['red', 0], down: ['leafDark', Math.PI] };
const ARROW = [[-0.035, -0.1], [0.035, -0.1], [0.035, 0], [0.1, 0], [0, 0.11], [-0.1, 0], [-0.035, 0]];

export const meta = {
  id: 'priceBoard', name: '价格牌', game: 'harvest',
  params: {
    price: { name: '价格', min: 1, max: 99, step: 1, default: 28 },
    trend: { name: '走势', options: { up: '涨', flat: '平', down: '跌' }, default: 'up' },
  },
  clips: [{ id: 'popIn', bake: true }, { id: 'bounce', bake: true }, { id: 'nod', options: { angle: 0.15 }, bake: true }, { id: 'shudder', bake: true }],
};

/** A roadside board with a price and, unless the trend is flat, an arrow: red for up, green for down. */
export function build({ price = 28, trend = 'up' } = {}) {
  const face = 0.055;
  const parts = [
    part('posts', [-0.4, 0.4].map((x) => box(0.08, 1.24, 0.08, { at: [x, 0.62, -0.03] })), 'walnut'),
    part('panel', box(0.96, 0.6, 0.08, { at: [0, 0.86, 0.01] }), 'oak'),
    part('slate', box(0.84, 0.48, 0.02, { at: [0, 0.86, face] }), 'navy'),
    part('roof', [-1, 1].map((side) => box(0.6, 0.05, 0.26, { at: [side * 0.26, 1.27, 0], turn: [0, 0, -side * 0.3] })), 'red'),
    part('price', digits(price, 0.3, 0.02), 'cream', { at: [trend === 'flat' ? 0 : -0.12, 0.86, face + 0.015] }),
  ];
  if (trend !== 'flat') {
    const [colour, turn] = TRENDS[trend];
    parts.push(
      part('badge', box(0.24, 0.3, 0.012, { at: [0.27, 0.86, face + 0.012] }), 'cream'),
      part('trend', slab(ARROW, 0.02), colour, { at: [0.27, 0.86, face + 0.025], turn: [0, 0, turn] }),
    );
  }
  return group('priceBoard', parts);
}
