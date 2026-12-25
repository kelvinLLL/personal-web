/** Connects the clips to the models of the catalogue. */
import * as clips from '../present/clips.js';
import { parallel, tween } from '../present/anim.js';
import { defaultsOf } from './index.js';
import { shatter } from './shards.js';

/** A three.js object as a clip target. */
export const targetOf = ({ position, rotation, scale }, channels = {}) => ({ position, rotation, scale, channels });

/** Clips that act on fragments replace the model by its shards while they play. */
function startBurst(object, options) {
  const shards = shatter(object);
  object.parent.add(shards);
  object.visible = false;
  return clips.burst(shards.children.map((shard) => targetOf(shard)), options);
}

/**
 * Starts a clip on a built model. Channels the clip writes are applied to the model's shape after every step.
 * @param {import('./index.js').Model} model
 * @param {import('../vendor/three/build/three.module.js').Object3D} object built by the model, or loaded from its GLB
 * @param {{ id: string, part?: string, options?: object }} clip an entry of `model.clips`
 * @param {object} [params] the parameters the object was built with
 */
export function startClip(model, object, { id, part, options }, params = defaultsOf(model)) {
  if (id === 'burst') return startBurst(object, options);
  const channels = { ...params };
  const motion = clips[id](targetOf(part ? object.getObjectByName(part) : object, channels), options);
  if (!clips.CLIPS[id].live) return motion;
  const reshape = tween({ duration: motion.duration, onUpdate: () => model.apply(object, channels) });
  return parallel(motion, reshape);
}
