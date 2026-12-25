/** The catalogue of models. Everything that lists models (gallery, manifest, tests) reads it from here. */
import * as bubble from './pump/bubble.js';
import * as tulip from './pump/tulip.js';
import * as locomotive from './pump/locomotive.js';
import * as sneaker from './pump/sneaker.js';
import * as wedge from './pump/wedge.js';
import * as coin from './pump/coin.js';
import * as banknotes from './pump/banknotes.js';
import * as handPump from './pump/hand-pump.js';
import * as gavel from './gavel/gavel.js';
import * as soundBlock from './gavel/sound-block.js';
import * as paddle from './gavel/paddle.js';
import * as bidder from './gavel/bidder.js';
import * as door from './gavel/door.js';
import { chair, clock, jewel, painting } from './gavel/lots.js';
import * as plot from './harvest/plot.js';
import { pumpkin, tomato, wheat } from './harvest/crops.js';
import * as barn from './harvest/barn.js';
import * as crate from './harvest/crate.js';
import * as helper from './harvest/helper.js';
import * as priceBoard from './harvest/price-board.js';
import * as sparkle from './generic/sparkle.js';
import { arrowDown, arrowUp } from './generic/arrow.js';

export const GAMES = { pump: '吹到一百万', gavel: '清空庄园', harvest: '还清农场', generic: '通用' };

const entry = (path, { meta, build, apply }) => ({ ...meta, path: `shared/models/${path}.js`, build, apply });

/**
 * @typedef {object} Model
 * @property {string} id
 * @property {string} name Chinese name
 * @property {keyof GAMES} game
 * @property {string} path the builder's file, from the repository root
 * @property {Object<string, object>} params sliders ({ name, min, max, step, default }) or choices ({ name, options, default })
 * @property {{ id: string, part?: string, options?: object, given?: object, after?: string, bake?: boolean, name?: string }[]} clips
 *   part: the named part that moves, the whole model if absent; given: parameters it starts from; after: a clip to play
 *   first; bake: also stored in the GLB
 * @property {(params?: object) => import('../vendor/three/build/three.module.js').Group} build
 * @property {(model: import('../vendor/three/build/three.module.js').Group, params: object) => void} [apply] changes an existing model in place
 */

/** @type {Model[]} */
export const MODELS = [
  entry('pump/bubble', bubble), entry('pump/tulip', tulip), entry('pump/locomotive', locomotive), entry('pump/sneaker', sneaker),
  entry('pump/wedge', wedge), entry('pump/coin', coin), entry('pump/banknotes', banknotes), entry('pump/hand-pump', handPump),
  entry('gavel/gavel', gavel), entry('gavel/sound-block', soundBlock), entry('gavel/paddle', paddle), entry('gavel/bidder', bidder),
  entry('gavel/door', door), entry('gavel/lots', chair), entry('gavel/lots', painting), entry('gavel/lots', jewel), entry('gavel/lots', clock),
  entry('harvest/plot', plot), entry('harvest/crops', wheat), entry('harvest/crops', tomato), entry('harvest/crops', pumpkin),
  entry('harvest/barn', barn), entry('harvest/crate', crate), entry('harvest/helper', helper), entry('harvest/price-board', priceBoard),
  entry('generic/sparkle', sparkle), entry('generic/arrow', arrowUp), entry('generic/arrow', arrowDown),
];

/** The default value of every parameter of a model. */
export const defaultsOf = ({ params }) => Object.fromEntries(Object.entries(params).map(([key, spec]) => [key, spec.default]));
