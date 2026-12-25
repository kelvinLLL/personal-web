import { digits, group, part, set, tube } from '../kit.js';

const LIFT = { height: 0.35, tilt: 0.2 };

export const meta = {
  id: 'paddle', name: '号码牌', game: 'gavel',
  params: {
    number: { name: '号码', min: 1, max: 99, step: 1, default: 7 },
    colour: { name: '颜色', options: { red: '红', blue: '蓝', leafDark: '绿', orange: '橙' }, default: 'red' },
  },
  clips: [{ id: 'raise', options: LIFT, bake: true }, { id: 'lower', options: LIFT, after: 'raise', bake: true }, { id: 'popIn', bake: true }, { id: 'shudder', bake: true }],
};

/** A bidder's paddle: a coloured disc on a stick, with its number on both faces. */
export function build({ number = 7, colour = 'red' } = {}) {
  const facing = { turn: [Math.PI / 2, 0, 0] };
  const both = (make) => [make(), set(make(), { turn: [0, Math.PI, 0] })];
  const face = both(() => tube(0.21, 0.21, 0.012, 18, { at: [0, 0, 0.02], ...facing }));
  const number3d = digits(number, 0.21, 0.012).flatMap((piece) => both(() => piece.clone().translate(0, 0, 0.037)));
  return group('paddle', [
    part('stick', tube(0.028, 0.024, 0.34, 6), 'oak'),
    part('disc', tube(0.26, 0.26, 0.04, 18, { at: [0, 0, -0.02], ...facing }), colour, { at: [0, 0.56, 0] }),
    part('plate', face, 'white', { at: [0, 0.56, 0] }),
    part('number', number3d, 'ink', { at: [0, 0.56, 0] }),
  ]);
}
