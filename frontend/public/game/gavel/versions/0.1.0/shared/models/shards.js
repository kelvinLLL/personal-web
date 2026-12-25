import * as THREE from '../vendor/three/build/three.module.js';
import { hash } from '../present/anim.js';
import { loft } from './kit.js';

/** A thin crooked plate facing +Z. */
function plate(size, random) {
  const corners = 3 + Math.floor(3 * random(0));
  const outline = Array.from({ length: corners }, (_, i) => {
    const angle = ((i + 0.6 * random(i + 1)) / corners) * 2 * Math.PI;
    const reach = size * (0.5 + 0.7 * random(i + 6));
    return [reach * Math.cos(angle), reach * Math.sin(angle)];
  });
  const layer = (z) => outline.map(([x, y]) => [x, y, z]);
  const geometry = loft([layer(-size * 0.06), layer(size * 0.06)]);
  geometry.computeVertexNormals();
  return geometry;
}

/** Collects the triangles of an object with their running total of area. */
function survey(object) {
  const triangles = [];
  let area = 0;
  object.updateMatrixWorld(true);
  const inverse = object.matrixWorld.clone().invert();
  object.traverse((node) => {
    if (!node.isMesh) return;
    const { array } = node.geometry.attributes.position;
    const toObject = inverse.clone().multiply(node.matrixWorld);
    for (let i = 0; i < array.length; i += 9) {
      const triangle = new THREE.Triangle(...[0, 3, 6].map((offset) => new THREE.Vector3().fromArray(array, i + offset).applyMatrix4(toObject)));
      area += triangle.getArea();
      triangles.push({ triangle, area, material: node.material });
    }
  });
  return { triangles, area };
}

/**
 * Breaks the surface of an object into loose plates in the colours they had, for the burst clip.
 * @param {THREE.Object3D} object with facet geometry, as the kit makes it
 * @param {{ count?: number, seed?: number }} [options]
 * @returns {THREE.Group} one mesh per fragment, in the object's own space
 */
export function shatter(object, { count = 56, seed = 1 } = {}) {
  const { triangles, area } = survey(object);
  const size = 0.18 * new THREE.Box3().setFromObject(object, true).getBoundingSphere(new THREE.Sphere()).radius;
  const shards = new THREE.Group();
  shards.name = 'shards';
  for (let i = 0; i < count; i += 1) {
    const goal = ((i + hash(seed, i)) / count) * area;
    const { triangle, material } = triangles.find((entry) => entry.area >= goal) ?? triangles.at(-1);
    const shard = new THREE.Mesh(plate(size, (n) => hash(seed + 1, i * 16 + n)), material);
    shard.name = `shard${i + 1}`;
    triangle.getMidpoint(shard.position);
    shard.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), triangle.getNormal(new THREE.Vector3()));
    shards.add(shard);
  }
  return shards;
}
