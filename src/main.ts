import './style.css';
import { renderProposal } from './proposal';
import {
  loadTodos,
  addTodo,
  toggleTodo,
  deleteTodo,
  editTodo,
} from './todos';
import type { TodoItem } from './todos';

type Tab = 'proposal' | 'todo';

let currentTab: Tab = 'proposal';
let todos: TodoItem[] = [];
let editingId: string | null = null;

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
      <button class="tab-btn ${currentTab === 'proposal' ? 'active' : ''}" data-tab="proposal">
        提案 · 审阅状态板
      </button>
      <button class="tab-btn ${currentTab === 'todo' ? 'active' : ''}" data-tab="todo">
        待办清单
      </button>
    </nav>

    <section class="tab-panel ${currentTab === 'proposal' ? 'active' : ''}" id="panel-proposal">
      ${renderProposal()}
    </section>

    <section class="tab-panel ${currentTab === 'todo' ? 'active' : ''}" id="panel-todo">
      ${renderTodoPanel()}
    </section>

    <footer class="site-footer">
      Kimi Café Vancouver · 提案 v0.1 · 社区主办、Kimi 官方支持
    </footer>
  `;

  bindEvents();
}

function renderTodoPanel(): string {
  const doneCount = todos.filter((t) => t.done).length;
  const totalCount = todos.length;

  const itemsHtml = todos.length === 0
    ? '<div class="todo-empty">暂无待办事项，添加一个吧 ✦</div>'
    : todos.map((t) => renderTodoItem(t)).join('');

  return /* html */ `
    <div class="todo-header">
      <h2>待办清单</h2>
      <span class="todo-stats">${doneCount} / ${totalCount} 完成</span>
    </div>
    <div class="todo-input-row">
      <input
        class="todo-input"
        type="text"
        placeholder="添加新的待办事项…"
        id="todo-new-input"
      />
      <button class="todo-add-btn" id="todo-add-btn">添加</button>
    </div>
    <ul class="todo-list">
      ${itemsHtml}
    </ul>
  `;
}

function renderTodoItem(t: TodoItem): string {
  const isEditing = editingId === t.id;

  const textPart = isEditing
    ? `<input class="todo-text-editing" type="text" value="${escapeAttr(t.text)}" data-edit-id="${t.id}" />`
    : `<span class="todo-text" data-dblclick-id="${t.id}">${escapeHtml(t.text)}</span>`;

  return /* html */ `
    <li class="todo-item ${t.done ? 'done' : ''}" data-id="${t.id}">
      <div
        class="todo-checkbox ${t.done ? 'checked' : ''}"
        data-toggle-id="${t.id}"
      >${t.done ? '✓' : ''}</div>
      ${textPart}
      <div class="todo-actions">
        ${isEditing
          ? `<button class="todo-action-btn" data-save-id="${t.id}" title="保存">✓</button>`
          : `<button class="todo-action-btn" data-edit-id-btn="${t.id}" title="编辑">✎</button>`
        }
        <button class="todo-action-btn delete" data-delete-id="${t.id}" title="删除">✕</button>
      </div>
    </li>
  `;
}

function escapeHtml(s: string): string {
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

function escapeAttr(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function bindEvents(): void {
  document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab as Tab | undefined;
      if (tab) {
        currentTab = tab;
        renderApp();
      }
    });
  });

  const newInput = document.getElementById('todo-new-input') as HTMLInputElement | null;
  const addBtn = document.getElementById('todo-add-btn');

  if (addBtn && newInput) {
    addBtn.addEventListener('click', () => {
      if (newInput.value.trim()) {
        todos = addTodo(todos, newInput.value);
        renderApp();
        focusTodoInput();
      }
    });

    newInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && newInput.value.trim()) {
        todos = addTodo(todos, newInput.value);
        renderApp();
        focusTodoInput();
      }
    });
  }

  document.querySelectorAll<HTMLElement>('[data-toggle-id]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.toggleId!;
      todos = toggleTodo(todos, id);
      renderApp();
    });
  });

  document.querySelectorAll<HTMLElement>('[data-delete-id]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.deleteId!;
      todos = deleteTodo(todos, id);
      renderApp();
    });
  });

  document.querySelectorAll<HTMLElement>('[data-edit-id-btn]').forEach((el) => {
    el.addEventListener('click', () => {
      editingId = el.dataset.editIdBtn!;
      renderApp();
      const editInput = document.querySelector<HTMLInputElement>(`[data-edit-id="${editingId}"]`);
      if (editInput) {
        editInput.focus();
        editInput.selectionStart = editInput.value.length;
      }
    });
  });

  document.querySelectorAll<HTMLElement>('[data-dblclick-id]').forEach((el) => {
    el.addEventListener('dblclick', () => {
      editingId = el.dataset.dblclickId!;
      renderApp();
      const editInput = document.querySelector<HTMLInputElement>(`[data-edit-id="${editingId}"]`);
      if (editInput) {
        editInput.focus();
        editInput.selectionStart = editInput.value.length;
      }
    });
  });

  document.querySelectorAll<HTMLElement>('[data-save-id]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.saveId!;
      commitEdit(id);
    });
  });

  document.querySelectorAll<HTMLInputElement>('.todo-text-editing').forEach((input) => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const id = input.dataset.editId!;
        commitEdit(id);
      } else if (e.key === 'Escape') {
        editingId = null;
        renderApp();
      }
    });
  });
}

function commitEdit(id: string): void {
  const input = document.querySelector<HTMLInputElement>(`[data-edit-id="${id}"]`);
  if (input && input.value.trim()) {
    todos = editTodo(todos, id, input.value);
  }
  editingId = null;
  renderApp();
}

function focusTodoInput(): void {
  setTimeout(() => {
    const input = document.getElementById('todo-new-input') as HTMLInputElement | null;
    if (input) input.focus();
  }, 0);
}

todos = loadTodos();
renderApp();
