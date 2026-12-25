import * as THREE from '../../vendor/three/build/three.module.js';

const WHITE = new THREE.Color(1, 1, 1);

/**
 * Many copies of one model at one draw call per part. The picture is written anew every frame: `begin`, `add` for each
 * copy, `end`.
 * @param {{ build: () => THREE.Object3D, apply?: (model: THREE.Object3D, params: object) => void }} model
 * @param {number} capacity copies beyond it are not drawn
 */
export function createCopies({ build, apply = () => {} }, capacity) {
  const model = build();
  const parts = [];
  model.traverse((node) => { if (node.isMesh) parts.push(node); });
  const drawn = parts.map(({ geometry, material }) => {
    const mesh = new THREE.InstancedMesh(geometry, material, capacity);
    mesh.count = 0;
    mesh.castShadow = mesh.receiveShadow = true;
    // The bounding sphere would be that of the first frame.
    mesh.frustumCulled = false;
    return mesh;
  });
  const node = new THREE.Group().add(...drawn);
  let count = 0;

  return {
    node,
    get count() { return count; },
    begin() { count = 0; },
    /**
     * @param {THREE.Object3D} pose
     * @param {object} [params] for the model's `apply`
     * @param {THREE.Color} [tint] multiplies the colours
     */
    add(pose, params, tint = WHITE) {
      if (count === capacity) return;
      if (params) apply(model, params);
      model.position.copy(pose.position);
      model.rotation.copy(pose.rotation);
      model.scale.copy(pose.scale);
      model.updateMatrixWorld(true);
      drawn.forEach((mesh, i) => {
        mesh.setMatrixAt(count, parts[i].matrixWorld);
        mesh.setColorAt(count, tint);
      });
      count += 1;
    },
    end() {
      for (const mesh of drawn) {
        mesh.count = count;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      }
    },
  };
}
