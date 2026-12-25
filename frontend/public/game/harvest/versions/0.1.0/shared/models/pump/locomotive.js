import { ball, bar, box, group, loft, part, ring, tube, turned } from '../kit.js';
import { inflate, makeInflatable } from '../inflatable.js';
import { inflatableClips, inflatableParams } from './shared.js';

export const meta = { id: 'locomotive', name: '蒸汽火车头', game: 'pump', params: inflatableParams, clips: inflatableClips };

/** Turns a shape that points up so it points forwards, along +X. */
const FORWARD = [0, 0, -Math.PI / 2];

const wheel = (x, z, radius) => tube(radius, radius, 0.12, 12, { at: [x, radius, z - 0.06], turn: [Math.PI / 2, 0, 0] });
const hub = (x, z, radius) => tube(radius * 0.38, radius * 0.38, 0.17, 6, { at: [x, radius, z - 0.085], turn: [Math.PI / 2, 0, 0] });

/** A stubby steam locomotive heading for +X. */
export function build(params = {}) {
  const sides = [-0.44, 0.44];
  const drivers = sides.flatMap((z) => [[-0.68, z, 0.32], [0.02, z, 0.32]]);
  const leaders = sides.map((z) => [0.62, z, 0.22]);
  const guard = [[0.98, 0.42, 0.44], [1.3, 0.1, 0.12]].map(([x, half, top]) => [[x, 0.06, half], [x, 0.06, -half], [x, top, -half], [x, top, half]]);
  const model = group('locomotive', [
    part('chassis', box(1.95, 0.16, 0.66, { at: [-0.05, 0.46, 0] }, [6, 1, 2]), 'ink'),
    part('boiler', tube(0.43, 0.43, 1.2, 12, { at: [-0.4, 0.92, 0], turn: FORWARD }, 4), 'teal'),
    part('smokebox', tube(0.46, 0.46, 0.26, 12, { at: [0.74, 0.92, 0], turn: FORWARD }), 'ink'),
    part('front', tube(0.33, 0.29, 0.07, 10, { at: [0.99, 0.92, 0], turn: FORWARD }), 'steel'),
    part('lamp', tube(0.13, 0.16, 0.14, 8, { at: [1.02, 0.98, 0], turn: FORWARD }), 'amber'),
    part('bands', [0.02, 0.42].map((x) => ring(0.44, 0.028, 4, 12, { at: [x, 0.92, 0], turn: [0, Math.PI / 2, 0] })), 'gold'),
    part('cab', box(0.66, 1.02, 0.86, { at: [-0.76, 1.02, 0] }, [2, 4, 3]), 'teal'),
    part('windows', [box(0.34, 0.36, 0.9, { at: [-0.76, 1.24, 0] }), box(0.7, 0.3, 0.5, { at: [-0.76, 1.3, 0] })], 'cream'),
    part('roof', [box(0.86, 0.09, 1.04, { at: [-0.76, 1.56, 0] }, [2, 1, 3]), box(0.86, 0.08, 0.64, { at: [-0.76, 1.64, 0] }, [2, 1, 2])], 'red'),
    part('chimney', turned([[0.001, 0], [0.13, 0], [0.12, 0.3], [0.25, 0.52], [0.25, 0.6], [0.14, 0.62], [0.001, 0.52]], 10, { at: [0.76, 1.3, 0] }), 'ink'),
    part('dome', ball(0.2, 1, { at: [0.2, 1.36, 0], size: [1, 1.1, 1] }), 'gold'),
    part('wheels', [...drivers, ...leaders].map((spot) => wheel(...spot)), 'red'),
    part('hubs', [...drivers, ...leaders].map((spot) => hub(...spot)), 'gold'),
    part('rods', [-0.55, 0.55].map((z) => bar([-0.68, 0.24, z], [0.02, 0.24, z], 0.035, 4)), 'silver'),
    part('guard', loft(guard), 'red'),
  ]);
  apply(makeInflatable(model, { puff: 0.35 }), params);
  return model;
}

export const apply = (model, params) => inflate(model, params);
