# dsh-github-hot-trending

DSH 的 GitHub 趋势榜 / 热榜插件。旧的 `dsh-github-trending` 依赖本地 trendradar core + LLM 生成简介，经常 `MODEL_UNAVAILABLE` / `CORE_TIMEOUT`；本插件**直接抓取 https://github.com/trending 页面解析**，不调用任何模型，也不需要本地 core。

## 图形界面（侧栏面板）

装好启用后，DSH 左侧栏会出现 **GitHub 热榜**（紧跟在「GitHub 趋势」下面），点开即可看到榜单面板：

- 切换热榜 / 趋势榜 / 两者、日 / 周 / 月、语言、数量
- **表格展示（五列）**：排名 / 项目（owner + 仓库 + 简介 + 价值场景）/ 星标（总数 + 新增）/ 热度条（相对本榜最大新增画长度，右侧标新增占比）/ 语言（linguist 色点）；表头吸顶、前三名金银铜名次条、面板顶部一行统计卡（条目 / 新增星标与增长占比 / 语言数 / 已提炼价值数）
- **加载动画**：首次拉取时显示顶部进度条 + 旋转指示 + 已耗时秒数 + 带表头的骨架屏；再次刷新时旧表格轻微淡出并在上方显示「刷新中 … 0.8s」，按钮自己转圈；失败显示错误块与「重试」。骨架屏至少停留 450ms，缓存秒回时也不会闪一下
- **返回对话**：面板右上角「‹ 返回对话」调用 `ctx.layout.selectPanel(null)` 回到对话主区（不是去遮蔽 `sidebar` 槽位——那会把整个侧栏导航一起盖掉）；宿主没提供 `layout` 服务时该按钮不渲染，避免出现点了没反应的死按钮
- **中文界面**：文案取自 `ctx.locale.getSnapshot().active` 并用 `useSyncExternalStore` 订阅 `locale.subscribe`，宿主切语言后面板与侧栏标题立即跟着换（旧实现按 `locale.language` 取，永远空串，所以显示英文）
- 「刷新」按钮强制重新抓取

### 设计规范（改样式前先读 `client/styles.ts` 头注释）

- 颜色只走 CSS token（`--fg / --fg-2 / --muted / --faint / --bg / --card / --sunken / --bd / --bd-soft / --accent / --hot / --good`），优先吃宿主 `--dsw-alias-*`，取不到用回退值，深浅主题都能跟；
- 字号阶梯 11 / 12 / 13 / 16 / 20，行高 1.5，数字一律 `tabular-nums`；间距按 4 的倍数（4 / 8 / 12 / 16 / 20）；
- 圆角：控件 8、卡片 14、胶囊 999；阴影只两层淡投影；
- 表格无竖线、表头吸顶、行分隔用 `--bd-soft`、hover 只换底色、数字列右对齐。

面板数据走 host 的 `/api/github-hot-trending/board`（带 `x-dsh-github-hot-trending: 1` 头），不读文件、不依赖 LLM。

## 功能

- **趋势榜**：日 / 周 / 月，支持语言过滤（typescript / python / go / rust …），字段含⭐总数、语言、当日新增 Star、简介。
- **热榜**：把趋势榜按新增 Star 从高到低重排（口径：按当日新增 Star）。
- **价值 / 使用场景提取**（`enrich`）：抓取项目 README，启发式提取「项目价值」与「使用场景」——优先取 `## Why` / `## Features` / `## Use Cases` 等段落，没有则从首段或项目简介推导。完全本地正则，不调用 LLM。
- **10 分钟内存缓存**，避免频繁打 GitHub；`force=true` 强制刷新。
- 对外工具 `github_trending`，HTTP API `/api/github-hot-trending/board`。

## 工具用法

```
github_trending({ mode: 'both', period: 'daily', language: 'typescript', limit: 25 })
// mode: both | trending | hot
// period: daily | weekly | monthly
github_trending({ mode: 'hot', period: 'daily', enrich: true, limit: 10 })
// enrich: true 会为每个项目抓一次 README 提取价值与场景（并发 4，趋势榜/热榜共用缓存）
```

每条趋势条目在 `enrich=true` 时多一个 `insight` 字段：
```json
{ "value": "…", "scenarios": "…", "source": "readme|description", "readmeUrl": "https://raw.githubusercontent.com/..." }
```

## HTTP API

需请求头 `x-dsh-github-hot-trending: 1`：

- `GET /api/github-hot-trending/board?mode=both&period=daily&language=&limit=25&force=1&enrich=1`
- `GET /api/github-hot-trending/health`

`enrich=1` 开启价值/场景提取（默认关闭，减少请求量）。

## 开发

```bash
npm install
npm run check   # typecheck + build + test
```

### 面板离线预览（不装宿主也能看长什么样）

`scripts/preview-panel.mjs` 用假 slots + 假 fetch 跑真实 `client.js`，把「加载中 / 数据到达 / 请求失败」三帧渲染成静态页并截图：

```powershell
# React / react-dom / jsdom 只在预览时用，不进插件依赖
npm --prefix $env:TEMP\panel-preview-deps i react@18 react-dom@18 jsdom
$env:NODE_PATH = "$env:TEMP\panel-preview-deps\node_modules"
node scripts/preview-panel.mjs            # 输出 preview-loading/loaded/error.html 并打印 PASS/FAIL
node scripts/check-bundle.mjs             # 检查打包产物真的带上了表格/骨架屏类名
```

## 安装进 DSH

把本目录构建后的 `lib/`、`cordis.patch.yml`、`package.json`、`icon.svg` 按 DSH 插件安装方式放入插件目录；profile bundle patch 会自动插入 id `dsh-github-hot-trending`。
