# dsh-github-hot-trending

DeepSeek Harness（DSH）桌面端的 **GitHub 热榜 / 趋势榜**插件：在侧栏提供一个可交互的榜单面板，同时向 agent 暴露 `github_trending` 工具与 HTTP API。

数据来自 GitHub 官方趋势页 [github.com/trending](https://github.com/trending)，插件直接抓取页面并结构化解析，**不依赖本地服务、不调用任何模型**，因此具备确定性的响应时延与稳定的可用性。

## 特性

- **趋势榜（Trending）**：日 / 周 / 月三个周期，支持按编程语言过滤（typescript、python、go、rust …），字段含仓库、简介、语言、总星标、周期新增星标。
- **热榜（Hot）**：把同一周期内的趋势条目按**新增星标**降序重排，一眼看到「这段时间谁涨得最快」。
- **价值 / 使用场景提炼（enrich，可选）**：抓取项目 README，以启发式规则提取「项目价值」与「典型使用场景」，优先读取 `Why / Features / Use Cases` 等章节，缺失时回退到首段或项目简介。纯本地文本处理，零模型调用。
- **面板内展示**：五列表格（排名 / 项目 / 星标 / 热度条 / 语言）、顶部统计卡、带表头的骨架屏加载态、失败重试、中英双语。
- **10 分钟内存缓存**：同一 URL 的抓取结果在进程内复用，避免频繁请求 GitHub；`force` 可强制刷新。

## 安装

```bash
# 在插件目录构建出 lib/ 与 client.js
npm install
npm run build

# 装进 DSH profile（<profile> 换成你的 profile 名，如 desktop）
dsh plugin --profile <profile> add file:<本仓库绝对路径>
```

安装后**完全退出 DSH 再重新打开**，左侧栏会新增「GitHub 热榜」入口（位于「GitHub 趋势」下方）。

插件通过 `cordis.patch.yml` 的 bundle patch 挂载，插件 id 为 `dsh-github-hot-trending`；`package.json` 中的 `engines.dsh` 声明了兼容的宿主版本范围。

## 使用

### 1. 侧栏面板

点开「GitHub 热榜」进入面板：

| 交互 | 说明 |
| --- | --- |
| 榜单切换 | 热榜 / 趋势榜 / 两者 |
| 周期 | 日 / 周 / 月 |
| 语言 | 全部语言或指定语言 |
| 数量 | 每榜条目数（1–100） |
| 刷新 | 忽略缓存重新抓取 |

加载态：首次拉取显示顶部进度条、旋转指示、已耗时秒数与骨架屏；刷新时旧表格淡出并在上方提示「刷新中 …」，按钮自转。骨架屏至少停留 450ms，缓存命中时也不会闪烁。

面板右上角「‹ 返回对话」调用 `ctx.layout.selectPanel(null)` 回到对话主区；宿主未提供 `layout` 服务时该按钮不渲染。

### 2. Agent 工具

agent 可直接调用 `github_trending` 工具：

```ts
github_trending({ mode: 'both', period: 'daily', language: 'typescript', limit: 25 })
```

| 参数 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `mode` | `both \| trending \| hot` | `both` | 返回哪个榜 |
| `period` | `daily \| weekly \| monthly` | `daily` | 统计周期 |
| `language` | `string` | 空 | 语言过滤，空为全部语言 |
| `limit` | `number` | `25` | 每榜条数，1–100 |
| `force` | `boolean` | `false` | 忽略 10 分钟缓存重新抓取 |
| `enrich` | `boolean` | `false` | 抓取 README 并提炼价值与使用场景（每个项目多一次请求，并发 4） |

返回 `{ ok, fetchedAt, language, mode, trending, hot, warnings, markdown }`，其中 `markdown` 为已渲染好的榜单文本，可直接进入对话。开启 `enrich` 后每个条目附带：

```json
{
  "value": "…",
  "scenarios": "…",
  "source": "readme | description",
  "readmeUrl": "https://raw.githubusercontent.com/…"
}
```

### 3. HTTP API

路由前缀 `/api/github-hot-trending`，所有请求需携带头 `x-dsh-github-hot-trending: 1`（同时用于挡跨源请求），响应 `no-store`：

```http
GET /api/github-hot-trending/board?mode=both&period=daily&language=&limit=25&force=1&enrich=1
GET /api/github-hot-trending/health
```

| 参数 | 说明 |
| --- | --- |
| `mode` | `both \| trending \| hot`，默认 `both` |
| `period` | `daily \| weekly \| monthly`，默认 `daily` |
| `language` | 语言过滤，留空为全部 |
| `limit` | 每榜条数 1–100，默认 25 |
| `force` | `1` 忽略缓存 |
| `enrich` | `1` 开启价值 / 场景提炼（默认关闭，减少外部请求） |

## 数据模型

每条榜单条目（`TrendItem`）：

```ts
interface TrendItem {
  rank: number;            // 榜内名次
  owner: string;           // 组织 / 作者
  repo: string;            // 仓库名
  fullName: string;        // owner/repo
  url: string;             // https://github.com/<fullName>
  description: string;
  language: string;        // linguist 语言，可能为空
  stars: number;           // 总星标
  starsText: string;       // 页面原文（含千分位）
  delta: number;           // 本周期新增星标
  deltaLabel: string;      // 如 "1,556 stars today"
  deltaUnit: 'today' | 'week' | 'month' | 'unknown';
  builtBy: string[];       // 主要贡献者头像 alt
  insight?: Insight;       // enrich=true 时存在
}
```

## 设计规范

改样式前请先读 [client/styles.ts](client/styles.ts) 文件头注释：

- **颜色仅使用 token**：`--fg / --fg-2 / --muted / --faint / --bg / --card / --sunken / --bd / --bd-soft / --accent / --hot / --good`，优先继承宿主 `--dsw-alias-*`，取不到时使用回退值，深浅色主题自动跟随；
- **字号阶梯** 11 / 12 / 13 / 16 / 20，行高 1.5，数字一律 `tabular-nums` 对齐；
- **间距** 4 的倍数（4 / 8 / 12 / 16 / 20）；
- **圆角**：控件 8、卡片 14、胶囊 999；阴影仅两级淡投影；
- **表格**：无竖线、表头吸顶、行分隔用 `--bd-soft`、hover 仅换底色、数字列右对齐。

## 国际化

面板文案取自 `ctx.locale.getSnapshot().active`，并通过 `useSyncExternalStore` 订阅 `locale.subscribe`：宿主切换语言后面板与侧栏标题即时更新。新增文案需同时补充 [client/i18n.ts](client/i18n.ts) 的 zh / en 两份，键集合必须一致。

## 项目结构

```
src/
  index.ts           插件入口：路由注册 + 工具注册（webServer 为硬依赖）
  tools.ts           工具 github_trending 的定义与渲染
  types.ts           领域类型
  core/trend.ts      抓取 GitHub Trending、解析 HTML、缓存、热榜重排
  core/enrich.ts     README 抓取与价值 / 场景启发式提炼
  core/render.ts     Markdown 渲染
  host/routes.ts     HTTP 路由 /api/github-hot-trending/*
client/
  index.ts           侧栏面板组件（含 BoardView 与语言订阅）
  styles.ts          设计 token 与全部面板样式
  i18n.ts            中英文案
  api.ts             前端请求封装
scripts/
  build-client.mjs   esbuild 打包 client/** 为根目录 client.js
  check-bundle.mjs   校验构建产物包含关键类名
  preview-panel.mjs  离线渲染面板三帧（加载中 / 数据 / 失败）
test/                node:test 单测（core / routes / apply / client 面板）
tools/live-check.mjs 对真实 GitHub 的冒烟脚本
```

## 开发

```bash
npm install
npm run check        # typecheck + build + test（发布前必跑）
npm run typecheck    # 仅类型检查
npm test             # 仅单测
npm run build        # tsup 构建 lib/，esbuild 打包 client.js
```

### 面板离线预览

不装宿主也能查看面板样子：`scripts/preview-panel.mjs` 用假 slots 与假 fetch 渲染真实 `client.js`，输出「加载中 / 数据到达 / 请求失败」三帧静态页并做断言。

```powershell
# React / react-dom / jsdom 仅用于预览，不进插件依赖
npm --prefix $env:TEMP\panel-preview-deps i react@18 react-dom@18 jsdom
$env:NODE_PATH = "$env:TEMP\panel-preview-deps\node_modules"
node scripts/preview-panel.mjs     # 输出 preview-*.html 并打印 PASS/FAIL
node scripts/check-bundle.mjs      # 校验打包产物带上了表格 / 骨架屏类名
```

## 兼容性

| 项 | 要求 |
| --- | --- |
| Node.js | ≥ 22 |
| DSH | ≥ 0.2.1 < 0.4.0 |
| 宿主服务 | `webServer`（硬依赖）、`tools`、`slots`、`locale` 必用；`layout` 缺失时隐藏「返回对话」按钮） |

## 许可证

MIT
