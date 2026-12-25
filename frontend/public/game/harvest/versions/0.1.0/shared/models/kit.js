/**
 * Building blocks for the models. Conventions: 1 unit is about 1 metre, Y is up, the front faces +Z, a model stands on
 * y = 0. Flat normals are baked into the geometry, so an exported GLB looks the same in any engine.
 */
import * as THREE from '../vendor/three/build/three.module.js';
import { mergeGeometries } from '../vendor/three/examples/jsm/utils/BufferGeometryUtils.js';
import { PALETTE } from './palette.js';

const METALS = new Set(['gold', 'brass', 'steel', 'silver']);
const materials = new Map();

/** The shared material of a palette colour. */
export function paint(colour) {
  if (!(colour in PALETTE)) throw new Error(`Unknown colour: ${colour}`);
  if (!materials.has(colour)) {
    const metal = METALS.has(colour);
    materials.set(colour, new THREE.MeshStandardMaterial({
      name: colour, color: PALETTE[colour], roughness: metal ? 0.45 : 0.85, metalness: metal ? 0.15 : 0,
    }));
  }
  return materials.get(colour);
}

/** Splits shared corners and gives every triangle its own normal. */
export function facet(geometry) {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  for (const name of Object.keys(flat.attributes)) if (name !== 'position') flat.deleteAttribute(name);
  flat.clearGroups();
  flat.computeVertexNormals();
  return flat;
}

function pose(object, { at = [0, 0, 0], turn = [0, 0, 0], size = 1 }) {
  object.position.set(...at);
  object.rotation.set(...turn);
  object.scale.set(...(Array.isArray(size) ? size : [size, size, size]));
  return object;
}

/**
 * A named mesh. Several geometries are joined into one.
 * @param {string} name
 * @param {THREE.BufferGeometry | THREE.BufferGeometry[]} shapes
 * @param {string} colour a palette name
 * @param {{ at?: number[], turn?: number[], size?: number | number[] }} [where]
 */
export function part(name, shapes, colour, where = {}) {
  const pieces = [shapes].flat().map(facet);
  const mesh = new THREE.Mesh(pieces.length > 1 ? mergeGeometries(pieces) : pieces[0], paint(colour));
  mesh.name = name;
  return pose(mesh, where);
}

/** A named group. */
export function group(name, children, where = {}) {
  const node = new THREE.Group();
  node.name = name;
  node.add(...children);
  return pose(node, where);
}

/** Moves, turns and scales a geometry, for use inside `part`. */
export function set(geometry, where) {
  const holder = pose(new THREE.Object3D(), where);
  holder.updateMatrix();
  return geometry.applyMatrix4(holder.matrix);
}

export const box = (x, y, z, where = {}, segments = [1, 1, 1]) => set(new THREE.BoxGeometry(x, y, z, ...segments), where);

/** A cylinder or cone standing on its base, unlike three's centred one. */
export const tube = (bottom, top, height, sides = 10, where = {}, rings = 1) =>
  set(new THREE.CylinderGeometry(top, bottom, height, sides, rings).translate(0, height / 2, 0), where);

/** A faceted ball. detail 0 has 20 triangles, 1 has 80, 2 has 180, 3 has 320. */
export const ball = (radius, detail = 1, where = {}) => set(new THREE.IcosahedronGeometry(radius, detail), where);

/** A ring facing +Z, or an open arc of it that starts at +X. */
export const ring = (radius, thickness, sides = 6, segments = 16, where = {}, arc = 2 * Math.PI) =>
  set(new THREE.TorusGeometry(radius, thickness, sides, segments, arc), where);

/** A turned shape from [radius, height] pairs listed from bottom to top. arc: [start, length] in radians. */
export const turned = (profile, sides = 12, where = {}, arc = [0, 2 * Math.PI]) =>
  set(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), sides, ...arc), where);

/** A round tube along a smooth curve through the given points. */
export const hose = (points, thickness, { segments = 14, sides = 5 } = {}) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point))), segments, thickness, sides);

/** A flat counter-clockwise outline of [x, y] pairs, given thickness along Z and centred on it. */
export function slab(outline, depth, where = {}) {
  const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
  return set(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 1 }).translate(0, 0, -depth / 2), where);
}

/** Skins a row of closed rings of equal length into a solid. Rings run counter-clockwise seen from the last ring. */
export function loft(rings) {
  const positions = [];
  const triangle = (...corners) => corners.forEach((corner) => positions.push(...corner));
  const n = rings[0].length;
  const centre = (points) => [0, 1, 2].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / points.length);
  for (let r = 0; r + 1 < rings.length; r += 1) {
    for (let i = 0; i < n; i += 1) {
      const [a, b, c, d] = [rings[r][i], rings[r][(i + 1) % n], rings[r + 1][(i + 1) % n], rings[r + 1][i]];
      triangle(a, b, c);
      triangle(a, c, d);
    }
  }
  const [first, last] = [rings[0], rings.at(-1)];
  for (let i = 0; i < n; i += 1) {
    triangle(centre(first), first[(i + 1) % n], first[i]);
    triangle(centre(last), last[i], last[(i + 1) % n]);
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
}

/**
 * A pointed blade growing up from the origin, facing +Z and bending backwards or, with a negative bend, forwards.
 * Serves as leaf and petal. belly: where it is widest, 0.3 (near the base) to 0.7 (near the tip); bow: how far its middle
 * swells forwards; cup: how far its edges fold forwards, or backwards when negative
 */
export function blade(length, width, { bend = 0.3, bow = 0, belly = 0.5, thickness = 0.02, cup = 0.15, steps = 5 } = {}) {
  const rings = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const half = Math.max(0.004, (width / 2) * Math.sin(Math.PI * t ** (Math.log(0.5) / Math.log(belly))));
    const [y, z] = [length * t * (1 - 0.35 * Math.abs(bend) * t), length * (bow * Math.sin(Math.PI * t) - bend * t * t)];
    const rim = z + cup * half;
    rings.push([[-half, y, rim], [0, y, z - thickness], [half, y, rim], [0, y, z + thickness]].reverse());
  }
  return loft(rings);
}

/** A straight bar between two points. */
export function bar(from, to, thickness, sides = 5) {
  const start = new THREE.Vector3(...from);
  const along = new THREE.Vector3(...to).sub(start);
  const geometry = new THREE.CylinderGeometry(thickness, thickness, along.length(), sides).translate(0, along.length() / 2, 0);
  geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), along.normalize()));
  return geometry.translate(...from);
}

/** Strokes of each digit as [x1, y1, x2, y2] on a grid 2 wide and 4 high. */
const DIGITS = [
  [[0, 0, 2, 0], [2, 0, 2, 4], [2, 4, 0, 4], [0, 4, 0, 0]],
  [[1, 0, 1, 4], [1, 4, 0.2, 3.2], [0.2, 0, 1.8, 0]],
  [[0, 4, 2, 4], [2, 4, 2, 2.2], [2, 2.2, 0, 0], [0, 0, 2, 0]],
  [[0, 4, 2, 4], [2, 4, 2, 0], [2, 0, 0, 0], [0.5, 2, 2, 2]],
  [[0, 4, 0, 1.6], [0, 1.6, 2, 1.6], [1.6, 3, 1.6, 0]],
  [[2, 4, 0, 4], [0, 4, 0, 2.2], [0, 2.2, 2, 2.2], [2, 2.2, 2, 0], [2, 0, 0, 0]],
  [[2, 4, 0, 4], [0, 4, 0, 0], [0, 0, 2, 0], [2, 0, 2, 2], [2, 2, 0, 2]],
  [[0, 4, 2, 4], [2, 4, 0.7, 0]],
  [[0, 0, 2, 0], [2, 0, 2, 4], [2, 4, 0, 4], [0, 4, 0, 0], [0, 2, 2, 2]],
  [[2, 2, 0, 2], [0, 2, 0, 4], [0, 4, 2, 4], [2, 4, 2, 0], [2, 0, 0, 0]],
];

/** A flat stroke between two points of the XY plane. */
export function stroke([x1, y1], [x2, y2], width, depth) {
  const length = Math.hypot(x2 - x1, y2 - y1) + width;
  return box(length, width, depth, { at: [(x1 + x2) / 2, (y1 + y2) / 2, 0], turn: [0, 0, Math.atan2(y2 - y1, x2 - x1)] });
}

/** Raised digits centred on the origin in the XY plane. */
export function digits(number, height, depth) {
  const text = String(number);
  const unit = height / 4.9;
  return [...text].flatMap((digit, i) => {
    const shift = (i - (text.length - 1) / 2) * 3.3 - 1;
    return DIGITS[digit].map(([x1, y1, x2, y2]) =>
      stroke([(x1 + shift) * unit, (y1 - 2) * unit], [(x2 + shift) * unit, (y2 - 2) * unit], 0.85 * unit, depth));
  });
}

/** Counts the triangles of an object. */
export function countTriangles(object) {
  let total = 0;
  object.traverse((node) => {
    if (node.isMesh) total += (node.geometry.index ?? node.geometry.attributes.position).count / 3;
  });
  return total;
}
