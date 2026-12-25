/** Mounts a small three.js scene in a DOM element. The host owns the loop and calls `frame(dt)`. */
import * as THREE from '../vendor/three/build/three.module.js';

const DEGREES = Math.PI / 180;

/** Removes an object from its parent and frees its geometry. Materials are shared between models, so they stay. */
export function discard(object) {
  object.removeFromParent();
  object.traverse((node) => node.geometry?.dispose());
}

function addLights(scene) {
  const key = new THREE.DirectionalLight(0xfff3e0, 2.3);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 4;
  key.shadow.intensity = 0.7;
  const rim = new THREE.DirectionalLight(0xcfe3ff, 0.7);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9c8b6, 1.9), key, key.target, rim, rim.target);
  return { key, rim };
}

/** Every corner of every mesh of an object, in world space. */
function cornersOf(object) {
  const corners = [];
  object.updateWorldMatrix(true, true);
  object.traverse((node) => {
    if (!node.isMesh) return;
    const { position } = node.geometry.attributes;
    for (let i = 0; i < position.count; i += 1) corners.push(new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(node.matrixWorld));
  });
  return corners;
}

/** Points the lights at the framed shape and wraps the shadow camera around it. */
function aim({ key, rim }, { center, radius }) {
  key.position.copy(center).add(new THREE.Vector3(-0.55, 1.75, 1.15).multiplyScalar(radius * 2));
  rim.position.copy(center).add(new THREE.Vector3(1.4, 0.6, -1).multiplyScalar(radius * 2));
  for (const light of [key, rim]) light.target.position.copy(center);
  const reach = radius * 1.5;
  Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: radius * 0.5, far: radius * 9 });
  key.shadow.camera.updateProjectionMatrix();
}

/**
 * @param {HTMLElement} element gets a canvas that fills it; must have a size of its own
 * @param {object} [options]
 * @param {number} [options.azimuth] degrees the camera stands to the right of the front
 * @param {number} [options.elevation] degrees the camera looks down
 * @param {number | null} [options.background] a colour, or null for a transparent canvas
 * @param {number} [options.maxPixelRatio]
 * @param {(dt: number) => void} [options.update] called by `frame` before drawing
 * @returns {{ scene, content, camera, canvas, motion: number, fit(object, margin?), frame(dt), dispose() }} content: the group
 *   to fill; motion: 1, or 0.2 when the visitor prefers reduced motion, to multiply shaking and swaying with
 */
export function createStage(element, { azimuth = 28, elevation = 16, background = null, maxPixelRatio = 2, update = () => {} } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: background === null });
  renderer.shadowMap.enabled = true;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
  element.append(renderer.domElement);

  const scene = new THREE.Scene();
  if (background !== null) scene.background = new THREE.Color(background);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 100);
  const content = new THREE.Group();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.28 }));
  floor.receiveShadow = true;
  const lights = addLights(scene);
  scene.add(content, floor);

  let framed = { corners: [new THREE.Vector3(-1, 0, 0), new THREE.Vector3(1, 2, 0)], margin: 1.1 };
  let resized = true;
  const observer = new ResizeObserver(() => { resized = true; });
  observer.observe(element);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /** Moves the camera as close as it can get with every corner of the framed shape in view. */
  function placeCamera() {
    const { corners, margin } = framed;
    const back = new THREE.Vector3().setFromSphericalCoords(1, (90 - elevation) * DEGREES, azimuth * DEGREES);
    const view = new THREE.Matrix4().lookAt(back, new THREE.Vector3(), camera.up).transpose();
    const tangent = Math.tan((camera.fov / 2) * DEGREES) / margin;
    const seen = corners.map((corner) => corner.clone().applyMatrix4(view));
    const middle = new THREE.Box3().setFromPoints(seen).getCenter(new THREE.Vector3());
    let distance = 0;
    for (const corner of seen) {
      corner.sub(middle);
      distance = Math.max(distance, corner.z + Math.abs(corner.y) / tangent, corner.z + Math.abs(corner.x) / (tangent * camera.aspect));
    }
    const centre = middle.applyMatrix4(view.clone().transpose());
    camera.position.copy(centre).addScaledVector(back, distance);
    camera.lookAt(centre);
    aim(lights, new THREE.Sphere().setFromPoints(corners));
    return centre;
  }

  function resize() {
    resized = false;
    const { clientWidth: width, clientHeight: height } = element;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, maxPixelRatio));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    placeCamera();
  }

  return {
    scene, content, camera,
    canvas: renderer.domElement,
    get motion() { return calm.matches ? 0.2 : 1; },
    /** Frames an object as it is now and keeps that frame after a resize. Returns the point the camera looks at. */
    fit(object, margin = 1.1) {
      framed = { corners: cornersOf(object), margin };
      return placeCamera();
    },
    frame(dt) {
      if (resized) resize();
      update(dt);
      renderer.render(scene, camera);
    },
    dispose() {
      observer.disconnect();
      discard(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}

/** Makes every mesh of an object cast and receive shadows. */
export function castShadows(object) {
  object.traverse((node) => { if (node.isMesh) node.castShadow = node.receiveShadow = true; });
  return object;
}
