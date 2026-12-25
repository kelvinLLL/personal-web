/**
 * Turns any group of meshes into a balloon. Every corner is moved by a function of its resting place alone, so corners
 * that touch keep touching and the skin never tears.
 */
import * as THREE from '../vendor/three/build/three.module.js';

/** Size of an empty balloon as a share of a full one. */
const EMPTY = 0.34;
/** What the skin flushes towards under strain. */
const FLUSH = new THREE.Color(0xe0382a);

const states = new WeakMap();
const mix = (a, b, p) => a + (b - a) * p;

/** Size at an inflate value as a share of the full size. */
export const sizeAt = (amount) => mix(EMPTY, 1, amount);

/** Moves every mesh into model space with its own copy of geometry and material, so one deformation runs across all. */
function bake(group) {
  group.updateMatrixWorld(true);
  const inverse = group.matrixWorld.clone().invert();
  const meshes = [];
  group.traverse((node) => { if (node.isMesh) meshes.push(node); });
  const skins = meshes.map((mesh) => {
    const skin = new THREE.Mesh(mesh.geometry.clone().applyMatrix4(inverse.clone().multiply(mesh.matrixWorld)), mesh.material.clone());
    skin.name = mesh.name;
    return skin;
  });
  group.clear();
  group.add(...skins);
  return skins;
}

/**
 * Prepares a group that stands on y = 0, centred on x and z, for `inflate`.
 * @param {THREE.Group} group
 * @param {{ puff?: number }} [options] puff: how round it gets at full strain, 0 (keeps its shape) to 1 (a ball)
 */
export function makeInflatable(group, { puff = 0.35 } = {}) {
  const skins = bake(group).map((mesh) => ({
    mesh, rest: mesh.geometry.attributes.position.array.slice(), colour: mesh.material.color.clone(),
  }));
  const bounds = new THREE.Box3().setFromObject(group);
  states.set(group, { skins, puff, middle: bounds.max.y / 2, radii: bounds.getSize(new THREE.Vector3()).multiplyScalar(0.5) });
  return group;
}

/**
 * Shapes a balloon made by `makeInflatable`.
 * @param {THREE.Group} group
 * @param {{ inflate?: number, strain?: number, phase?: number }} channels inflate 0..1: size; strain 0..1: rounder,
 *   rippling and flushed; phase: moves the ripples along, see the strainWobble clip
 */
export function inflate(group, { inflate: amount = 0.6, strain = 0, phase = 0 } = {}) {
  const { skins, middle, radii, puff } = states.get(group);
  const size = sizeAt(amount);
  const round = puff * (0.2 * amount + 0.8 * strain);
  const ripple = 0.05 * strain ** 1.5;
  for (const { mesh, rest, colour } of skins) {
    const position = mesh.geometry.attributes.position;
    for (let i = 0; i < rest.length; i += 3) {
      const [x, y, z] = [rest[i] / radii.x, (rest[i + 1] - middle) / radii.y, rest[i + 2] / radii.z];
      const reach = Math.hypot(x, y, z) || 1;
      const wave = Math.sin(4.1 * x + 2.3 * y + 2.1 * phase) + Math.sin(3.7 * y - 3.1 * z - 1.7 * phase) + Math.sin(4.7 * z + 2.9 * x + 1.3 * phase);
      const swell = (mix(1, 1 / reach, round) + ripple * wave) * size;
      position.array[i] = x * radii.x * swell;
      position.array[i + 1] = middle * size + y * radii.y * swell;
      position.array[i + 2] = z * radii.z * swell;
    }
    position.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
    mesh.geometry.computeBoundingSphere();
    mesh.material.color.copy(colour).lerp(FLUSH, 0.14 * strain ** 2);
  }
}
