/** Seed + storage key for the café todo tab. CRUD lives in the generic list component. */

export const TODO_STORAGE_KEY = 'kimi-cafe-todos';

export interface TodoSeed {
  text: string;
  done: boolean;
}

export const SEED_TODOS: TodoSeed[] = [
  { text: 'B1 · FUNK 私聊——确认包场价格、延时可行性、最低消费结构', done: false },
  { text: 'B2 · 三家场地并行询价（FUNK / Nemesis / MakerLabs）', done: false },
  { text: 'B3 · 联系 Kimi 负责人——确认提额书面文件 + credit 池额度', done: false },
  { text: 'B4 · 四个锚点嘉宾口头确认（@indigox / @strrlthedev / @tokifyi / @theCTO）', done: false },
  { text: 'B5 · Andrew Wilkinson intro 发出', done: false },
  { text: 'R1 · 待审：credit 池 $2–3k 与提额数字口径', done: false },
  { text: 'R2 · 待审：预算表展示范围', done: false },
  { text: 'R3 · 待审：drop-in 门票策略', done: false },
  { text: 'R4 · 待审：happy hour 酒精环节是否写进提案', done: false },
  { text: 'R5 · 待审：锚点名单实名 vs 匿名展示', done: false },
  { text: 'R6 · 待审：特调菜单饮品名定稿', done: false },
];
