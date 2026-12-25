import * as THREE from '../../vendor/three/build/three.module.js';
import { group, part, set } from '../kit.js';

/** Skin and core colours of a slice, per theme. */
const LOOKS = { bubble: ['coral', 'pink'], tulip: ['oak', 'red'], rail: ['teal', 'gold'], sneaker: ['blue', 'amber'] };

export const meta = {
  id: 'wedge', name: '切片', game: 'pump',
  params: { theme: { name: '主题', options: { bubble: '泡泡', tulip: '郁金香', rail: '铁路股', sneaker: '球鞋' }, default: 'bubble' } },
  clips: [{ id: 'popIn', bake: true }, { id: 'sliceOff', options: { to: { x: -0.5, y: 0.6, z: 0 }, height: 0.2 } }, { id: 'flyTo', options: { to: { x: 0.5, y: 0.5, z: 0 } } }, { id: 'bounce', bake: true }],
};

const RADIUS = 0.6;
const HALF_ANGLE = 0.42;

/** The two flat cut faces as half discs, pushed outwards by `lift`. */
function cuts(radius, lift) {
  return [-1, 1].map((side) => {
    const direction = Math.PI / 2 + side * HALF_ANGLE;
    return side < 0
      ? set(new THREE.CircleGeometry(radius, 10, -Math.PI / 2, Math.PI).translate(0.03, 0, lift), { turn: [0, direction + Math.PI, 0] })
      : set(new THREE.CircleGeometry(radius, 10, Math.PI / 2, Math.PI).translate(-0.03, 0, lift), { turn: [0, direction, 0] });
  });
}

/** One slice of a round commodity, rind down, cut faces to the sides. */
export function build({ theme = 'bubble' } = {}) {
  const [skin, core] = LOOKS[theme];
  const lying = { at: [0, RADIUS, 0], turn: [Math.PI / 2, 0, Math.PI / 2] };
  const rind = new THREE.SphereGeometry(RADIUS, 4, 10, Math.PI / 2 - HALF_ANGLE, 2 * HALF_ANGLE);
  return group('wedge', [group('slice', [
    part('rind', rind, skin),
    part('flesh', cuts(RADIUS, 0), 'cream'),
    part('core', cuts(RADIUS * 0.72, 0.006), core),
  ], lying)]);
}
