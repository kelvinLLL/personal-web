/** What the coach says while playing. Between them the lines cover every rule a player needs. */
import { CONFIG, VARIANTS } from './config.js';

const SPOIL_WARNING_SECONDS = 12;
const LAST_MINUTE_SECONDS = 60;
const count = (view, status) => view.plots.filter((plot) => plot.status === status).length;

/**
 * Earlier lines go first when several are due. `seen` is observable(state) plus `did`, how often the player has done each
 * kind of action. `point` is the part of the page the line talks about.
 * @type {{ id: string, text: string, point: string, when: Function, until?: Function, seconds?: number, needsMovingPrices?: boolean }[]}
 */
const LESSONS = [
  {
    id: 'plant', text: '点一块空地，把作物种下去', point: 'field-view', seconds: Infinity,
    when: () => true,
    until: ({ did }) => did.plant > 0,
  },
  {
    id: 'lastMinute', text: '最后 1 分钟：没卖的货不算钱，快卖掉', point: 'barn', seconds: 10,
    when: ({ timeLeft }) => timeLeft <= LAST_MINUTE_SECONDS,
  },
  {
    id: 'cashAtEnd', text: '剩下的现金，到点会自动拿去还贷', point: 'debt', seconds: 8,
    when: ({ timeLeft }) => timeLeft <= LAST_MINUTE_SECONDS,
  },
  {
    id: 'spoil', text: '番茄快坏了，先把它卖掉', point: 'stock-tomato', seconds: SPOIL_WARNING_SECONDS,
    when: ({ barn }) => barn.stock.tomato.spoilIn[0] <= SPOIL_WARNING_SECONDS,
    until: ({ barn }) => barn.stock.tomato.count === 0,
  },
  {
    id: 'harvest', text: '熟了！点它，收进谷仓', point: 'field-view', seconds: Infinity,
    when: (seen) => count(seen, 'ripe') > 0,
    until: ({ did }) => did.harvest > 0,
  },
  {
    id: 'full', text: '谷仓满了，卖掉一些才能再收', point: 'barn', seconds: 15,
    when: (seen) => seen.barn.used >= seen.barn.capacity && count(seen, 'ripe') > 0,
    until: ({ barn }) => barn.used < barn.capacity,
  },
  {
    id: 'sell', text: '货进谷仓了，点“全卖”换钱', point: 'barn', seconds: 20,
    when: ({ barn }) => barn.used > 0,
    until: ({ did }) => did.sell > 0,
  },
  {
    id: 'forecast', text: '看消息栏：价格要变，它会提前说', point: 'news', seconds: 7, needsMovingPrices: true,
    when: ({ announcement }) => announcement !== null,
  },
  {
    id: 'drag', text: '按住拖过去，可以连着种、连着收', point: 'field-view', seconds: 7,
    when: ({ did }) => did.plant > 0,
    until: ({ did }) => did.plant >= CONFIG.startPlots,
  },
  {
    id: 'pay', text: `攒够 ¥${CONFIG.payChunk} 了，点“还贷”还掉一笔`, point: 'pay-some', seconds: 12,
    when: ({ cash }) => cash >= CONFIG.payChunk,
    until: ({ did }) => did.pay > 0,
  },
  {
    id: 'upgrade', text: '钱够买升级了，挑一个点下去', point: 'shop-panel', seconds: 10,
    when: ({ shop }) => shop.some(({ affordable }) => affordable),
    until: ({ did }) => did.buy > 0,
  },
  {
    id: 'helper', text: '帮工来了，在这里选他种什么', point: 'helper-rules', seconds: 9,
    when: ({ helperRule }) => helperRule !== null,
    until: ({ did }) => did.setHelperRule > 0,
  },
  {
    id: 'autoSell', text: '拖滑杆，定好涨到多少就自动卖', point: 'auto-sell', seconds: 9, needsMovingPrices: true,
    when: ({ autoSellPercent }) => autoSellPercent !== null,
    until: ({ did }) => did.setAutoSell > 0,
  },
  {
    id: 'choose', text: '点上面的按钮，换一种作物来种', point: 'seeds', seconds: 7,
    when: ({ did }) => did.plant >= 2,
    until: ({ did }) => did.choose > 0,
  },
];

export const lessonsFor = (variant) => LESSONS.filter(({ needsMovingPrices }) => !needsMovingPrices || VARIANTS[variant].pricesMove);

/** Counts what the player has done; the helper and the automatic sales do not count. */
export function createTally() {
  const did = { plant: 0, harvest: 0, sell: 0, buy: 0, pay: 0, setHelperRule: 0, setAutoSell: 0, choose: 0 };
  return {
    did,
    record({ type, by = 'player' }) {
      if (by === 'player' && type in did) did[type] += 1;
    },
  };
}
