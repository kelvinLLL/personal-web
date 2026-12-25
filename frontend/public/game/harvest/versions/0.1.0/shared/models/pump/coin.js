import { group, part, stroke, tube, turned } from '../kit.js';

export const meta = {
  id: 'coin', name: '金币', game: 'pump', params: {},
  clips: [{ id: 'spin', bake: true }, { id: 'popIn', bake: true }, { id: 'coinArc', options: { to: { x: 0.35, y: 0, z: 0 }, height: 0.35 } }, { id: 'bounce', bake: true }],
};

/** A coin standing on its edge with a raised yuan sign on both faces. */
export function build() {
  const upright = { at: [0, 0.3, 0], turn: [Math.PI / 2, 0, 0] };
  const sign = [[[0, -0.13], [0, 0.02]], [[0, 0.02], [-0.1, 0.14]], [[0, 0.02], [0.1, 0.14]], [[-0.08, 0], [0.08, 0]], [[-0.08, -0.06], [0.08, -0.06]]];
  return group('coin', [
    part('face', tube(0.26, 0.26, 0.05, 18, { at: [0, -0.025, 0] }), 'amber', upright),
    part('rim', turned([[0.23, -0.04], [0.3, -0.04], [0.3, 0.04], [0.23, 0.04], [0.23, -0.04]], 18), 'gold', upright),
    part('sign', sign.map(([from, to]) => stroke(from, to, 0.035, 0.075)), 'brass', { at: [0, 0.3, 0] }),
  ]);
}
