/** One bidder of the auction room: walks to a seat, holds a paddle as high as the interest, leads, and gives up. */
import { bounce, idleBreathe } from '../clips.js';
import { spring } from '../anim.js';
import { castShadows } from '../stage3d.js';
import { targetOf } from '../../models/drive.js';
import { bar, group, paint, part, tube } from '../../models/kit.js';
import { SHOULDER } from '../../models/figure.js';
import * as bidder from '../../models/gavel/bidder.js';

const LOOKS = ['gentleman', 'lady', 'collector'];
const ARM = 0.38;
/** The arm turns from hanging a little forward to straight up. */
const REACH = { from: 0.7, to: 2.75 };
const STICK = 0.34;
/** How far to the side of a guest the paddle is held. */
export const PADDLE_X = -0.44;
/** The disc's height above the guest's feet at no interest and at full interest. */
export const DISC = { low: 1, high: 2.5, radius: 0.26 };
/** The tallest hat, and the room a label needs above a guest. */
export const HEAD_TOP = 1.75;
export const TAG_HEIGHT = 0.36;

const QUIT_TURN = Math.PI * 0.86;
const QUIT_COLOUR = 'silver';

/** The post the paddle climbs. Its cap is full interest, its notch is half. */
const buildScale = () => group('scale', [
  part('post', bar([0, 0, 0], [0, DISC.high, 0], 0.022, 5), 'steel'),
  part('notches', [(DISC.low + DISC.high) / 2, DISC.high].map((y) => bar([-0.12, y, 0], [0.12, y, 0], 0.02, 4)), 'steel'),
], { at: [PADDLE_X, 0, -0.12] });

const buildGlow = () => part('glow', tube(0.52, 0.52, 0.03, 20), 'gold');

/** Splits the held paddle into a stick that stretches from the hand and a disc that rides on top of it. */
function detachPaddle(model) {
  const paddle = model.getObjectByName('paddle');
  model.add(paddle);
  paddle.rotation.set(0, 0, 0);
  paddle.scale.setScalar(1);
  paddle.position.set(PADDLE_X, 0, 0);
  const stick = paddle.getObjectByName('stick');
  const disc = group('discOnTop', ['disc', 'plate', 'number'].map((name) => paddle.getObjectByName(name)));
  for (const piece of disc.children) piece.position.y = 0;
  paddle.add(disc);
  return { paddle, stick, disc, rim: disc.getObjectByName('disc') };
}

/**
 * @param {number} id decides the look and the paddle's number, nothing else
 * @param {{ motion: () => number }} options motion scales swaying, 1 or less
 */
export function createGuest(id, { motion }) {
  const model = castShadows(bidder.build({ look: LOOKS[id % LOOKS.length], number: id + 1 }));
  const { paddle, stick, disc, rim } = detachPaddle(model);
  const arm = model.getObjectByName('armRight');
  arm.rotation.z = -0.2;
  const [scale, glow] = [buildScale(), buildGlow()];
  const mover = group('mover', [model]);
  const root = group(`guest${id}`, [mover, scale, glow]);

  const place = Object.fromEntries(['x', 'y', 'z'].map((axis) => [axis, spring({ value: 0, target: 0, frequency: 0.75, damping: 1 })]));
  const level = spring({ value: 0, target: 0, frequency: 3.5, damping: 1 });
  const turn = spring({ value: 0, target: 0, frequency: 1.6, damping: 1 });
  const springs = [...Object.values(place), level, turn];
  const breath = idleBreathe(targetOf(model), { amount: 0.018 * motion() });
  breath.update(id * 0.7);

  const own = new Map();
  model.traverse((node) => { if (node.isMesh) own.set(node, node.material); });

  const now = { up: true, leading: false, seated: false, unease: 0 };
  let gesture = null;
  let seconds = id;

  function dress() {
    for (const [mesh, material] of own) mesh.material = now.up ? material : paint(QUIT_COLOUR);
    if (now.up) rim.material = paint(now.leading ? 'gold' : 'red');
  }

  function drawPaddle() {
    const height = Math.min(1, Math.max(0, level.value));
    const angle = REACH.from + (REACH.to - REACH.from) * height;
    const hand = { y: SHOULDER[1] - ARM * Math.cos(angle), z: ARM * Math.sin(angle) };
    const top = DISC.low + (DISC.high - DISC.low) * height;
    arm.rotation.x = -angle;
    paddle.position.z = hand.z;
    stick.position.y = hand.y - 0.12;
    stick.scale.y = Math.max(0.01, (top - stick.position.y) / STICK);
    disc.position.y = top;
    paddle.visible = scale.visible = now.up && now.seated;
  }

  return {
    id,
    root,
    /** Height of the disc above the feet, as drawn. */
    get discHeight() { return disc.position.y; },
    get up() { return now.up; },
    get leading() { return now.leading; },
    /** Sends the guest to a seat, on foot unless `atOnce`. */
    seat({ x, y, z }, atOnce = false) {
      place.x.target = x;
      place.y.target = y;
      place.z.target = z;
      if (atOnce) for (const axis of Object.values(place)) axis.value = axis.target;
    },
    /** @param {{ up?: boolean, leading?: boolean, height?: number, seated?: boolean, unease?: number }} state */
    set({ height = level.target, ...state }) {
      Object.assign(now, state);
      level.target = height;
      turn.target = now.up ? 0 : QUIT_TURN;
      glow.visible = now.leading && now.up;
      dress();
    },
    hop(height = 0.2, duration = 0.35) {
      mover.position.y = 0;
      mover.scale.setScalar(1);
      gesture = bounce(targetOf(mover), { height, duration });
    },
    update(dt) {
      seconds += dt;
      for (const each of springs) each.update(dt);
      root.position.set(place.x.value, place.y.value, place.z.value);
      const pace = Math.min(1, Math.hypot(place.x.velocity, place.z.velocity));
      model.position.y = pace * 0.07 * Math.abs(Math.sin(seconds * 11));
      model.rotation.y = turn.value;
      model.rotation.z = now.unease * 0.16 * motion() * Math.sin(seconds * 9);
      breath.update(dt);
      gesture?.update(dt);
      drawPaddle();
    },
  };
}
