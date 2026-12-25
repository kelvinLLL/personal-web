import { bar, box, group, part, tube, turned } from '../kit.js';
import { SHOULDER, arm, body } from '../figure.js';

const HOE = { axis: 'x', angle: -1.1, duration: 0.6 };
/** How far the working arm reaches forward at rest. */
const REACH = -0.95;

export const meta = {
  id: 'helper', name: '帮手', game: 'harvest', params: {},
  clips: [{ id: 'slam', name: '锄地', part: 'armRight', options: HOE, bake: true }, { id: 'nod', part: 'head', bake: true }, { id: 'idleBreathe' }, { id: 'bounce', bake: true }, { id: 'popIn', bake: true }],
};

/** Moves a geometry from model space into the space of the reaching right arm. */
const inHand = (geometry) => geometry.translate(SHOULDER[0], -SHOULDER[1], 0).rotateX(-REACH);

/** A farmhand in overalls and a straw hat, hoe on the ground in front. */
export function build() {
  const x = -SHOULDER[0];
  return group('helper', [
    ...body({
      coat: 'cream', trousers: 'blue', skin: 'skin',
      headwear: [
        part('hatBrim', turned([[0.001, 0.4], [0.45, 0.39], [0.45, 0.42], [0.001, 0.46]], 12), 'straw'),
        part('hatCrown', turned([[0.27, 0.42], [0.24, 0.58], [0.14, 0.65], [0.001, 0.66]], 10), 'straw'),
        part('hatBand', tube(0.276, 0.266, 0.06, 10, { at: [0, 0.44, 0] }), 'red'),
      ],
    }),
    part('overalls', [
      turned([[0.001, 0.4], [0.262, 0.4], [0.286, 0.58], [0.278, 0.68], [0.001, 0.68]], 8), box(0.26, 0.22, 0.05, { at: [0, 0.76, 0.24], turn: [-0.12, 0, 0] }),
      ...[-0.1, 0.1].map((side) => bar([side, 0.84, 0.235], [side * 1.1, 1.0, 0.09], 0.025, 4)),
    ], 'blue'),
    part('buttons', [-0.09, 0.09].map((side) => box(0.04, 0.04, 0.02, { at: [side, 0.835, 0.262] })), 'gold'),
    arm('armLeft', 1, { sleeve: 'cream', skin: 'skin' }),
    arm('armRight', -1, {
      sleeve: 'cream', skin: 'skin', turn: [REACH, 0, 0],
      held: [
        part('pole', inHand(bar([x, 1.12, 0.06], [x, 0.06, 0.62], 0.024, 5)), 'walnut'),
        part('hoe', inHand(box(0.2, 0.03, 0.17, { at: [x, 0.05, 0.56], turn: [0.6, 0, 0] })), 'steel'),
      ],
    }),
  ]);
}
