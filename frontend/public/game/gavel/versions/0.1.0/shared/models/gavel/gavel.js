import { box, group, part, tube, turned } from '../kit.js';

export const meta = {
  id: 'gavel', name: '拍卖槌', game: 'gavel', params: {},
  clips: [{ id: 'slam', part: 'swing', options: { angle: -0.9 }, bake: true }, { id: 'popIn', bake: true }, { id: 'shudder', bake: true }],
};

/** Where the hand holds it; the gavel swings around this point. */
const GRIP = [0.42, 0.19, 0];

/** A gavel resting on its striking face, the handle pointing to +X. `swing` turns around the grip. */
export function build() {
  const alongHandle = { at: [0.3, 0, 0], turn: [0, 0, Math.PI / 2] };
  return group('gavel', [group('swing', [
    group('mallet', [
      part('head', turned([[0.001, 0], [0.12, 0], [0.15, 0.03], [0.15, 0.09], [0.115, 0.12], [0.115, 0.26], [0.15, 0.29], [0.15, 0.35], [0.12, 0.38], [0.001, 0.38]], 14), 'walnut'),
      part('bands', [0.118, 0.236].map((y) => tube(0.125, 0.125, 0.026, 14, { at: [0, y, 0] })), 'gold'),
    ], { at: [-0.74, -GRIP[1], 0] }),
    part('handle', turned([[0.001, 0], [0.045, 0.01], [0.055, 0.08], [0.036, 0.2], [0.032, 0.62], [0.045, 0.7], [0.03, 0.99]], 8), 'oak', alongHandle),
    part('collar', tube(0.05, 0.05, 0.05, 8, { at: [-0.6, 0, 0], turn: [0, 0, Math.PI / 2] }), 'gold'),
  ], { at: GRIP })]);
}
