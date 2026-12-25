/** The commodity on the Pump stage: it swells, strains, shudders, loses slices, bursts and leaves. */
import * as THREE from '../../vendor/three/build/three.module.js';
import { delay, easing, parallel, sequence, spring, tween } from '../anim.js';
import { burst, coinArc, flyTo, popIn, shudder, sliceOff, squashAndStretch, strainWobble } from '../clips.js';
import { castShadows, createStage, discard } from '../stage3d.js';
import { targetOf } from '../../models/drive.js';
import { sizeAt } from '../../models/inflatable.js';
import { group, part, ring } from '../../models/kit.js';
import { shatter } from '../../models/shards.js';
import * as bubble from '../../models/pump/bubble.js';
import * as coin from '../../models/pump/coin.js';
import * as locomotive from '../../models/pump/locomotive.js';
import * as sneaker from '../../models/pump/sneaker.js';
import * as tulip from '../../models/pump/tulip.js';
import * as wedge from '../../models/pump/wedge.js';

/** Models by theme; the ids are the ones the game uses. */
export const THEMES = { bubble, tulip, rail: locomotive, sneaker };

const AZIMUTH = 26;
/** Room around the full-grown commodity for swaying, flying pieces and the shudder marks. */
const MARGIN = 1.38;
const COINS = 7;
const AT_REST = { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] };

function rest(node) {
  for (const [key, values] of Object.entries(AT_REST)) node[key].set(...values);
}

/** Two arcs on each side of the commodity, as comics draw something that rattles. */
function buildMarks() {
  const arcs = (side) => [0, 1].map((step) =>
    ring(0.5 + step * 0.15, 0.026, 4, 8, { at: [side * -0.38, 0, 0], turn: [0, 0, side > 0 ? -0.5 : Math.PI - 0.5] }, 1));
  return group('marks', [-1, 1].map((side) => part(side < 0 ? 'marksLeft' : 'marksRight', arcs(side), 'red')));
}

/**
 * @param {HTMLElement} element gets a transparent canvas that fills it
 * @param {{ theme?: keyof THEMES }} [options]
 * @returns {{
 *   set(state: { size?: number, strain?: number, shudder?: boolean }): void,
 *   slice(): void, burst(): void, leave(): void, frame(dt: number): void, dispose(): void, busy: boolean
 * }} size and strain run from 0 to 1. After `burst` and `leave` the stage stays empty until the animation is over
 *   (`busy` is true meanwhile); then the commodity pops up again at the size last set. Call `frame` once per
 *   animation frame.
 */
export function createPumpHero(element, { theme = 'bubble' } = {}) {
  const { build, apply } = THEMES[theme];
  const stage = createStage(element, { azimuth: AZIMUTH, elevation: 12 });
  const model = castShadows(build({ inflate: 1, strain: 1 }));
  const full = new THREE.Box3().setFromObject(model, true);
  stage.fit(model, MARGIN);

  // One node per kind of motion, so they add up instead of overwriting each other.
  const sway = new THREE.Group().add(model);
  const rattle = new THREE.Group().add(sway);
  const marks = buildMarks();
  marks.rotation.y = THREE.MathUtils.degToRad(AZIMUTH);
  stage.content.add(rattle, marks);

  const wanted = { size: 0, strain: 0, shudder: false };
  const size = spring({ value: 0, target: 0, frequency: 3.2, damping: 0.45 });
  const strain = spring({ value: 0, target: 0, frequency: 3, damping: 1 });
  const alarm = spring({ value: 0, target: 0, frequency: 5, damping: 0.8 });
  const channels = { strain: 0, phase: 0 };
  const wobble = strainWobble(targetOf(sway, channels), { amplitude: 0.16 * stage.motion });
  let warning = null;
  let gesture = null;
  let exit = null;
  /** Running side effects: { motion, pieces } where pieces is removed at the end. */
  let effects = [];
  let seed = 0;

  const halfWidth = Math.max(full.max.x, full.max.z);
  const height = () => full.max.y * sizeAt(size.value);

  function addEffect(motion, pieces) {
    stage.content.add(castShadows(pieces));
    effects.push({ motion, pieces });
  }

  /** A point near a corner of the picture, level with the commodity. right and up run from -1 to 1. */
  function corner(right, up) {
    const { camera } = stage;
    const middle = full.getCenter(new THREE.Vector3());
    const depth = middle.clone().project(camera).z;
    return new THREE.Vector3(right, up, depth).unproject(camera);
  }

  /** Replaces the commodity by an exit animation; it pops up again afterwards. */
  function vanish(motion) {
    exit = motion;
    gesture = null;
    warning = null;
    rest(rattle);
  }

  function comeBack() {
    exit = null;
    rest(model);
    model.visible = true;
    size.value = wanted.size;
    strain.value = wanted.strain;
    gesture = popIn(targetOf(model));
    gesture.update(0);
  }

  function drawMarks() {
    const reach = halfWidth * sizeAt(size.value) + 0.1;
    marks.visible = alarm.value > 0.02 && !exit;
    marks.position.y = height() * 0.55;
    marks.scale.setScalar(Math.max(0.001, alarm.value));
    marks.children.forEach((side, i) => side.position.set((i ? 1 : -1) * reach, 0, 0));
  }

  function update(dt) {
    size.target = wanted.size;
    strain.target = wanted.strain;
    alarm.target = wanted.shudder && !exit ? 1 : 0;
    for (const follower of [size, strain, alarm]) follower.update(dt);

    if (wanted.shudder && !exit) {
      warning ??= shudder(targetOf(rattle), { duration: Infinity, amplitude: 0.075 * stage.motion, frequency: 8 });
      warning.update(dt);
    } else if (warning) {
      warning = null;
      rest(rattle);
    }

    channels.strain = Math.min(1, Math.max(0, strain.value));
    wobble.update(dt);
    gesture?.update(dt);
    if (exit) {
      exit.update(dt);
      if (exit.done) comeBack();
    }
    if (model.visible) apply(model, { inflate: Math.max(0, size.value), strain: channels.strain, phase: channels.phase });
    drawMarks();

    for (const { motion } of effects) motion.update(dt);
    for (const { motion, pieces } of effects) if (motion.done) discard(pieces);
    effects = effects.filter(({ motion }) => !motion.done);
  }

  return {
    get busy() { return exit !== null; },
    set(state) { Object.assign(wanted, state); },
    /** Throws a wedge to the upper right and lets the commodity recoil. */
    slice() {
      if (exit) return;
      const piece = wedge.build({ theme });
      const scale = 0.35 + 0.55 * sizeAt(size.value);
      piece.scale.setScalar(scale);
      piece.position.set(halfWidth * sizeAt(size.value) * 0.55, height() * 0.5, full.max.z * sizeAt(size.value) * 0.7);
      addEffect(sliceOff(targetOf(piece), { to: corner(0.86, 0.84), direction: { x: 0.7, y: 0.2, z: 0.6 }, height: 0.25, endScale: 0.4 }), piece);
      rest(model);
      gesture = squashAndStretch(targetOf(model), { amount: 0.16 * Math.max(0.5, stage.motion), duration: 0.3 });
    },
    /** Breaks the commodity into fragments of its own skin. */
    burst() {
      if (exit) return;
      seed += 1;
      const pieces = shatter(model, { seed });
      const motion = burst(pieces.children.map((shard) => targetOf(shard)), {
        centre: { x: 0, y: height() * 0.4, z: 0 }, speed: (1.4 + 1.6 * sizeAt(size.value)) * Math.max(0.5, stage.motion), seed,
      });
      addEffect(motion, pieces);
      model.visible = false;
      vanish(delay(motion.duration));
    },
    /** Sells everything: the commodity ducks and shoots out of the picture, coins fly to the corner. */
    leave() {
      if (exit) return;
      const coins = new THREE.Group();
      const flights = Array.from({ length: COINS }, (_, i) => {
        const piece = coin.build();
        piece.scale.setScalar(0.55);
        piece.position.set((i / (COINS - 1) - 0.5) * halfWidth, height() * (0.3 + 0.1 * (i % 3)), full.max.z * 0.6);
        coins.add(piece);
        piece.visible = false;
        return sequence(
          tween({ duration: 0.22 + i * 0.06, onUpdate: (progress) => { piece.visible = progress === 1; } }),
          coinArc(targetOf(piece), { to: corner(0.86, 0.84), height: 0.35 }),
        );
      });
      addEffect(parallel(...flights), coins);
      rest(model);
      const target = targetOf(model);
      const above = { x: 0, y: full.max.y * 1.9, z: 0 };
      vanish(sequence(squashAndStretch(target, { amount: 0.3, duration: 0.24 }), flyTo(target, { to: above, height: 0, duration: 0.4, ease: easing.inCubic }), delay(0.45)));
    },
    frame: (dt) => { update(dt); stage.frame(dt); },
    dispose: stage.dispose,
  };
}
