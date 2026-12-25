/** Every tunable number and every line of game text. Times are in seconds, money in yuan. */

const MANIAS = [
  { id: 'tulip', name: '郁金香', twist: '没有特别规则：越绷越值钱，绷过头就炸。', leakPerSecond: 0, restock: false },
  { id: 'rail', name: '铁路股', twist: '会漏气：不打气的时候，每秒漏掉 2%。', leakPerSecond: 0.02, restock: false },
  { id: 'sneaker', name: '球鞋', twist: '会补货：每隔 15 秒左右倒数 3 秒，然后压力一下涨四成多，6 秒内慢慢恢复。', leakPerSecond: 0, restock: true },
];

const PLAIN_TWIST = '不会炸，单价不变，60 秒收摊。吹多少，卖多少。';

const VARIANTS = {
  moving: {
    bubble: true,
    priceBase: 0.5,
    priceStrain: 1.5,
    manias: MANIAS,
    upgrades: ['pump', 'fame', 'skin', 'warning', 'auto', 'news'],
  },
  fixed: {
    bubble: false,
    priceBase: 0.75,
    priceStrain: 0,
    roundSeconds: 60,
    /** The gauge is only a readout here; this is about what a fully upgraded pump fills in one round. */
    gaugeFull: 1250,
    manias: MANIAS.map((mania) => ({ ...mania, twist: PLAIN_TWIST, leakPerSecond: 0, restock: false })),
    upgrades: ['pump', 'fame'],
  },
};

export const CONFIG = {
  step: 0.05,
  goal: 1_000_000,
  /** In-round seconds in a session. Cards and shops do not count. */
  sessionSeconds: 600,

  pumpRate: 5,
  sliceFraction: 0.2,
  sliceCooldown: 0.2,
  autoCooldown: 0.5,
  auto: { min: 0.5, max: 0.95, initial: 0.9 },
  /** Share of the slack price paid for what is left when the mania ends. */
  leftoverFactor: 0.5,
  recentWindow: 10,
  /** The market line on screen: one point every `every` seconds, `points` of them. */
  market: { every: 0.5, points: 60, flatBelow: 0.5 },

  basePrice: 152,
  /**
   * Shares are of the peak. A cooling mania closes once it is down to `endShare`. The first mania is at most the
   * median: in a large one a new player pumps for a quarter of a minute before the pressure shows.
   */
  capacity: { median: 320, sigma: 0.45, maxSigmas: 2, firstMaxSigmas: 0, startShare: 0.3, endShare: 0.3, jitter: 0.03 },
  /**
   * Drops in the heat cost a nervous player who leaves on every dip. A late drop can halve capacity: if it stopped at
   * 25%, holding 70% pressure would be safe without reading any sign.
   */
  phases: {
    heat: { seconds: [35, 60], dropRate: 0.04, dropSize: [0.06, 0.12] },
    plateau: { seconds: [15, 25], dropRate: 0.12, dropSize: [0.08, 0.25] },
    cool: { seconds: [12, 22], dropRate: 0.3, dropSize: [0.1, 0.5] },
  },
  /** No drop lands earlier than this, so the longest warning always fits. */
  firstDropAt: 3,
  /** Minimum time between two drops. */
  dropGap: 1.5,
  restock: { every: [13, 17], countdown: 3, drop: 0.3, recover: 6 },
  headlineDelay: [0, 6],
  headlines: {
    heat: ['人人都在谈论它', '隔壁老王也买了', '专家：这次不一样'],
    plateau: ['报纸开始质疑价格', '有人说已经见顶', '老买家开始犹豫'],
    cool: ['大户悄悄离场', '银行不再放贷', '到处都是转让的摊位'],
  },

  upgrades: {
    pump: { name: '大气泵', effect: '打气快 60%', costs: [34000, 78000, 180000], factor: 1.6 },
    fame: { name: '名气', effect: '单价高 40%', costs: [46000, 105000, 240000], factor: 1.4 },
    skin: { name: '厚皮', effect: '炸了能多留一些：15% → 35% → 55%', costs: [46000, 168000], values: [0.15, 0.35, 0.55] },
    warning: { name: '预警', effect: '抖动提前更久：1.2 秒 → 2 秒 → 2.8 秒', costs: [30000, 112000], values: [1.2, 2.0, 2.8] },
    auto: { name: '自动切片', effect: '压力超过你定的线，自动切一片（不看抖动）', costs: [65000] },
    news: { name: '消息灵通', effect: '新闻不再迟到', costs: [53000] },
  },

  VARIANTS,
};
