/** Every tunable number of the game. Times are seconds, money is ¥. */
export const CONFIG = {
  tick: 0.05,
  lotCount: 36,

  categories: { furniture: '家具', painting: '字画', jewelry: '珠宝', clock: '钟表' },
  heats: {
    cold: { label: '冷', factor: 0.6 },
    normal: { label: '平', factor: 1 },
    hot: { label: '热', factor: 1.5 },
  },

  /** `early` and `late` are the tier's share of lots at the start and the end of the session. */
  tiers: [
    { min: 100, max: 300, round: 20, early: 0.6, late: 0.15 },
    { min: 400, max: 900, round: 20, early: 0.35, late: 0.4 },
    { min: 1200, max: 3000, round: 100, early: 0.05, late: 0.45 },
  ],

  trend: { gapMin: 4, gapMax: 6, announceAhead: 3 },

  bidding: {
    openingShare: 0.7,
    stepShare: 0.05,
    stepMin: 10,
    startBidders: 4,
    hotExtraBidders: 2,
    limitSigma: 0.35,
    /** Seconds a bidder with headroom takes to answer a bid. */
    quick: { min: 0.8, max: 2.2 },
    /** A bidder within `steps` steps of the limit is slow, and may give up when the turn comes. */
    slow: { steps: 2, min: 2, max: 5, giveUp: 0.35 },
    keenInterest: 0.6,
    keenJumpChance: 0.2,
  },

  paddle: { span: 0.3, noise: 0.15 },

  latecomers: {
    slots: 2,
    chance: { cold: 0.2, normal: 0.35, hot: 0.55 },
    arriveMin: 2,
    arriveMax: 8,
    doorSeconds: 1.5,
    limitBoost: 1.1,
  },

  chantAt: [1, 2.2],
  /** After `grace` seconds of silence the leader's odds of leaving climb by `climb` x temper per second, per second. */
  walkaway: { grace: 1.2, climb: 1, temperMin: 0.5, temperMax: 2, runnerUpSteps: 1, passedInShare: 0.6 },

  commission: 0.1,
  upgrades: {
    fame: { name: '名气', effect: '每件开场多 2 位买家', costs: [40, 950], bidders: 2 },
    storage: { name: '库房扩建', effect: '库房多 2 格', costs: [120], slots: 2 },
    assistant: { name: '助手', effect: '便宜的拍品自动敲槌，两倍速', costs: [260], speed: 2 },
    invite: { name: '请柬', effect: '迟到买家多 50%，门口提前 2.5 秒看到', costs: [460], chanceFactor: 1.5, doorSeconds: 2.5 },
    eyes: { name: '眼线', effect: '看劲头的误差减半', costs: [680], noiseFactor: 0.5 },
  },
  assistantDefaults: { threshold: 300, percent: 100 },
  /** The assistant never takes the top tier. */
  assistantThresholds: [300, 900],
  assistantPercent: { min: 80, max: 130 },

  VARIANTS: {
    moving: { trends: true, storeroom: 3, debtPerEstimate: 1.3, upgrades: ['fame', 'storage', 'assistant', 'invite', 'eyes'] },
    fixed: { trends: false, storeroom: 0, debtPerEstimate: 1.05, upgrades: ['fame', 'assistant', 'invite', 'eyes'] },
  },
};
