import { ball, box, group, part, ring, set, slab, tube } from '../kit.js';
import { arm, body } from '../figure.js';
import { build as buildPaddle } from './paddle.js';

const LOOKS = {
  lady: { coat: 'wine', trousers: 'mahogany', skin: 'skin', paddle: 'blue' },
  gentleman: { coat: 'navy', trousers: 'slate', skin: 'skinDark', paddle: 'red' },
  collector: { coat: 'tealDark', trousers: 'walnut', skin: 'skin', paddle: 'orange' },
};

const HEADWEAR = {
  lady: () => [
    part('hair', [ball(0.31, 1, { at: [0, 0.31, -0.05], size: [1.04, 0.98, 0.9] }), ball(0.13, 1, { at: [0, 0.66, -0.06] })], 'mahogany'),
    part('earrings', [-0.29, 0.29].map((x) => ball(0.035, 0, { at: [x, 0.14, 0.04] })), 'gold'),
  ],
  gentleman: () => [
    part('hat', [tube(0.4, 0.4, 0.04, 12, { at: [0, 0.44, 0] }), tube(0.26, 0.24, 0.28, 10, { at: [0, 0.46, 0] })], 'ink'),
    part('hatBand', tube(0.267, 0.263, 0.06, 10, { at: [0, 0.48, 0] }), 'red'),
  ],
  collector: () => [
    part('hair', ball(0.31, 1, { at: [0, 0.32, -0.06], size: [1.02, 0.92, 0.88] }), 'steel'),
    part('glasses', [...[-0.1, 0.1].map((x) => ring(0.085, 0.014, 4, 10, { at: [x * 1.08, 0.25, 0.292] })), box(0.05, 0.016, 0.016, { at: [0, 0.27, 0.295] })], 'brass'),
  ],
};

/** The arm turns this far to hold the paddle up. */
const LIFT = { height: 0, tilt: 2.5 };

export const meta = {
  id: 'bidder', name: '竞拍者', game: 'gavel',
  params: {
    look: { name: '样子', options: { lady: '夫人', gentleman: '绅士', collector: '藏家' }, default: 'gentleman' },
    number: { name: '号码', min: 1, max: 99, step: 1, default: 12 },
  },
  clips: [
    { id: 'raise', part: 'armRight', options: LIFT, bake: true }, { id: 'lower', part: 'armRight', options: LIFT, after: 'raise', bake: true },
    { id: 'nod', part: 'head', bake: true }, { id: 'idleBreathe' }, { id: 'popIn', bake: true }, { id: 'bounce', bake: true },
  ],
};

/** A guest with a numbered paddle in the right hand. */
export function build({ look = 'gentleman', number = 12 } = {}) {
  const style = LOOKS[look];
  const paddle = buildPaddle({ number, colour: style.paddle });
  // Upside down in the hanging hand, so it stands upright once the arm is up.
  paddle.position.set(0, -0.3, 0.02);
  paddle.rotation.x = LIFT.tilt;
  paddle.scale.setScalar(0.85);
  const lapels = set(slab([[-0.1, 0.16], [0, -0.12], [0.1, 0.16]], 0.03), { at: [0, 0.8, 0.225], turn: [-0.16, 0, 0] });
  return group('bidder', [
    ...body({ ...style, headwear: HEADWEAR[look]() }),
    part('shirt', lapels, 'white'),
    arm('armLeft', 1, { sleeve: style.coat, skin: style.skin }),
    arm('armRight', -1, { sleeve: style.coat, skin: style.skin, held: [paddle], turn: [0, 0, -0.34] }),
  ]);
}
