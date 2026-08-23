import { escapeAttr, escapeHtml } from './html';
import { generateId } from './id';
import { assertNever } from './never';

export type ReviewStatus = 'pending' | 'confirmed' | 'inquiry' | 'critical';

export interface ReviewComment {
  id: string;
  text: string;
  createdAt: number;
}

export interface ReviewItem {
  id: string;
  text: string;
  owner: string;
  status: ReviewStatus;
  comments: ReviewComment[];
}

const STORAGE_KEY = 'kimi-cafe-review-board';

const SEED_REVIEW_ITEMS: ReviewItem[] = [
  {
    id: 'R1',
    text: 'credit 池要价 $2–3k 与提额数字（15–20M TPM / 500 并发）是否按此口径发给负责人',
    owner: 'Jacky',
    status: 'pending',
    comments: [],
  },
  {
    id: 'R2',
    text: '预算表是否向 Moonshot 全量展示（含缺口），还是只展示 Ask 相关部分',
    owner: 'Jacky',
    status: 'pending',
    comments: [],
  },
  {
    id: 'R3',
    text: '门票策略：drop-in 付费与否（影响「社区免费」观感）',
    owner: 'Jacky',
    status: 'pending',
    comments: [],
  },
  {
    id: 'R4',
    text: 'happy hour（酒）是否写进给 Moonshot 的版本（中国公司对酒精环节的品牌敏感度）',
    owner: 'Jacky',
    status: 'pending',
    comments: [],
  },
  {
    id: 'R5',
    text: '锚点名单是否在提案中实名展示（vs "4 confirmed 10k+ builders"）',
    owner: 'Jacky',
    status: 'pending',
    comments: [],
  },
  {
    id: 'R6',
    text: '特调菜单饮品名最终定稿（当前为占位创意）',
    owner: 'Jacky',
    status: 'pending',
    comments: [],
  },
];

const STATUS_ORDER: ReviewStatus[] = ['pending', 'confirmed', 'inquiry', 'critical'];

export function statusLabel(status: ReviewStatus): string {
  switch (status) {
    case 'pending':
      return '待审';
    case 'confirmed':
      return '已定';
    case 'inquiry':
      return '讨论中';
    case 'critical':
      return '阻塞';
    default:
      return assertNever(status);
  }
}

export function statusBadgeClass(status: ReviewStatus): string {
  switch (status) {
    case 'pending':
      return 'badge-pending';
    case 'confirmed':
      return 'badge-confirmed';
    case 'inquiry':
      return 'badge-inquiry';
    case 'critical':
      return 'badge-critical';
    default:
      return assertNever(status);
  }
}

function isReviewStatus(value: unknown): value is ReviewStatus {
  return value === 'pending' || value === 'confirmed' || value === 'inquiry' || value === 'critical';
}

function normalizeItem(raw: Partial<ReviewItem>, fallback: ReviewItem): ReviewItem {
  const comments = Array.isArray(raw.comments)
    ? raw.comments
      .filter((comment) => comment && typeof comment.text === 'string')
      .map((comment) => ({
        id: typeof comment.id === 'string' ? comment.id : generateId(),
        text: comment.text,
        createdAt: typeof comment.createdAt === 'number' ? comment.createdAt : Date.now(),
      }))
    : fallback.comments;

  return {
    id: fallback.id,
    owner: typeof raw.owner === 'string' && raw.owner.trim() ? raw.owner : fallback.owner,
    text: typeof raw.text === 'string' && raw.text.trim() ? raw.text : fallback.text,
    status: isReviewStatus(raw.status) ? raw.status : fallback.status,
    comments,
  };
}

export function loadReviewItems(): ReviewItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ReviewItem>[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        const byId = new Map(parsed.map((item) => [item.id, item]));
        return SEED_REVIEW_ITEMS.map((seed) => {
          const stored = byId.get(seed.id);
          return stored ? normalizeItem(stored, seed) : seed;
        });
      }
    }
  } catch {
    /* corrupted — fall through to seed */
  }
  saveReviewItems(SEED_REVIEW_ITEMS);
  return SEED_REVIEW_ITEMS.map((item) => ({ ...item, comments: [...item.comments] }));
}

export function saveReviewItems(items: ReviewItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function updateReviewStatus(items: ReviewItem[], id: string, status: ReviewStatus): ReviewItem[] {
  return items.map((item) => (item.id === id ? { ...item, status } : item));
}

export function updateReviewText(items: ReviewItem[], id: string, text: string): ReviewItem[] {
  return items.map((item) => (item.id === id ? { ...item, text: text.trim() } : item));
}

export function addReviewComment(items: ReviewItem[], id: string, text: string): ReviewItem[] {
  const trimmed = text.trim();
  if (!trimmed) return items;
  return items.map((item) => {
    if (item.id !== id) return item;
    return {
      ...item,
      comments: [
        ...item.comments,
        { id: generateId(), text: trimmed, createdAt: Date.now() },
      ],
    };
  });
}

function formatCommentTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString('zh-CN', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function mountReviewBoard(container: HTMLElement): void {
  let items = loadReviewItems();
  let editingId: string | null = null;

  function persist(next: ReviewItem[]): void {
    items = next;
    saveReviewItems(items);
  }

  function render(): void {
    container.innerHTML = items.map(renderItem).join('');
    bindEvents();
  }

  function renderItem(item: ReviewItem): string {
    const isEditing = editingId === item.id;
    const options = STATUS_ORDER.map((status) => {
      const selected = status === item.status ? ' selected' : '';
      return `<option value="${status}"${selected}>${escapeHtml(statusLabel(status))}</option>`;
    }).join('');

    const textPart = isEditing
      ? /* html */ `
        <textarea class="review-text-editing" data-review-edit="${item.id}" rows="3">${escapeHtml(item.text)}</textarea>
      `
      : `<p class="review-text">${escapeHtml(item.text)}</p>`;

    const editActions = isEditing
      ? /* html */ `
        <button class="review-icon-btn" type="button" data-review-save="${item.id}" title="保存">✓</button>
        <button class="review-icon-btn" type="button" data-review-cancel="${item.id}" title="取消">✕</button>
      `
      : `<button class="review-icon-btn" type="button" data-review-edit-btn="${item.id}" title="编辑文本">✎</button>`;

    const commentsHtml = item.comments.length === 0
      ? '<div class="review-comment-empty">还没有评论</div>'
      : item.comments.map((comment) => /* html */ `
        <div class="review-comment">
          <div class="review-comment-meta">${escapeHtml(formatCommentTime(comment.createdAt))}</div>
          <div class="review-comment-text">${escapeHtml(comment.text)}</div>
        </div>
      `).join('');

    return /* html */ `
      <article class="review-item" data-review-id="${item.id}">
        <div class="review-row">
          <span class="review-id">${escapeHtml(item.id)}</span>
          <select
            class="review-status-select ${statusBadgeClass(item.status)}"
            data-review-status="${item.id}"
            data-status="${item.status}"
            aria-label="${escapeAttr(item.id)} 状态"
          >${options}</select>
          <span class="review-owner">${escapeHtml(item.owner)}</span>
          <div class="review-row-actions">${editActions}</div>
        </div>
        ${textPart}
        <div class="review-comments">
          <div class="review-comments-label">评论 · ${item.comments.length}</div>
          ${commentsHtml}
          <div class="review-comment-form">
            <input
              class="review-comment-input"
              type="text"
              placeholder="写下一条评论…"
              data-review-comment-input="${item.id}"
            />
            <button class="review-comment-btn" type="button" data-review-comment-add="${item.id}">评论</button>
          </div>
        </div>
      </article>
    `;
  }

  function commitEdit(id: string): void {
    const textarea = container.querySelector<HTMLTextAreaElement>(`[data-review-edit="${id}"]`);
    if (textarea && textarea.value.trim()) {
      persist(updateReviewText(items, id, textarea.value));
    }
    editingId = null;
    render();
  }

  function submitComment(id: string): void {
    const input = container.querySelector<HTMLInputElement>(`[data-review-comment-input="${id}"]`);
    if (!input || !input.value.trim()) return;
    persist(addReviewComment(items, id, input.value));
    render();
    const next = container.querySelector<HTMLInputElement>(`[data-review-comment-input="${id}"]`);
    if (next) next.focus();
  }

  function bindEvents(): void {
    container.querySelectorAll<HTMLSelectElement>('[data-review-status]').forEach((select) => {
      select.addEventListener('change', () => {
        const id = select.dataset.reviewStatus!;
        const status = select.value;
        if (!isReviewStatus(status)) return;
        persist(updateReviewStatus(items, id, status));
        render();
      });
    });

    container.querySelectorAll<HTMLElement>('[data-review-edit-btn]').forEach((el) => {
      el.addEventListener('click', () => {
        editingId = el.dataset.reviewEditBtn!;
        render();
        const textarea = container.querySelector<HTMLTextAreaElement>(`[data-review-edit="${editingId}"]`);
        if (textarea) {
          textarea.focus();
          textarea.selectionStart = textarea.value.length;
        }
      });
    });

    container.querySelectorAll<HTMLElement>('[data-review-save]').forEach((el) => {
      el.addEventListener('click', () => commitEdit(el.dataset.reviewSave!));
    });

    container.querySelectorAll<HTMLElement>('[data-review-cancel]').forEach((el) => {
      el.addEventListener('click', () => {
        editingId = null;
        render();
      });
    });

    container.querySelectorAll<HTMLTextAreaElement>('[data-review-edit]').forEach((textarea) => {
      textarea.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          editingId = null;
          render();
        } else if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
          commitEdit(textarea.dataset.reviewEdit!);
        }
      });
    });

    container.querySelectorAll<HTMLElement>('[data-review-comment-add]').forEach((el) => {
      el.addEventListener('click', () => submitComment(el.dataset.reviewCommentAdd!));
    });

    container.querySelectorAll<HTMLInputElement>('[data-review-comment-input]').forEach((input) => {
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          submitComment(input.dataset.reviewCommentInput!);
        }
      });
    });
  }

  render();
}
