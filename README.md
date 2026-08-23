# Kimi Café Vancouver

> 北美首个 Kimi Café — 2026-09-26 温哥华

活动提案追踪 & 待办清单 web app。neo-brutalism 风格，中文界面。

## 功能

| 标签页 | 说明 |
|--------|------|
| **提案 · 审阅状态板** | 完整提案内容（为什么温哥华、活动形态、策展漏斗、Moonshot Ask、预算、Token Bar、风险红线、时间线）+ 可工作的 R1–R6 审阅状态板：改状态、改文本、评论串，全部写入 localStorage |
| **待办清单** | 通用列表组件：添加 / 完成切换 / 编辑 / 删除 / 拖动或上下键重排；localStorage 持久化，刷新后保留数据 |

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:5173` 即可。

## 构建

```bash
npm run build
```

产出在 `dist/` 目录，全静态文件。

## 部署到 Cloudflare Pages

### 方式一：连接 Git 仓库（推荐）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → Pages → 创建项目
2. 连接 GitHub 仓库
3. 设置：
   - **构建命令**: `npm run build`
   - **输出目录**: `dist`
   - **Node 版本**: `>=18`
4. 保存并部署

每次 push 到 main 自动触发部署。

### 方式二：Wrangler CLI 直接上传

```bash
npm install -g wrangler
wrangler login
npm run build
wrangler pages deploy dist --project-name=kimi-cafe-vancouver
```

### 后续迁移到 Cloudflare KV/D1

待办清单当前使用 `localStorage`。迁移路径：

1. 新建 D1 数据库：`wrangler d1 create kimi-cafe-todos`
2. 添加 Functions API：`functions/api/todos.ts`
3. 将 `src/todos.ts` 中的 `localStorage` 调用替换为 fetch API
4. 绑定 D1 到 Pages 项目

代码架构已为此做好准备——待办走通用 `list-component.ts`（`storageKey` + seed），审阅板走 `review-board.ts` 的 `loadReviewItems()` / `saveReviewItems()`。

## 技术栈

- Vite + TypeScript（vanilla，无框架依赖）
- neo-brutalism 设计（Space Grotesk 字体 · 硬边框 · 偏移阴影 · 高对比配色）
- 零运行时依赖
- `src/list-component.ts`：可复用清单（class / theme token / labels / features 可配）

## 红线

- **不写 "100tps"** — 统一口径 "Unlimited tokens, zero queue"
- **不写 "Kimi in Cursor"** — 演示只押 Claude Code 路线
