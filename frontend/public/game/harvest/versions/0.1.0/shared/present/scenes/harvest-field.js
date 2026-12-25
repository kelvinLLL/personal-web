/** The farm: plots with growing crops, the barn with its goods in crates, coins, and the helper at work. */
import * as THREE from '../../vendor/three/build/three.module.js';
import { delay, easing, sequence, tween } from '../anim.js';
import { coinArc, flyTo, harvestHop, idleBreathe, popIn, shudder, sink, slam, squashAndStretch } from '../clips.js';
import { castShadows, createStage } from '../stage3d.js';
import { targetOf } from '../../models/drive.js';
import { box, group, part } from '../../models/kit.js';
import * as crops from '../../models/harvest/crops.js';
import * as barnModel from '../../models/harvest/barn.js';
import * as crateModel from '../../models/harvest/crate.js';
import * as helperModel from '../../models/harvest/helper.js';
import * as plotModel from '../../models/harvest/plot.js';
import * as coinModel from '../../models/pump/coin.js';
import * as sparkleModel from '../../models/generic/sparkle.js';
import { createCopies } from './harvest-copies.js';
import {
  BARN_SCALE, CRATE_HOLDS, CRATE_SCALE, CROP_SCALE, HELPER_SCALE, MAX_PLOTS, VIEW,
  besidePlot, crateAt, cropRoot, goodsAt, landEdge, plotCentre, plotInPicture, pointInPicture, yardFor,
} from './harvest-layout.js';

const CROPS = Object.keys(CROP_SCALE);
/** Growth a growing crop shows at its start and at its end. It never looks nearly ripe, so ripe is a leap in colour and size. */
const SEEDLING = 0.18;
const LOOKS_UNRIPE = 0.5;
const RIPEN_SECONDS = 0.35;
const MAX_CRATES = 3;
const MAX_COINS = 6;
const COIN_SCALE = 0.42;
const MARGIN = 1.05;
/** Room for copies that are still flying away while new ones appear. */
const SPARE = 24;
/** Size of the largest side of each thing lying in a crate. */
const GOODS_SIZE = { wheat: 0.34, tomato: 0.19, pumpkin: 0.24 };
const ROTTEN = new THREE.Color(0.42, 0.5, 0.3);
const FRESH = new THREE.Color(1, 1, 1);
/** Turns the amber star nearly white, or it would be lost in ripe wheat. */
const GLINT = new THREE.Color(1.1, 1.7, 6);
const BAR = { width: 0.82, colours: { wheat: 'amber', tomato: 'red', pumpkin: 'orange' } };

const TOMATO_FRUITS = 6;

/** Seen from above, the leaves of the tomato model hide its fruit, so ripe plants here have less leaf and more fruit. */
const tomatoFromAbove = {
  build: () => crops.tomato.build(),
  apply(model, { growth }) {
    crops.tomato.apply(model, { growth });
    const ripe = Math.max(0, (growth - LOOKS_UNRIPE) / (1 - LOOKS_UNRIPE));
    model.getObjectByName('leaves').scale.set(1 - 0.35 * ripe, 1, 1 - 0.35 * ripe);
    for (let i = 1; i <= TOMATO_FRUITS; i += 1) model.getObjectByName(`fruit${i}`).scale.multiplyScalar(1 + 0.45 * ripe);
  },
};
const PLANTS = { ...crops, tomato: tomatoFromAbove };

/** What is left of a crop once it is picked. */
const PICKED = {
  wheat: () => crops.wheat.build(),
  tomato: () => crops.tomato.build().getObjectByName('fruit1'),
  pumpkin: () => crops.pumpkin.build().getObjectByName('fruit'),
};

/** Scales a model to a size and stands it on the ground at the origin. */
function fitted(model, size) {
  model.removeFromParent();
  const bounds = new THREE.Box3().setFromObject(model, true);
  const scale = size / Math.max(...bounds.getSize(new THREE.Vector3()).toArray());
  const centre = bounds.getCenter(new THREE.Vector3());
  model.position.sub(new THREE.Vector3(centre.x, bounds.min.y, centre.z));
  return group('goods', [model], { size: scale });
}

/** `createCopies` poses the model it draws, so a fitted one needs a parent that carries its own scale. */
const goodsModel = (crop) => ({ build: () => group('slot', [fitted(PICKED[crop](), GOODS_SIZE[crop])]) });

const slabModel = (name, size, colour, at) => ({ build: () => group(name, [part(`${name}Slab`, box(...size, { at }), colour)]) });

function poseAt({ x, y, z }, scale = 1) {
  const pose = new THREE.Object3D();
  pose.position.set(x, y, z);
  pose.scale.setScalar(scale);
  return pose;
}

const forEachCrop = (create) => Object.fromEntries(CROPS.map((crop) => [crop, create(crop)]));

/**
 * @param {HTMLElement} element gets a transparent canvas that fills it
 * @param {{ mountStage?: typeof createStage }} [options] mountStage: a stand-in for tests without WebGL
 * @returns {{
 *   set(picture: Picture): void, plant(plot: number, crop: string): void, harvest(plot: number, crop: string): void,
 *   sell(units: number): void, spoil(crop: string): void, refuse(): void, work(plot: number): void,
 *   plotAt(clientX: number, clientY: number): number | null, point(plot: number | null): void,
 *   frame(dt: number): void, dispose(): void
 * }} set: the continuous picture, given before the moments that led to it; plant to work: one-shot moments; plotAt: the plot under a pointer; point: the plot to
 *   lift a little. Nothing ever has to be waited for.
 *
 * @typedef {object} Picture
 * @property {{ crop: string | null, growth: number, isRipe: boolean }[]} plots growth from 0 to 1
 * @property {{ crop: string, freshness: number }[]} goods what the barn holds; freshness falls to 0 as a thing spoils
 * @property {number} capacity how much the barn can hold
 * @property {boolean} hasHelper
 */
export function createHarvestField(element, { mountStage = createStage } = {}) {
  const stage = mountStage(element, VIEW);
  const copies = {
    plot: createCopies(plotModel, MAX_PLOTS),
    glow: createCopies(slabModel('glow', [1.12, 0.05, 1.12], 'amber', [0, 0.025, 0]), MAX_PLOTS),
    track: createCopies(slabModel('track', [BAR.width + 0.06, 0.03, 0.13], 'ink', [0, 0, 0]), MAX_PLOTS),
    sparkle: createCopies(sparkleModel, MAX_PLOTS),
    crate: createCopies(crateModel, MAX_CRATES),
    coin: createCopies(coinModel, MAX_COINS * 4),
  };
  const bars = forEachCrop((crop) => createCopies(slabModel('fill', [BAR.width, 0.05, 0.085], BAR.colours[crop], [BAR.width / 2, 0, 0]), MAX_PLOTS));
  const growing = forEachCrop((crop) => createCopies(PLANTS[crop], MAX_PLOTS + SPARE));
  const picked = forEachCrop((crop) => createCopies(goodsModel(crop), MAX_CRATES * CRATE_HOLDS + SPARE));
  const everyCopy = [...Object.values(copies), ...Object.values(bars), ...Object.values(growing), ...Object.values(picked)];

  const barn = castShadows(barnModel.build());
  const helper = castShadows(helperModel.build());
  const hoeArm = helper.getObjectByName('armRight');
  const hoeAtRest = hoeArm.rotation.x;
  helper.scale.setScalar(HELPER_SCALE);
  helper.visible = false;
  stage.content.add(...everyCopy.map(({ node }) => node), barn, helper);

  let yard = null;
  let picture = { plots: [], goods: [], capacity: 0, hasHelper: false };
  /** One per owned plot: the soil and the crop move separately. */
  const beds = [];
  const crates = [];
  /** Moments still playing: { motion, draw }. */
  let effects = [];
  const inFlight = forEachCrop(() => 0);
  let barnMotion = null;
  let helperMotion = null;
  let pointed = null;
  let seconds = 0;

  // --- framing ---------------------------------------------------------------

  const outline = group('outline', [
    part('land', box(1, 0.2, 1, { at: [0.5, 0.1, 0.5] }), 'soil'),
    part('barnRoom', box(1.6, 1.45, 1.4, { at: [0, 0.725, 0] }), 'soil'),
  ]);
  const land = outline.getObjectByName('land');
  let framed = null;
  let reframing = null;

  function showLand({ right, front }) {
    const { left, back } = yard;
    land.position.set(left, 0, back);
    land.scale.set(right - left, 1, front - back);
    framed = { right, front };
    stage.fit(outline, MARGIN);
  }

  /** Puts the buildings where they suit the shape of the picture. */
  function chooseYard() {
    const next = yardFor(element.clientWidth / element.clientHeight);
    if (next === yard) return;
    yard = next;
    outline.getObjectByName('barnRoom').position.set(...yard.barn);
    helper.position.set(...yard.helper);
    crates.forEach(({ pose }, i) => pose.position.copy(crateAt(yard, i)));
    moveBarn(() => delay(0));
    if (framed) showLand(framed);
  }

  /** The camera steps back as the farm grows. */
  function showPlots(count) {
    const [from, to] = [framed, landEdge(count)];
    if (!from || stage.motion < 1) return showLand(to);
    reframing = tween({
      duration: 0.6, ease: easing.inOutCubic,
      onUpdate: (p) => showLand({ right: from.right + (to.right - from.right) * p, front: from.front + (to.front - from.front) * p }),
    });
  }

  // --- the parts of the picture ------------------------------------------------

  const popping = (pose) => {
    const motion = popIn(targetOf(pose));
    motion.update(0);
    return motion;
  };

  function addBed(plot) {
    const soil = poseAt(plotCentre(plot));
    beds.push({ soil, soilMotion: popping(soil), crop: poseAt(cropRoot(plot)), cropMotion: null, growth: 0, isRipe: false });
  }

  /** Restarts the crop's own motion from its plain pose. */
  function moveCrop(bed, crop, createMotion) {
    bed.crop.scale.setScalar(CROP_SCALE[crop]);
    bed.cropMotion = createMotion(targetOf(bed.crop));
    bed.cropMotion.update(0);
  }

  /** A ripe crop swells and shrinks until somebody picks it. */
  const beckon = (target) => sequence(
    squashAndStretch(target, { amount: 0.3 * stage.motion, duration: 0.5 }),
    idleBreathe(target, { amount: 0.09 * stage.motion, period: 1.1 }),
  );

  function drawBed(bed, state, plot, dt) {
    bed.soilMotion.update(dt);
    const lift = plot === pointed ? 0.07 : 0;
    bed.soil.position.y = lift;
    copies.plot.add(bed.soil);
    if (!state.crop) {
      bed.isRipe = false;
      return;
    }
    if (state.isRipe && !bed.isRipe) moveCrop(bed, state.crop, beckon);
    bed.growth = state.isRipe
      ? Math.min(1, Math.max(bed.growth, LOOKS_UNRIPE) + dt / RIPEN_SECONDS)
      : SEEDLING + state.growth * (LOOKS_UNRIPE - SEEDLING);
    bed.isRipe = state.isRipe;
    bed.cropMotion?.update(dt);
    bed.crop.position.y = plotModel.SOIL_TOP + lift;
    growing[state.crop].add(bed.crop, { growth: bed.growth });
    (state.isRipe ? drawRipeSigns : drawProgress)(plot, state, lift);
  }

  function drawRipeSigns(plot) {
    const { x, z } = plotCentre(plot);
    copies.glow.add(poseAt({ x, y: 0, z }));
    const star = poseAt({ x: x + 0.3, y: 0.3 + 0.05 * stage.motion * Math.sin(seconds * 4 + plot), z: z + 0.3 }, 0.38);
    star.rotation.y = 0.6 * stage.motion * Math.sin(seconds * 2.5 + plot);
    copies.sparkle.add(star, undefined, GLINT);
  }

  function drawProgress(plot, { crop, growth }, lift) {
    const { x, z } = plotCentre(plot);
    copies.track.add(poseAt({ x, y: 0.175 + lift, z: z + 0.45 }));
    const fill = poseAt({ x: x - BAR.width / 2, y: 0.185 + lift, z: z + 0.45 });
    fill.scale.x = Math.max(0.001, growth);
    bars[crop].add(fill);
  }

  /** Goods still flying to the crate are not in it yet. */
  function drawGoods() {
    const onTheWay = { ...inFlight };
    const landed = picture.goods.toReversed().filter(({ crop }) => {
      if (onTheWay[crop] === 0) return true;
      onTheWay[crop] -= 1;
      return false;
    }).reverse();
    landed.forEach(({ crop, freshness }, i) => {
      const pose = poseAt(goodsAt(yard, i));
      pose.rotation.z = 0.25 * stage.motion * (1 - freshness) * Math.sin(seconds * 22 + i);
      picked[crop].add(pose, undefined, FRESH.clone().lerp(ROTTEN, 1 - freshness));
    });
  }

  function drawCrates(dt) {
    while (crates.length * CRATE_HOLDS < picture.capacity) {
      const pose = poseAt(crateAt(yard, crates.length), CRATE_SCALE);
      crates.push({ pose, motion: popping(pose) });
    }
    for (const { pose, motion } of crates) {
      motion.update(dt);
      copies.crate.add(pose);
    }
  }

  function updateHelper(dt) {
    if (picture.hasHelper && !helper.visible) {
      helper.visible = true;
      helperMotion = popping(helper);
    }
    helperMotion?.update(dt);
  }

  function moveBarn(createMotion) {
    barn.position.set(...yard.barn);
    barn.rotation.set(0, 0, 0);
    barn.scale.setScalar(BARN_SCALE);
    barnMotion = createMotion(targetOf(barn));
  }

  const addEffect = (motion, draw, onDone = () => {}) => effects.push({ motion, draw, onDone });

  /** A point near a corner of the picture, as far away as the crates. right and up run from -1 to 1. */
  function corner(right, up) {
    const depth = new THREE.Vector3().copy(crateAt(yard, 0)).project(stage.camera).z;
    return new THREE.Vector3(right, up, depth).unproject(stage.camera);
  }

  function flyCoin(i) {
    const from = goodsAt(yard, i);
    const pose = poseAt({ ...from, y: from.y + 0.2 }, COIN_SCALE);
    const wait = delay(i * 0.07);
    const arc = coinArc(targetOf(pose), { to: corner(0.92, 0.9), height: 0.5, turns: 2 * stage.motion, duration: 0.7 });
    addEffect(sequence(wait, arc), () => { if (wait.done) copies.coin.add(pose); });
  }

  function update(dt) {
    seconds += dt;
    chooseYard();
    reframing?.update(dt);
    barnMotion?.update(dt);
    updateHelper(dt);
    for (const copy of everyCopy) copy.begin();
    picture.plots.forEach((state, plot) => drawBed(beds[plot], state, plot, dt));
    drawCrates(dt);
    for (const effect of effects) {
      effect.motion.update(dt);
      if (effect.motion.done) effect.onDone();
      else effect.draw();
    }
    effects = effects.filter(({ motion }) => !motion.done);
    drawGoods();
    for (const copy of everyCopy) copy.end();
  }

  chooseYard();

  return {
    set(next) {
      if (next.plots.length !== picture.plots.length) showPlots(next.plots.length);
      while (beds.length < next.plots.length) addBed(beds.length);
      picture = next;
    },
    plant(plot, crop) {
      const bed = beds[plot];
      bed.isRipe = false;
      bed.growth = 0;
      moveCrop(bed, crop, (target) => popIn(target, { duration: 0.4 }));
    },
    /** The crop hops out of the soil and what is picked flies to a crate. */
    harvest(plot, crop) {
      const at = cropRoot(plot);
      const plant = poseAt(at, CROP_SCALE[crop]);
      addEffect(harvestHop(targetOf(plant), { height: 0.4 * stage.motion, duration: 0.45 }), () => growing[crop].add(plant, { growth: 1 }));
      const pose = poseAt({ ...at, y: 0.4 }, 1.5);
      const to = goodsAt(yard, Math.max(0, picture.goods.length - 1));
      inFlight[crop] += 1;
      addEffect(flyTo(targetOf(pose), { to, height: 0.9, duration: 0.55 }), () => picked[crop].add(pose), () => {
        inFlight[crop] -= 1;
        moveBarn((target) => squashAndStretch(target, { amount: 0.08 * stage.motion, duration: 0.3 }));
      });
    },
    sell(units) {
      for (let i = 0; i < Math.min(units, MAX_COINS); i += 1) flyCoin(i);
      moveBarn((target) => squashAndStretch(target, { amount: 0.12 * stage.motion, duration: 0.35 }));
    },
    /** A rotten one rolls out of the crate and is gone. */
    spoil(crop) {
      const from = goodsAt(yard, 0);
      const pose = poseAt(from, 1.4);
      const to = { x: from.x, y: 0.02, z: from.z + 0.55 };
      const motion = sequence(flyTo(targetOf(pose), { to, height: 0.35, duration: 0.45 }), delay(0.5), sink(targetOf(pose), { depth: 0.1, duration: 0.5 }));
      addEffect(motion, () => picked[crop].add(pose, undefined, ROTTEN));
    },
    /** The barn shakes its head: nothing more fits in. */
    refuse() {
      moveBarn((target) => shudder(target, { amplitude: 0.07 * stage.motion, duration: 0.45 }));
    },
    /** The helper goes to a plot and swings the hoe. */
    work(plot) {
      hoeArm.rotation.x = hoeAtRest;
      helper.scale.setScalar(HELPER_SCALE);
      helperMotion = sequence(
        flyTo(targetOf(helper), { to: besidePlot(plot), height: 0.2 * stage.motion, duration: 0.35 }),
        slam(targetOf(hoeArm), { axis: 'x', angle: -1.1, duration: 0.6 }),
      );
    },
    plotAt: (clientX, clientY) => plotInPicture(stage.camera, pointInPicture(stage.canvas.getBoundingClientRect(), clientX, clientY), picture.plots.length),
    point(plot) { pointed = plot; },
    frame(dt) { update(dt); stage.frame(dt); },
    dispose: stage.dispose,
  };
}
