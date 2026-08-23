import './style.css';
import { mountList } from './list-component';
import { assertNever } from './never';
import { renderProposal } from './proposal';
import { mountReviewBoard } from './review-board';
import { SEED_TODOS, TODO_STORAGE_KEY } from './todos';

type Tab = 'proposal' | 'todo';

function activateTab(tab: Tab): void {
  switch (tab) {
    case 'proposal':
    case 'todo':
      break;
    default:
      assertNever(tab);
  }

  document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.getElementById('panel-proposal')?.classList.toggle('active', tab === 'proposal');
  document.getElementById('panel-todo')?.classList.toggle('active', tab === 'todo');
}

function parseTab(value: string | undefined): Tab | null {
  if (value === 'proposal' || value === 'todo') return value;
  return null;
}

function renderApp(): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = /* html */ `
    <header class="site-header">
      <h1>Kimi Café Vancouver</h1>
      <div class="subtitle">北美首个 Kimi Café——一家被 Kimi 接管的咖啡馆</div>
      <div class="tagline">$ Unlimited Kimi K3 · Zero queue · Free coffee</div>
      <div class="meta-row">
        <span class="meta-pill">📅 2026-09-26 SAT</span>
        <span class="meta-pill">📍 VANCOUVER BC</span>
        <span class="meta-pill">🎯 CAFÉ CO-WORK</span>
        <span class="meta-pill">v0.1 DRAFT</span>
      </div>
    </header>

    <nav class="tabs">
      <button class="tab-btn active" data-tab="proposal">
        提案 · 审阅状态板
      </button>
      <button class="tab-btn" data-tab="todo">
        待办清单
      </button>
    </nav>

    <section class="tab-panel active" id="panel-proposal">
      ${renderProposal()}
    </section>

    <section class="tab-panel" id="panel-todo">
      <div id="todo-mount"></div>
    </section>

    <footer class="site-footer">
      Kimi Café Vancouver · 提案 v0.1 · 社区主办、Kimi 官方支持
    </footer>
  `;

  document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = parseTab(btn.dataset.tab);
      if (tab) activateTab(tab);
    });
  });

  const reviewRoot = document.getElementById('review-board-root');
  if (reviewRoot) mountReviewBoard(reviewRoot);

  const todoRoot = document.getElementById('todo-mount');
  if (todoRoot) {
    mountList(todoRoot, {
      storageKey: TODO_STORAGE_KEY,
      seedItems: SEED_TODOS,
      themeAttr: 'neo-brutal',
      labels: {
        title: '待办清单',
        addPlaceholder: '添加新的待办事项…',
        addButton: '添加',
        empty: '暂无待办事项，添加一个吧 ✦',
        stats: (done, total) => `${done} / ${total} 完成`,
      },
    });
  }
}

renderApp();
