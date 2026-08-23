export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
}

const STORAGE_KEY = 'kimi-cafe-todos';

const SEED_TODOS: Omit<TodoItem, 'id' | 'createdAt'>[] = [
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

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function loadTodos(): TodoItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as TodoItem[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    /* corrupted — fall through to seed */
  }
  const seeded = SEED_TODOS.map((t) => ({
    ...t,
    id: generateId(),
    createdAt: Date.now(),
  }));
  saveTodos(seeded);
  return seeded;
}

export function saveTodos(todos: TodoItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function addTodo(todos: TodoItem[], text: string): TodoItem[] {
  const next = [
    { id: generateId(), text: text.trim(), done: false, createdAt: Date.now() },
    ...todos,
  ];
  saveTodos(next);
  return next;
}

export function toggleTodo(todos: TodoItem[], id: string): TodoItem[] {
  const next = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  saveTodos(next);
  return next;
}

export function deleteTodo(todos: TodoItem[], id: string): TodoItem[] {
  const next = todos.filter((t) => t.id !== id);
  saveTodos(next);
  return next;
}

export function editTodo(todos: TodoItem[], id: string, text: string): TodoItem[] {
  const next = todos.map((t) => (t.id === id ? { ...t, text: text.trim() } : t));
  saveTodos(next);
  return next;
}
