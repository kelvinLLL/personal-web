import * as THREE from '../../vendor/three/build/three.module.js';
import { group, part, set } from '../kit.js';

export const meta = {
  id: 'sparkle', name: '闪光', game: 'generic', params: {},
  clips: [{ id: 'popIn', bake: true }, { id: 'spin', bake: true }, { id: 'idleBreathe' }],
};

/** A four-pointed star, thick in the middle. */
function star(reach, waist, depth) {
  const rim = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4;
    const radius = i % 2 ? waist : reach;
    return [radius * Math.sin(angle), radius * Math.cos(angle), 0];
  });
  const positions = rim.flatMap((a, i) => {
    const b = rim[(i + 1) % 8];
    return [[0, 0, depth], b, a, [0, 0, -depth], a, b].flat();
  });
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
}

export const build = () => group('sparkle', [
  part('big', star(0.5, 0.14, 0.12), 'amber', { at: [0, 0.5, 0] }),
  part('small', [set(star(0.17, 0.05, 0.05), { at: [0.36, 0.84, 0] }), set(star(0.12, 0.035, 0.04), { at: [-0.34, 0.2, 0] })], 'gold'),
]);
