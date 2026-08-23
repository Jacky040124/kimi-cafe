import { escapeAttr, escapeHtml } from './html';
import { generateId } from './id';

export interface GenericListItem {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
}

export interface ListClassNames {
  root: string;
  header: string;
  title: string;
  stats: string;
  inputRow: string;
  input: string;
  addButton: string;
  list: string;
  item: string;
  itemDone: string;
  itemDragging: string;
  itemDragOverBefore: string;
  itemDragOverAfter: string;
  dragHandle: string;
  reorder: string;
  moveButton: string;
  checkbox: string;
  checkboxChecked: string;
  text: string;
  textEditing: string;
  actions: string;
  actionButton: string;
  deleteButton: string;
  empty: string;
}

export interface ListLabels {
  title: string;
  addPlaceholder: string;
  addButton: string;
  empty: string;
  stats: (done: number, total: number) => string;
  dragHandle: string;
  moveUp: string;
  moveDown: string;
  edit: string;
  save: string;
  delete: string;
}

export interface ListFeatures {
  add: boolean;
  toggle: boolean;
  edit: boolean;
  delete: boolean;
  reorder: boolean;
  moveButtons: boolean;
}

export interface ListSeedItem {
  text: string;
  done?: boolean;
}

export interface CreateListOptions {
  storageKey: string;
  seedItems?: ListSeedItem[];
  classes?: Partial<ListClassNames>;
  labels?: Partial<ListLabels>;
  features?: Partial<ListFeatures>;
  /** Set as data-theme on the root for CSS token / theme overrides. */
  themeAttr?: string;
}

export interface ListHandle {
  destroy(): void;
  getItems(): GenericListItem[];
  refresh(): void;
}

export const DEFAULT_LIST_CLASSES: ListClassNames = {
  root: 'todo-panel',
  header: 'todo-header',
  title: '',
  stats: 'todo-stats',
  inputRow: 'todo-input-row',
  input: 'todo-input',
  addButton: 'todo-add-btn',
  list: 'todo-list',
  item: 'todo-item',
  itemDone: 'done',
  itemDragging: 'dragging',
  itemDragOverBefore: 'drag-over-before',
  itemDragOverAfter: 'drag-over-after',
  dragHandle: 'todo-drag-handle',
  reorder: 'todo-reorder',
  moveButton: 'todo-move-btn',
  checkbox: 'todo-checkbox',
  checkboxChecked: 'checked',
  text: 'todo-text',
  textEditing: 'todo-text-editing',
  actions: 'todo-actions',
  actionButton: 'todo-action-btn',
  deleteButton: 'todo-action-btn delete',
  empty: 'todo-empty',
};

const DEFAULT_LABELS: ListLabels = {
  title: '清单',
  addPlaceholder: '添加新项目…',
  addButton: '添加',
  empty: '暂无项目',
  stats: (done, total) => `${done} / ${total}`,
  dragHandle: '拖动排序',
  moveUp: '上移',
  moveDown: '下移',
  edit: '编辑',
  save: '保存',
  delete: '删除',
};

const DEFAULT_FEATURES: ListFeatures = {
  add: true,
  toggle: true,
  edit: true,
  delete: true,
  reorder: true,
  moveButtons: true,
};

export function loadItems(storageKey: string, seedItems: ListSeedItem[] = []): GenericListItem[] {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const parsed = JSON.parse(raw) as GenericListItem[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    /* corrupted — fall through to seed */
  }
  const seeded = seedItems.map((item) => ({
    id: generateId(),
    text: item.text,
    done: Boolean(item.done),
    createdAt: Date.now(),
  }));
  saveItems(storageKey, seeded);
  return seeded;
}

export function saveItems(storageKey: string, items: GenericListItem[]): void {
  localStorage.setItem(storageKey, JSON.stringify(items));
}

export function addItem(items: GenericListItem[], text: string): GenericListItem[] {
  return [
    { id: generateId(), text: text.trim(), done: false, createdAt: Date.now() },
    ...items,
  ];
}

export function toggleItem(items: GenericListItem[], id: string): GenericListItem[] {
  return items.map((item) => (item.id === id ? { ...item, done: !item.done } : item));
}

export function deleteItem(items: GenericListItem[], id: string): GenericListItem[] {
  return items.filter((item) => item.id !== id);
}

export function editItem(items: GenericListItem[], id: string, text: string): GenericListItem[] {
  return items.map((item) => (item.id === id ? { ...item, text: text.trim() } : item));
}

export function moveItemByOffset(
  items: GenericListItem[],
  id: string,
  offset: -1 | 1,
): GenericListItem[] {
  const from = items.findIndex((item) => item.id === id);
  const to = from + offset;
  if (from < 0 || to < 0 || to >= items.length) return items;
  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

export function moveItemTo(
  items: GenericListItem[],
  fromId: string,
  toId: string,
  place: 'before' | 'after',
): GenericListItem[] {
  if (fromId === toId) return items;
  const from = items.findIndex((item) => item.id === fromId);
  const to = items.findIndex((item) => item.id === toId);
  if (from < 0 || to < 0) return items;
  const next = [...items];
  const [moved] = next.splice(from, 1);
  let insertAt = next.findIndex((item) => item.id === toId);
  if (insertAt < 0) return items;
  if (place === 'after') insertAt += 1;
  next.splice(insertAt, 0, moved);
  return next;
}

export function mountList(container: HTMLElement, options: CreateListOptions): ListHandle {
  const classes: ListClassNames = { ...DEFAULT_LIST_CLASSES, ...options.classes };
  const labels: ListLabels = { ...DEFAULT_LABELS, ...options.labels };
  const features: ListFeatures = { ...DEFAULT_FEATURES, ...options.features };

  let items = loadItems(options.storageKey, options.seedItems ?? []);
  let editingId: string | null = null;
  let dragId: string | null = null;
  let destroyed = false;

  function persist(next: GenericListItem[]): void {
    items = next;
    saveItems(options.storageKey, items);
  }

  function render(): void {
    if (destroyed) return;

    const doneCount = items.filter((item) => item.done).length;
    const itemsHtml = items.length === 0
      ? `<div class="${classes.empty}">${escapeHtml(labels.empty)}</div>`
      : `<ul class="${classes.list}">${items.map(renderItem).join('')}</ul>`;

    const addRow = features.add
      ? /* html */ `
        <div class="${classes.inputRow}">
          <input
            class="${classes.input}"
            type="text"
            placeholder="${escapeAttr(labels.addPlaceholder)}"
            data-list-new-input
          />
          <button class="${classes.addButton}" type="button" data-list-add>${escapeHtml(labels.addButton)}</button>
        </div>
      `
      : '';

    const titleClass = classes.title ? ` class="${classes.title}"` : '';

    container.innerHTML = /* html */ `
      <div class="${classes.root}"${options.themeAttr ? ` data-theme="${escapeAttr(options.themeAttr)}"` : ''}>
        <div class="${classes.header}">
          <h2${titleClass}>${escapeHtml(labels.title)}</h2>
          <span class="${classes.stats}">${escapeHtml(labels.stats(doneCount, items.length))}</span>
        </div>
        ${addRow}
        ${itemsHtml}
      </div>
    `;

    bindEvents();
  }

  function renderItem(item: GenericListItem): string {
    const isEditing = editingId === item.id;
    const itemClasses = [classes.item];
    if (item.done) itemClasses.push(classes.itemDone);

    const textPart = isEditing
      ? `<input class="${classes.textEditing}" type="text" value="${escapeAttr(item.text)}" data-edit-id="${item.id}" />`
      : `<span class="${classes.text}" data-dblclick-id="${item.id}">${escapeHtml(item.text)}</span>`;

    const dragHandle = features.reorder
      ? `<span class="${classes.dragHandle}" data-drag-handle data-item-id="${item.id}" title="${escapeAttr(labels.dragHandle)}" aria-label="${escapeAttr(labels.dragHandle)}" role="button" tabindex="0" draggable="true">⠿</span>`
      : '';

    const moveButtons = features.reorder && features.moveButtons
      ? /* html */ `
        <div class="${classes.reorder}">
          <button class="${classes.moveButton}" type="button" data-move="-1" data-item-id="${item.id}" title="${escapeAttr(labels.moveUp)}" aria-label="${escapeAttr(labels.moveUp)}">▲</button>
          <button class="${classes.moveButton}" type="button" data-move="1" data-item-id="${item.id}" title="${escapeAttr(labels.moveDown)}" aria-label="${escapeAttr(labels.moveDown)}">▼</button>
        </div>
      `
      : '';

    const checkbox = features.toggle
      ? `<div class="${classes.checkbox}${item.done ? ` ${classes.checkboxChecked}` : ''}" data-toggle-id="${item.id}">${item.done ? '✓' : ''}</div>`
      : '';

    const editBtn = features.edit
      ? isEditing
        ? `<button class="${classes.actionButton}" type="button" data-save-id="${item.id}" title="${escapeAttr(labels.save)}">✓</button>`
        : `<button class="${classes.actionButton}" type="button" data-edit-id-btn="${item.id}" title="${escapeAttr(labels.edit)}">✎</button>`
      : '';

    const deleteBtn = features.delete
      ? `<button class="${classes.deleteButton}" type="button" data-delete-id="${item.id}" title="${escapeAttr(labels.delete)}">✕</button>`
      : '';

    return /* html */ `
      <li class="${itemClasses.join(' ')}" data-item-id="${item.id}">
        ${dragHandle}
        ${moveButtons}
        ${checkbox}
        ${textPart}
        <div class="${classes.actions}">
          ${editBtn}
          ${deleteBtn}
        </div>
      </li>
    `;
  }

  function focusNewInput(): void {
    const input = container.querySelector<HTMLInputElement>('[data-list-new-input]');
    if (input) input.focus();
  }

  function beginEdit(id: string): void {
    editingId = id;
    render();
    const editInput = container.querySelector<HTMLInputElement>(`[data-edit-id="${id}"]`);
    if (editInput) {
      editInput.focus();
      editInput.selectionStart = editInput.value.length;
    }
  }

  function commitEdit(id: string): void {
    const input = container.querySelector<HTMLInputElement>(`[data-edit-id="${id}"]`);
    if (input && input.value.trim()) {
      persist(editItem(items, id, input.value));
    }
    editingId = null;
    render();
  }

  function clearDragOver(): void {
    container.querySelectorAll(`.${classes.itemDragOverBefore}, .${classes.itemDragOverAfter}`).forEach((el) => {
      el.classList.remove(classes.itemDragOverBefore, classes.itemDragOverAfter);
    });
  }

  function dropPlace(event: DragEvent, row: HTMLElement): 'before' | 'after' {
    const rect = row.getBoundingClientRect();
    return event.clientY > rect.top + rect.height / 2 ? 'after' : 'before';
  }

  function bindEvents(): void {
    const addBtn = container.querySelector<HTMLButtonElement>('[data-list-add]');
    const newInput = container.querySelector<HTMLInputElement>('[data-list-new-input]');

    if (addBtn && newInput) {
      const submit = (): void => {
        if (!newInput.value.trim()) return;
        persist(addItem(items, newInput.value));
        render();
        focusNewInput();
      };
      addBtn.addEventListener('click', submit);
      newInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') submit();
      });
    }

    container.querySelectorAll<HTMLElement>('[data-toggle-id]').forEach((el) => {
      el.addEventListener('click', () => {
        persist(toggleItem(items, el.dataset.toggleId!));
        render();
      });
    });

    container.querySelectorAll<HTMLElement>('[data-delete-id]').forEach((el) => {
      el.addEventListener('click', () => {
        persist(deleteItem(items, el.dataset.deleteId!));
        render();
      });
    });

    container.querySelectorAll<HTMLElement>('[data-edit-id-btn]').forEach((el) => {
      el.addEventListener('click', () => beginEdit(el.dataset.editIdBtn!));
    });

    container.querySelectorAll<HTMLElement>('[data-dblclick-id]').forEach((el) => {
      el.addEventListener('dblclick', () => beginEdit(el.dataset.dblclickId!));
    });

    container.querySelectorAll<HTMLElement>('[data-save-id]').forEach((el) => {
      el.addEventListener('click', () => commitEdit(el.dataset.saveId!));
    });

    container.querySelectorAll<HTMLInputElement>('[data-edit-id]').forEach((input) => {
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          commitEdit(input.dataset.editId!);
        } else if (event.key === 'Escape') {
          editingId = null;
          render();
        }
      });
    });

    container.querySelectorAll<HTMLElement>('[data-move]').forEach((el) => {
      el.addEventListener('click', () => {
        const offset = Number(el.dataset.move);
        if (offset !== -1 && offset !== 1) return;
        persist(moveItemByOffset(items, el.dataset.itemId!, offset));
        render();
      });
    });

    if (!features.reorder) return;

    container.querySelectorAll<HTMLElement>('[data-drag-handle]').forEach((handle) => {
      handle.addEventListener('dragstart', (event) => {
        dragId = handle.dataset.itemId ?? null;
        const row = handle.closest<HTMLElement>('[data-item-id]');
        row?.classList.add(classes.itemDragging);
        if (event.dataTransfer && dragId) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', dragId);
        }
      });

      handle.addEventListener('dragend', () => {
        container.querySelectorAll(`.${classes.itemDragging}`).forEach((el) => {
          el.classList.remove(classes.itemDragging);
        });
        clearDragOver();
        dragId = null;
      });
    });

    container.querySelectorAll<HTMLElement>(`li[data-item-id]`).forEach((row) => {
      row.addEventListener('dragover', (event) => {
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
        clearDragOver();
        const place = dropPlace(event, row);
        row.classList.add(place === 'after' ? classes.itemDragOverAfter : classes.itemDragOverBefore);
      });

      row.addEventListener('dragleave', () => {
        row.classList.remove(classes.itemDragOverBefore, classes.itemDragOverAfter);
      });

      row.addEventListener('drop', (event) => {
        event.preventDefault();
        const fromId = dragId ?? event.dataTransfer?.getData('text/plain');
        const toId = row.dataset.itemId;
        const place = dropPlace(event, row);
        clearDragOver();
        if (!fromId || !toId) return;
        persist(moveItemTo(items, fromId, toId, place));
        render();
      });
    });
  }

  render();

  return {
    destroy(): void {
      destroyed = true;
      container.innerHTML = '';
    },
    getItems(): GenericListItem[] {
      return items;
    },
    refresh(): void {
      render();
    },
  };
}
