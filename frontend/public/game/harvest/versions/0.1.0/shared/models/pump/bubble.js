import * as THREE from '../../vendor/three/build/three.module.js';
import { ball, group, part, ring, tube } from '../kit.js';
import { inflate, makeInflatable } from '../inflatable.js';
import { inflatableClips, inflatableParams } from './shared.js';

export const meta = { id: 'bubble', name: '泡泡', game: 'pump', params: inflatableParams, clips: inflatableClips };

/** Draws the lower half of a ball down to the knot, like a tied balloon. */
function taper(geometry) {
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i);
    if (y >= 0) continue;
    const waist = 1 - 0.22 * y * y;
    position.setXYZ(i, position.getX(i) * waist, y * 1.12, position.getZ(i) * waist);
  }
  return geometry;
}

const shine = (radius, height, width) =>
  new THREE.SphereGeometry(radius, 5, 4, Math.PI * 0.62, width, Math.PI * 0.2, height);

/** The generic hero: a tied balloon. */
export function build(params = {}) {
  const lift = 1.22;
  const model = group('bubble', [
    part('skin', taper(ball(1, 7)), 'coral', { at: [0, lift, 0] }),
    part('shine', [shine(1.012, 0.55, 0.5)], 'white', { at: [0, lift, 0], turn: [0, 0.2, 0] }),
    part('knot', [tube(0.13, 0.03, 0.13, 7), ring(0.05, 0.03, 4, 7, { at: [0, 0.13, 0], turn: [Math.PI / 2, 0, 0] })], 'red'),
  ]);
  apply(makeInflatable(model, { puff: 0.25 }), params);
  return model;
}

export const apply = (model, params) => inflate(model, params);
