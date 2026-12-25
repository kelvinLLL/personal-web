/** Crop ids in display order. */
export const CROP_IDS = ['wheat', 'tomato', 'pumpkin'];

/** What an event card may say, for validateCard(); size and length are drawn when the card is dealt. */
export const EVENT_VOCABULARY = {
  name: { maxLength: 12 },
  crops: { someOf: CROP_IDS },
  direction: { oneOf: [1, -1] },
};

/** Every tunable number of the rules. Times are in seconds, money in yuan. */
export const CONFIG = {
  stepSeconds: 0.1,
  sessionSeconds: 600,
  startPlots: 6,
  barnCapacity: 6,
  payChunk: 100,

  /** `noise` is the size of the random trend kick per tick, as a share of the usual price. */
  crops: {
    wheat: { name: '小麦', growSeconds: 15, usualPrice: 16, spoilSeconds: null, noise: 0.004, persistence: 0.85 },
    tomato: { name: '番茄', growSeconds: 18, usualPrice: 19, spoilSeconds: 25, noise: 0.016, persistence: 0.85 },
    pumpkin: { name: '南瓜', growSeconds: 31, usualPrice: 34, spoilSeconds: null, noise: 0.006, persistence: 0.92 },
  },

  /** Shares are of the usual price. Rises shrink between softCapFrom and cap. */
  market: {
    tickSeconds: 3,
    pull: 0.2,
    floor: 0.3,
    softCapFrom: 2,
    cap: 2.5,
    historyLength: 20,
    flatBelow: 0.005,
  },

  events: {
    firstSeconds: [8, 14],
    gapSeconds: [25, 40],
    countdownSeconds: 12,
    forecastCountdownSeconds: 24,
    size: [0.3, 0.9],
    /** The upgraded forecast names the band the size falls in. */
    sizeBands: [[0.3, 0.5], [0.5, 0.7], [0.7, 0.9]],
    pushTicks: [3, 6],
    list: [
      { name: '集市节', crops: ['tomato'], direction: 1 },
      { name: '面包店抢购', crops: ['wheat'], direction: 1 },
      { name: '南瓜灯节', crops: ['pumpkin'], direction: 1 },
      { name: '外地番茄到货', crops: ['tomato'], direction: -1 },
      { name: '邻村小麦丰收', crops: ['wheat'], direction: -1 },
      { name: '南瓜积压', crops: ['pumpkin'], direction: -1 },
      { name: '寒潮要来', crops: ['tomato', 'pumpkin'], direction: 1 },
      { name: '连日阴雨没人赶集', crops: ['wheat', 'tomato'], direction: -1 },
    ],
  },

  upgrades: {
    plots: { name: '开荒', effect: '多 3 块地', costs: [550, 1150], plotsPerLevel: 3 },
    barn: { name: '扩仓', effect: '谷仓多放 12 个', costs: [190], capacityPerLevel: 12 },
    helper: { name: '帮工', effect: '每 1.5 秒照看一块地：熟了就收，空了就种。不管卖', costs: [30] },
    forecast: { name: '预报', effect: '提前 24 秒预告，并说出涨跌幅度', costs: [200] },
    autoSell: { name: '代销', effect: '价格达到你定的线就自动卖，每个多给 20%', costs: [330] },
  },

  helper: {
    everySeconds: 1.5,
    rules: { wheat: '只种小麦', tomato: '只种番茄', pumpkin: '只种南瓜', follow: '跟着预告种' },
    defaultRule: 'wheat',
  },

  autoSell: { minPercent: 120, maxPercent: 200, defaultPercent: 150, bonusPercent: 20 },
};

/** The two versions under comparison. */
export const VARIANTS = {
  moving: {
    pricesMove: true,
    mortgage: 5765,
    upgrades: ['plots', 'barn', 'helper', 'forecast', 'autoSell'],
    helperRules: ['wheat', 'tomato', 'pumpkin', 'follow'],
  },
  fixed: {
    pricesMove: false,
    mortgage: 4700,
    upgrades: ['plots', 'barn', 'helper'],
    helperRules: ['wheat', 'tomato', 'pumpkin'],
  },
};
