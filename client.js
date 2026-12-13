/* AUTO-GENERATED from client/ by scripts/build-client.mjs — do not edit. */
/* eslint-disable */
window.__ModuleLoader__.load({
  id: "dsh-github-hot-trending",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// client/index.ts
var index_exports = {};
__export(index_exports, {
  Main: () => Main,
  PANEL_ID: () => PANEL_ID,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// client/i18n.ts
var ZH = {
  title: "GitHub 热榜 / 趋势榜",
  subtitle: "按新增 Star 排名 · 支持项目价值与使用场景",
  mode: "榜单",
  period: "周期",
  language: "语言",
  limit: "数量",
  enrich: "价值/场景",
  refresh: "刷新",
  loading: "抓取中…",
  empty: "暂无数据",
  hot: "热榜",
  trending: "趋势榜",
  both: "两者",
  daily: "日榜",
  weekly: "周榜",
  monthly: "月榜",
  stars: "星标",
  today: "今日新增",
  "this-week": "本周新增",
  "this-month": "本月新增",
  value: "价值",
  scenarios: "场景",
  source: "来源",
  readme: "README",
  fetchFail: "抓取失败",
  force: "强制刷新",
  all: "全部",
  count: "条",
  loadingHint: "正在抓取 GitHub Trending",
  refreshing: "刷新中，稍后自动更新",
  emptyTitle: "这个条件下没有榜单条目",
  emptyHint: "试试换语言或周期，或把数量调大",
  cacheHint: "同一条件 10 分钟内走缓存",
  updated: "更新于",
  rank: "排名",
  project: "项目",
  starsCol: "星标",
  deltaCol: "新增",
  langCol: "语言",
  retry: "重试",
  warnings: "提示",
  // 新版表格用的标签
  repo: "项目仓库",
  info: "价值与场景",
  heat: "热度",
  newStars: "新增 Stars",
  totalStars: "总星标",
  top3: "Top 3",
  statItems: "条目",
  statDelta: "新增星标",
  statLangs: "语言",
  statEnriched: "已提炼价值",
  periodDaily: "近 24 小时",
  periodWeekly: "近 7 天",
  periodMonthly: "近 30 天",
  growthShare: "新增占比",
  back: "返回对话",
  readmeShort: "README"
};
var EN = {
  title: "GitHub Hot / Trending",
  subtitle: "Ranked by new stars, with value & use cases",
  mode: "Board",
  period: "Period",
  language: "Language",
  limit: "Limit",
  enrich: "Value/Scenes",
  refresh: "Refresh",
  loading: "Loading…",
  empty: "No data",
  hot: "Hot",
  trending: "Trending",
  both: "Both",
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
  stars: "Stars",
  today: "Today",
  "this-week": "This week",
  "this-month": "This month",
  value: "Value",
  scenarios: "Scenarios",
  source: "Source",
  readme: "README",
  fetchFail: "Fetch failed",
  force: "Force refresh",
  all: "All",
  count: "items",
  loadingHint: "Fetching GitHub Trending",
  refreshing: "Refreshing, the view updates when done",
  emptyTitle: "No entries for this filter",
  emptyHint: "Try another language or period, or raise the limit",
  cacheHint: "Same filter is cached for 10 minutes",
  updated: "Updated",
  rank: "Rank",
  project: "Repository",
  starsCol: "Stars",
  deltaCol: "New",
  langCol: "Language",
  retry: "Retry",
  warnings: "Notes",
  repo: "Repository",
  info: "Value & use case",
  heat: "Heat",
  newStars: "New stars",
  totalStars: "Total stars",
  top3: "Top 3",
  statItems: "Items",
  statDelta: "New stars",
  statLangs: "Languages",
  statEnriched: "With value",
  periodDaily: "Last 24h",
  periodWeekly: "Last 7 days",
  periodMonthly: "Last 30 days",
  growthShare: "New-star share",
  back: "Back to chat",
  readmeShort: "README"
};
function buildTranslate(locale) {
  const raw = localeLanguage(locale);
  const dict = String(raw).toLowerCase().startsWith("zh") ? ZH : EN;
  return (key) => dict[key] ?? ZH[key] ?? key;
}
function localeLanguage(locale) {
  if (locale == null) return "";
  if (typeof locale === "string") return locale;
  try {
    const snap = typeof locale.getSnapshot === "function" ? locale.getSnapshot() : typeof locale.getLocale === "function" ? locale.getLocale() : null;
    if (snap) return String(snap.active ?? snap.language ?? "");
  } catch {
  }
  return String(locale.active ?? locale.language ?? locale.locale ?? "");
}

// client/styles.ts
var STYLE_ID = "dsh-github-hot-trending-client-style";
var CSS = `
.dshght-root{
  --fg:var(--dsw-alias-label-primary,#0f172a);
  --fg-2:var(--dsw-alias-label-primary,#1e293b);
  --muted:var(--dsw-alias-label-secondary,#64748b);
  --faint:var(--dsw-alias-label-tertiary,#94a3b8);
  --bg:var(--dsw-alias-bg-base,#fff);
  --card:var(--dsw-alias-bg-layer-1,#fff);
  --sunken:var(--dsw-alias-bg-layer-2,#f8fafc);
  --bd:var(--dsw-alias-border-l2,#e2e8f0);
  --bd-soft:#f0f3f8;
  --row-hover:#f8fafd;
  --accent:var(--dsw-alias-state-business-primary,#3b6ff5);
  --accent-soft:rgba(59,111,245,.09);
  --hot:#e8493b;
  --good:#0f9d58;
  color:var(--fg);
  font-size:13px;
  line-height:1.5;
  display:flex;
  flex-direction:column;
  gap:16px;
  height:100%;
  min-height:0;
  font-variant-numeric:tabular-nums;
}
.dshght-root *{box-sizing:border-box;}
.dshght-root ::-webkit-scrollbar{width:9px;height:9px;}
.dshght-root ::-webkit-scrollbar-thumb{background:#d5dbe4;border-radius:9px;border:2px solid transparent;background-clip:content-box;}
.dshght-root ::-webkit-scrollbar-thumb:hover{background:#bfc8d5;background-clip:content-box;}
.dshght-root ::-webkit-scrollbar-track{background:transparent;}

/* ---------- header ---------- */
.dshght-page{display:flex;flex-direction:column;gap:16px;min-height:0;flex:1;}
.dshght-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;}
.dshght-head-main{display:flex;flex-direction:column;gap:4px;min-width:0;}
.dshght-title{font-size:16px;font-weight:650;letter-spacing:-.01em;color:var(--fg);}
.dshght-sub{font-size:12px;color:var(--muted);}
.dshght-stamp{font-size:11px;color:var(--faint);white-space:nowrap;}
.dshght-head-aside{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:flex-end;}
/* 返回对话：从侧栏面板回到对话主区（等价 ctx.layout.selectPanel(null)）。
   与标题同一视觉层级，但克制成次级按钮（不抢标题的注意力）。
   注意：不能用替换 sidebar 槽位的方式做「回到对话」—— 那会遮蔽整个左侧导航栏；
   所以「返回」由页面自己在 header 里提供。CSS 注释里禁止出现反引号，esbuild 会解析失败。 */
.dshght-back{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px 0 8px;border-radius:8px;border:1px solid var(--bd);background:var(--card);color:var(--fg-2);font:inherit;font-size:12px;cursor:pointer;flex:none;}
.dshght-back:hover{background:var(--row-hover);color:var(--fg);}
.dshght-back:focus-visible{outline:2px solid var(--accent);outline-offset:2px;}
.dshght-back svg{flex:none;}

/* ---------- controls ---------- */
.dshght-controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px;border:1px solid var(--bd);border-radius:14px;background:var(--card);}
.dshght-field{display:flex;align-items:center;gap:6px;}
.dshght-field-label{font-size:12px;color:var(--muted);white-space:nowrap;}
.dshght-select,.dshght-input{font:inherit;color:var(--fg);background:var(--bg);border:1px solid var(--bd);border-radius:8px;padding:0 8px;height:32px;transition:border-color .15s,box-shadow .15s;}
.dshght-input::placeholder{color:var(--faint);}
.dshght-select{cursor:pointer;padding-right:4px;}
.dshght-select:focus,.dshght-input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft);}
.dshght-btn{font:inherit;color:var(--fg);background:var(--bg);border:1px solid var(--bd);border-radius:8px;padding:0 12px;height:32px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:background .15s,border-color .15s;white-space:nowrap;}
.dshght-btn:hover:not(:disabled){background:var(--sunken);border-color:#cbd5e1;}
.dshght-btn:disabled{opacity:.6;cursor:not-allowed;}
.dshght-btn-primary{background:var(--accent);border-color:var(--accent);color:#fff;}
.dshght-btn-primary:hover:not(:disabled){background:#2f5fe0;border-color:#2f5fe0;}
.dshght-btn-sm{padding:0 10px;height:28px;font-size:12px;}
.dshght-tiles{display:inline-flex;background:var(--sunken);border-radius:10px;padding:3px;gap:2px;}
.dshght-tile{font:inherit;color:var(--muted);background:transparent;border:0;border-radius:8px;padding:0 12px;height:26px;cursor:pointer;font-size:12px;transition:background .15s,color .15s,box-shadow .15s;}
.dshght-tile:hover{color:var(--fg);}
.dshght-tile-on{background:var(--bg);color:var(--fg);font-weight:600;box-shadow:0 1px 2px rgba(15,23,42,.10);}
.dshght-spacer{flex:1;}

/* ---------- loading ---------- */
.dshght-progress{position:relative;height:2px;border-radius:2px;background:var(--bd-soft);overflow:hidden;}
.dshght-progress::after{content:'';position:absolute;inset:0;width:30%;border-radius:2px;background:var(--accent);animation:dshght-slide 1.1s cubic-bezier(.4,0,.2,1) infinite;}
@keyframes dshght-slide{0%{transform:translateX(-110%);}100%{transform:translateX(360%);}}
.dshght-status{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--muted);}
.dshght-spin{width:12px;height:12px;border-radius:50%;border:2px solid var(--bd);border-top-color:var(--accent);animation:dshght-spin .7s linear infinite;flex:none;}
@keyframes dshght-spin{to{transform:rotate(360deg);}}
.dshght-err{display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid #fbd5d0;background:#fff5f4;color:#b3261e;border-radius:10px;font-size:12px;}
.dshght-skel{border:1px solid var(--bd);border-radius:14px;overflow:hidden;background:var(--card);}
.dshght-skel-head{display:flex;gap:24px;padding:10px 16px;background:var(--sunken);border-bottom:1px solid var(--bd);}
.dshght-skel-row{display:flex;align-items:center;gap:16px;padding:14px 16px;border-bottom:1px solid var(--bd-soft);}
.dshght-skel-row:last-child{border-bottom:0;}
.dshght-bone{display:block;height:10px;border-radius:6px;background:linear-gradient(90deg,#eef1f6 25%,#f7f9fc 37%,#eef1f6 63%);background-size:400% 100%;animation:dshght-shimmer 1.3s ease infinite;}
@keyframes dshght-shimmer{0%{background-position:100% 50%;}100%{background-position:0 50%;}}

/* ---------- stats ---------- */
.dshght-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;}
.dshght-stat{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid var(--bd);border-radius:12px;background:var(--card);}
.dshght-stat-label{font-size:11px;color:var(--muted);}
.dshght-stat-value{font-size:20px;font-weight:650;letter-spacing:-.02em;color:var(--fg);}
.dshght-stat-hot{color:var(--hot);}
.dshght-stat-sub{font-size:11px;color:var(--faint);}

/* ---------- board ---------- */
.dshght-tablewrap{display:flex;flex-direction:column;gap:16px;min-height:0;flex:1;overflow-y:auto;padding-right:2px;transition:opacity .18s;}
.dshght-tablewrap.dshght-fading{opacity:.5;}
.dshght-sect{display:flex;flex-direction:column;gap:8px;}
.dshght-sect-head{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--muted);}
.dshght-badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:999px;background:var(--sunken);color:var(--muted);}
.dshght-badge-hot{background:#fdeceb;color:#c0392b;}
.dshght-sect-note{font-size:11px;color:var(--faint);}

/* 表格：卡片容器由面板自己画，table 只负责排版（便于 sticky 表头） */
.dshght-table{border:1px solid var(--bd);border-radius:14px;background:var(--card);overflow:hidden;box-shadow:0 1px 2px rgba(15,23,42,.04),0 8px 24px -20px rgba(15,23,42,.35);}
.dshght-tbl{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;font-size:13px;}
.dshght-tbl col.dshght-col-rank{width:64px;}
.dshght-tbl col.dshght-col-stars{width:140px;}
.dshght-tbl col.dshght-col-heat{width:200px;}
.dshght-tbl col.dshght-col-lang{width:150px;}
.dshght-tbl thead th{position:sticky;top:0;z-index:2;background:var(--sunken);color:var(--muted);font-size:11px;font-weight:600;text-align:left;padding:10px 16px;border-bottom:1px solid var(--bd);white-space:nowrap;}
.dshght-tbl thead th.dshght-num{text-align:right;}
.dshght-tbl tbody td{padding:14px 16px;border-bottom:1px solid var(--bd-soft);vertical-align:top;}
.dshght-tbl tbody tr:last-child td{border-bottom:0;}
.dshght-tbl tbody tr{transition:background .12s;}
.dshght-tbl tbody tr:hover{background:var(--row-hover);}

/* 排名：普通名次灰、前三名实心药丸 */
.dshght-c-rank{white-space:nowrap;}
.dshght-rank{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;padding:0 8px;border-radius:8px;font-size:12px;font-weight:600;color:var(--muted);background:var(--sunken);}
.dshght-rank-top1{background:#feefc7;color:#9a6200;}
.dshght-rank-top2{background:#e8edf3;color:#475569;}
.dshght-rank-top3{background:#fbe6d8;color:#9a5b32;}
.dshght-c-repo{min-width:0;}
.dshght-repo{font-weight:600;font-size:13px;color:var(--fg);text-decoration:none;word-break:break-all;}
.dshght-repo:hover{color:var(--accent);text-decoration:underline;}
.dshght-owner{color:var(--faint);font-weight:400;}
.dshght-desc{color:var(--muted);font-size:12px;margin:4px 0 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
.dshght-insight{margin-top:8px;display:flex;flex-direction:column;gap:4px;font-size:12px;line-height:1.55;padding:8px 10px;border-radius:10px;background:var(--sunken);}
.dshght-insight > div{display:flex;gap:8px;}
.dshght-insight b{flex:none;width:32px;color:var(--faint);font-weight:500;}
.dshght-insight span{color:var(--fg-2);min-width:0;}
.dshght-insight a{color:var(--accent);text-decoration:none;}
.dshght-insight a:hover{text-decoration:underline;}

/* 数字列：总星标（静）+ 新增（动） */
.dshght-c-stars{text-align:right;}
.dshght-stars{font-size:13px;font-weight:600;color:var(--fg);}
.dshght-stars b{font-weight:400;color:var(--faint);margin-left:2px;}
.dshght-delta{margin-top:2px;font-size:12px;font-weight:600;color:var(--hot);}

/* 热度条：相对本榜最大值画长度，右侧标注新增占比 */
.dshght-heat{display:flex;flex-direction:column;gap:6px;}
.dshght-heat-bar{position:relative;height:6px;border-radius:999px;background:var(--bd-soft);overflow:hidden;}
.dshght-heat-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:linear-gradient(90deg,#f6a08a,var(--hot));}
.dshght-heat-meta{display:flex;justify-content:space-between;font-size:11px;color:var(--faint);}
.dshght-heat-meta b{color:var(--muted);font-weight:600;}

/* 语言：色点 + 名称 */
.dshght-lang{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);}
.dshght-lang-dot{width:9px;height:9px;border-radius:50%;flex:none;background:var(--faint);}

.dshght-msg{padding:40px 16px;color:var(--muted);text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;border:1px dashed var(--bd);border-radius:14px;}
.dshght-msg-title{font-weight:600;color:var(--fg);font-size:13px;}
.dshght-warn{margin:0;padding:8px 12px;border-radius:10px;background:var(--sunken);color:var(--muted);font-size:11px;list-style:none;display:flex;flex-direction:column;gap:2px;}
.dshght-warn li:first-child{font-weight:600;color:var(--fg-2);}
.dshght-fadein{animation:dshght-fadein .2s ease-out;}
@keyframes dshght-fadein{from{opacity:0;transform:translateY(3px);}to{opacity:1;transform:none;}}
`;
function injectStyles() {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }
  return () => {
    style?.remove();
  };
}

// client/api.ts
var API = "/api/github-hot-trending";
var HEADER = "x-dsh-github-hot-trending";
async function getBoard(params, signal) {
  const q = new URLSearchParams({ mode: params.mode, period: params.period, language: params.language, limit: String(params.limit), enrich: params.enrich ? "1" : "0", ...params.force ? { force: "1" } : {} });
  const resp = await fetch(API + "/board?" + q.toString(), { headers: { [HEADER]: "1" }, cache: "no-store", ...signal ? { signal } : {} });
  const json = await resp.json().catch(() => ({}));
  if (!resp.ok || json.ok === false) throw new Error(json.message || "HTTP " + resp.status);
  return json;
}

// client/ui.ts
var import_react = __toESM(require("react"), 1);
var h = import_react.default.createElement;
function Btn(props) {
  const cls = ["dshght-btn" + (props.variant === "primary" ? " dshght-btn-primary" : "") + (props.small === true ? " dshght-btn-sm" : "")].join(" ");
  return h("button", { type: "button", className: cls, onClick: props.onClick, disabled: props.disabled === true, title: props.title }, props.children);
}
function Select(props) {
  return h(
    "select",
    { className: "dshght-select", value: props.value, onChange: (e) => props.onChange?.(e.target.value) },
    props.options.map((o) => h("option", { key: o.value, value: o.value }, o.label))
  );
}

// client/panel-icon.ts
function SidebarPanelIcon(props) {
  const size = typeof props.size === "number" ? props.size : 16;
  return h(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: props.active ? "#f59e0b" : "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
    h("path", { d: "M4 18 L10 11 L14 15 L20 7" }),
    h("path", { d: "M15 7 h5 v5" })
  );
}

// client/langs.ts
var COLORS = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#dea584",
  Java: "#b07219",
  "C++": "#f34b7d",
  "C#": "#178600",
  C: "#555555",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Shell: "#89e051",
  "Jupyter Notebook": "#DA5B0B",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Zig: "#ec915c",
  Lua: "#000080",
  "Objective-C": "#438eff",
  Scala: "#c22d40",
  Haskell: "#5e5086",
  Elixir: "#6e4a7e",
  Clojure: "#db5855",
  Perl: "#0298c3",
  R: "#198CE7",
  Julia: "#a270ba",
  Nim: "#ffc200",
  OCaml: "#3be133",
  MATLAB: "#e16737",
  MDX: "#fcb32c",
  SCSS: "#c6538c",
  Astro: "#ff5a03",
  "F#": "#b845fc",
  Erlang: "#B83998",
  Solidity: "#AA6746",
  PowerShell: "#012456",
  Dockerfile: "#384d54",
  Makefile: "#427819",
  "Vim Script": "#199f4b"
};
function languageColor(name) {
  if (!name) return "#9ca3af";
  const hit = COLORS[name];
  if (hit) return hit;
  let h2 = 0;
  for (let i = 0; i < name.length; i += 1) h2 = (h2 * 31 + name.charCodeAt(i)) % 360;
  return "hsl(" + h2 + ", 52%, 46%)";
}

// client/index.ts
var PANEL_ID = "dsh-github-hot-trending";
var inject = ["slots", "locale", "layout"];
function fmt(n) {
  return Number.isFinite(n) ? n.toLocaleString("en-US") : "0";
}
var MIN_SPIN_MS = 450;
function BackIcon() {
  return h(
    "svg",
    { width: 14, height: 14, viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" },
    h("path", { d: "M9.5 3.5 5 8l4.5 4.5", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" })
  );
}
function unitKey(it) {
  return it.deltaUnit === "week" ? "this-week" : it.deltaUnit === "month" ? "this-month" : "today";
}
function totalStars(it) {
  const n = Number(String(it.starsText || "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(n) || n <= 0) return it.delta || 0;
  return /k/i.test(String(it.starsText)) ? Math.round(n * 1e3) : Math.round(n);
}
function StatCard(props) {
  return h(
    "div",
    { className: "dshght-stat" },
    h("span", { className: "dshght-stat-label" }, props.label),
    h("span", { className: "dshght-stat-value" + (props.tone ? " dshght-stat-" + props.tone : "") }, props.value),
    props.sub ? h("span", { className: "dshght-stat-sub" }, props.sub) : null
  );
}
function statsRow(lists, t) {
  const items = lists.flatMap((l) => l.items ?? []);
  const totalDelta = items.reduce((s, it) => s + (it.delta || 0), 0);
  const totalAll = items.reduce((s, it) => s + totalStars(it), 0);
  const share = totalAll > 0 ? "+" + (totalDelta / totalAll * 100).toFixed(2) + "%" : "";
  const langs = /* @__PURE__ */ new Set();
  for (const it of items) {
    if (it.language) langs.add(it.language);
  }
  const withInsight = items.filter((it) => it.insight?.value || it.insight?.scenarios).length;
  return h(
    "div",
    { className: "dshght-stats" },
    h(StatCard, { key: "c", label: t("statItems"), value: fmt(items.length) }),
    h(StatCard, { key: "d", label: t("statDelta"), value: "+" + fmt(totalDelta), tone: "hot", sub: share ? t("growthShare") + " " + share : void 0 }),
    h(StatCard, { key: "l", label: t("statLangs"), value: String(langs.size) }),
    h(StatCard, { key: "e", label: t("statEnriched"), value: withInsight + " / " + items.length })
  );
}
function skeletonRow(i) {
  return h(
    "div",
    { className: "dshght-skel-row", key: "sk" + i },
    h("span", { className: "dshght-bone", style: { width: "22px", height: "22px", borderRadius: "8px", flex: "none" } }),
    h(
      "span",
      { style: { display: "flex", flexDirection: "column", gap: "6px", flex: 1, minWidth: 0 } },
      h("span", { className: "dshght-bone", style: { width: 120 + i * 37 % 110 + "px" } }),
      h("span", { className: "dshght-bone", style: { width: 42 + i * 23 % 40 + "%" } })
    ),
    h("span", { className: "dshght-bone", style: { width: "48px", flex: "none" } }),
    h("span", { className: "dshght-bone", style: { width: "84px", height: "6px", flex: "none" } }),
    h("span", { className: "dshght-bone", style: { width: "56px", flex: "none" } })
  );
}
function skeleton(t, elapsed) {
  const rows = [];
  for (let i = 0; i < 7; i += 1) rows.push(skeletonRow(i));
  return h(
    "div",
    { className: "dshght-skel dshght-fadein", key: "skeleton", "aria-busy": "true" },
    h(
      "div",
      { className: "dshght-skel-head" },
      h("span", { className: "dshght-bone", style: { width: "28px" } }),
      h("span", { className: "dshght-bone", style: { width: "60px" } }),
      h("span", { className: "dshght-spacer" }),
      h("span", { className: "dshght-bone", style: { width: "40px" } }),
      h("span", { className: "dshght-bone", style: { width: "52px" } }),
      h("span", { className: "dshght-bone", style: { width: "40px" } })
    ),
    ...rows,
    h(
      "div",
      { className: "dshght-status", style: { padding: "12px 16px" } },
      h("span", { className: "dshght-spin" }),
      t("loadingHint") + " … " + elapsed.toFixed(1) + "s"
    )
  );
}
function rowView(it, maxDelta, sumDelta, t) {
  const ins = it.insight;
  const slash = it.fullName.indexOf("/");
  const owner = slash > 0 ? it.fullName.slice(0, slash + 1) : "";
  const repo = slash > 0 ? it.fullName.slice(slash + 1) : it.fullName;
  const rankCls = "dshght-rank" + (it.rank <= 3 ? " dshght-rank-top" + it.rank : "");
  const pct = maxDelta > 0 ? Math.max(3, Math.round((it.delta || 0) / maxDelta * 100)) : 0;
  const share = sumDelta > 0 ? (it.delta || 0) / sumDelta * 100 : 0;
  const total = totalStars(it);
  return h(
    "tr",
    { key: it.fullName },
    h("td", { className: "dshght-c-rank" }, h("span", { className: rankCls }, String(it.rank))),
    h(
      "td",
      { className: "dshght-c-repo" },
      h(
        "a",
        { className: "dshght-repo", href: it.url, target: "_blank", rel: "noopener noreferrer", title: t("repo") + "：" + it.fullName },
        owner ? h("span", { className: "dshght-owner" }, owner) : null,
        h("span", null, repo)
      ),
      it.description ? h("p", { className: "dshght-desc", title: it.description }, it.description) : null,
      ins && (ins.value || ins.scenarios) ? h(
        "div",
        { className: "dshght-insight" },
        ins.value ? h("div", null, h("b", null, t("value")), h("span", null, ins.value)) : null,
        ins.scenarios ? h("div", null, h("b", null, t("scenarios")), h("span", null, ins.scenarios)) : null,
        ins.readmeUrl ? h("div", null, h("b", null, t("source")), h("a", { href: ins.readmeUrl, target: "_blank", rel: "noopener noreferrer" }, t("readme"))) : null
      ) : null
    ),
    h(
      "td",
      { className: "dshght-c-stars" },
      h("div", { className: "dshght-stars", title: t("totalStars") + "：" + fmt(total) }, fmt(total), h("b", null, "★")),
      h("div", { className: "dshght-delta", title: t("newStars") }, "+" + fmt(it.delta || 0)),
      h("div", { className: "dshght-heat-meta", style: { justifyContent: "flex-end" } }, t(unitKey(it)))
    ),
    h(
      "td",
      { className: "dshght-c-heat" },
      h(
        "div",
        { className: "dshght-heat" },
        h(
          "div",
          { className: "dshght-heat-bar", role: "img", "aria-label": "+" + fmt(it.delta || 0) },
          h("i", { style: { width: pct + "%" } })
        ),
        h(
          "div",
          { className: "dshght-heat-meta" },
          h("span", null, t("heat")),
          h("b", null, share.toFixed(1) + "%")
        )
      )
    ),
    h(
      "td",
      { className: "dshght-c-lang" },
      it.language ? h("span", { className: "dshght-lang" }, h("i", { className: "dshght-lang-dot", style: { background: languageColor(it.language) } }), it.language) : h("span", { className: "dshght-lang" }, h("i", { className: "dshght-lang-dot", style: { background: "#cbd5e1" } }), "—")
    )
  );
}
function table(list, kind, withDivider, t) {
  const items = list.items ?? [];
  const sumDelta = items.reduce((s, it) => s + (it.delta || 0), 0);
  const maxDelta = items.reduce((m, it) => Math.max(m, it.delta || 0), 0);
  const sub = list.count ?? items.length;
  return h(
    "section",
    { className: "dshght-sect", key: kind + "-" + withDivider },
    h(
      "div",
      { className: "dshght-sect-head" },
      h("span", { className: "dshght-badge" + (kind === "hot" ? " dshght-badge-hot" : "") }, kind === "hot" ? t("hot") : t("trending")),
      h("span", null, fmt(sub) + " " + t("count")),
      h(
        "span",
        { className: "dshght-sect-note" },
        items[0] ? items[0].deltaUnit === "week" ? t("periodWeekly") : items[0].deltaUnit === "month" ? t("periodMonthly") : t("periodDaily") : ""
      )
    ),
    h(
      "div",
      { className: "dshght-table" },
      h(
        "table",
        { className: "dshght-tbl" },
        h(
          "colgroup",
          null,
          h("col", { className: "dshght-col-rank" }),
          h("col", null),
          h("col", { className: "dshght-col-stars" }),
          h("col", { className: "dshght-col-heat" }),
          h("col", { className: "dshght-col-lang" })
        ),
        h("thead", null, h(
          "tr",
          null,
          h("th", null, t("rank")),
          h("th", null, t("project")),
          h("th", { className: "dshght-num" }, t("starsCol")),
          h("th", null, t("heat") + " / " + t("growthShare")),
          h("th", null, t("langCol"))
        )),
        h("tbody", null, ...items.map((it) => rowView(it, maxDelta, sumDelta, t)))
      )
    )
  );
}
function BoardView({ t, back }) {
  const [mode, setMode] = import_react.default.useState("hot");
  const [period, setPeriod] = import_react.default.useState("daily");
  const [language, setLanguage] = import_react.default.useState("");
  const [limit, setLimit] = import_react.default.useState("20");
  const [enrich, setEnrich] = import_react.default.useState(true);
  const [data, setData] = import_react.default.useState(null);
  const [loading, setLoading] = import_react.default.useState(true);
  const [error, setError] = import_react.default.useState("");
  const [tick, setTick] = import_react.default.useState(0);
  const [elapsed, setElapsed] = import_react.default.useState(0);
  import_react.default.useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError("");
    setElapsed(0);
    const startedAt = Date.now();
    const timer = setInterval(() => {
      setElapsed(Math.round((Date.now() - startedAt) / 100) / 10);
    }, 100);
    getBoard({ mode, period, language, limit: Math.min(100, Math.max(1, Number(limit) || 20)), enrich, force: tick > 0 }, ctrl.signal).then((res) => {
      setData(res);
    }).catch((e) => {
      if (e?.name !== "AbortError") setError(e?.message || t("fetchFail"));
    }).finally(() => {
      clearInterval(timer);
      const wait = Math.max(0, MIN_SPIN_MS - (Date.now() - startedAt));
      setTimeout(() => {
        if (!ctrl.signal.aborted) setLoading(false);
      }, wait);
    });
    return () => {
      clearInterval(timer);
      ctrl.abort();
    };
  }, [mode, period, language, limit, enrich, tick]);
  const refresh = () => {
    setTick((v) => v + 1);
  };
  const lists = [];
  if (data?.hot) lists.push({ key: "hot", list: data.hot });
  if (data?.trending) lists.push({ key: "trending", list: data.trending });
  const shown = lists.filter((l) => (l.list.items ?? []).length > 0);
  const hasRows = shown.length > 0;
  const firstLoad = loading && data === null;
  const dim = loading && data === null;
  const stamp = data?.fetchedAt ? new Date(data.fetchedAt) : null;
  const periodLabel = period === "weekly" ? t("periodWeekly") : period === "monthly" ? t("periodMonthly") : t("periodDaily");
  return h(
    "div",
    { className: "dshght-root" },
    h(
      "div",
      { className: "dshght-head" },
      h(
        "div",
        { className: "dshght-head-main" },
        h("span", { className: "dshght-title" }, t("title")),
        h("span", { className: "dshght-sub" }, t("subtitle"))
      ),
      h(
        "div",
        { className: "dshght-head-aside" },
        h(
          "span",
          { className: "dshght-stamp" },
          periodLabel,
          stamp ? " · " + t("updated") + " " + stamp.toLocaleTimeString() : "",
          " · " + t("cacheHint")
        ),
        back
      )
    ),
    h(
      "div",
      { className: "dshght-controls" },
      h("div", { className: "dshght-field" }, h(
        "span",
        { className: "dshght-tiles" },
        ...[{ value: "hot", label: t("hot") }, { value: "trending", label: t("trending") }, { value: "both", label: t("both") }].map((o) => h("button", { key: o.value, type: "button", className: "dshght-tile" + (mode === o.value ? " dshght-tile-on" : ""), onClick: () => setMode(o.value) }, o.label))
      )),
      h(
        "div",
        { className: "dshght-field" },
        h("span", { className: "dshght-field-label" }, t("period")),
        h(Select, { value: period, onChange: setPeriod, options: [
          { value: "daily", label: t("daily") },
          { value: "weekly", label: t("weekly") },
          { value: "monthly", label: t("monthly") }
        ] })
      ),
      h(
        "div",
        { className: "dshght-field" },
        h("span", { className: "dshght-field-label" }, t("language")),
        h("input", { className: "dshght-input", value: language, placeholder: t("all"), style: { width: "104px" }, onChange: (e) => setLanguage(e.target.value.trim()) })
      ),
      h(
        "div",
        { className: "dshght-field" },
        h("span", { className: "dshght-field-label" }, t("limit")),
        h("input", { className: "dshght-input", value: limit, type: "number", min: 1, max: 100, style: { width: "64px" }, onChange: (e) => setLimit(e.target.value) })
      ),
      h(
        "div",
        { className: "dshght-field" },
        h(
          Btn,
          { onClick: () => setEnrich((v) => !v), variant: "ghost", small: true, title: t("enrich") },
          (enrich ? "☑ " : "☐ ") + t("enrich")
        )
      ),
      h("span", { className: "dshght-spacer" }),
      h(
        Btn,
        { onClick: refresh, variant: "primary", disabled: loading, title: t("force") },
        loading ? h("span", { className: "dshght-spin" }) : null,
        h("span", null, loading ? t("refreshing") : t("refresh"))
      )
    ),
    loading ? h("div", { className: "dshght-progress", role: "progressbar", "aria-label": t("loading") }) : null,
    firstLoad ? h("div", { className: "dshght-tablewrap" }, skeleton(t, elapsed)) : h(
      "div",
      { className: "dshght-tablewrap" + (dim ? " dshght-fading" : ""), key: "board" },
      loading ? h("div", { className: "dshght-status" }, h("span", { className: "dshght-spin" }), t("refreshing") + " … " + elapsed.toFixed(1) + "s") : null,
      error ? h(
        "div",
        { className: "dshght-err" },
        h("span", null, t("fetchFail") + "：" + error),
        h("span", { className: "dshght-spacer" }),
        h(Btn, { onClick: refresh, small: true }, t("retry"))
      ) : null,
      !error && data && !hasRows ? h("div", { className: "dshght-msg" }, h("span", { className: "dshght-msg-title" }, t("emptyTitle")), h("span", null, t("emptyHint"))) : null,
      hasRows ? h("div", { className: "dshght-fadein", key: "stats" }, statsRow(shown.map((l) => l.list), t)) : null,
      ...shown.map((l) => h("div", { key: l.key + "-wrap", className: "dshght-fadein" }, table(l.list, l.key, false, t))),
      data?.warnings && data.warnings.length > 0 ? h("ul", { className: "dshght-warn" }, h("li", null, t("warnings")), ...data.warnings.map((w, i) => h("li", { key: "w" + i }, w))) : null
    )
  );
}
function apply(ctx) {
  const slots = ctx.get?.("slots");
  if (!slots || typeof slots.register !== "function") return;
  const locale = () => ctx.get?.("locale");
  const useLang = typeof import_react.default.useSyncExternalStore === "function" ? () => import_react.default.useSyncExternalStore(
    (cb) => {
      const svc = locale();
      return svc && typeof svc.subscribe === "function" ? svc.subscribe(cb) : () => {
      };
    },
    () => {
      const svc = locale();
      return svc && typeof svc.getSnapshot === "function" ? svc.getSnapshot().revision : 0;
    },
    // 第三个参数是 SSG/静态渲染必需的 getServerSnapshot；省略时 react-dom/server 会直接抛错。
    () => 0
  ) : () => 0;
  const readT = () => buildTranslate(locale());
  const disposeStyles = injectStyles();
  const disposers = [];
  function leavePanel() {
    const layout = ctx.get?.("layout");
    if (layout && typeof layout.selectPanel === "function") {
      try {
        layout.selectPanel(null);
      } catch {
      }
    }
  }
  const hasLayout = () => {
    const layout = ctx.get?.("layout");
    return Boolean(layout) && typeof layout.selectPanel === "function";
  };
  function PanelView() {
    useLang();
    const t = readT();
    const back = hasLayout() ? h(
      "button",
      { type: "button", className: "dshght-back", title: t("back"), "aria-label": t("back"), onClick: leavePanel },
      h(BackIcon, null),
      h("span", null, t("back"))
    ) : null;
    return h(BoardView, { t, back });
  }
  disposers.push(
    slots.inject("main", () => {
      const disposeMain = slots.register({ name: "main", key: PANEL_ID }, PanelView);
      const disposeEntry = slots.inject(
        "sidebar.panellist",
        () => slots.register(
          // label 接受字符串或返回字符串的函数（ui-slots 的 resolveSlotLabel 两者都认）；
          // 函数读最新的 t，宿主切语言后会重新计算侧栏标题。
          { name: "sidebar.panellist", id: PANEL_ID, order: 41, label: () => readT()("title") },
          SidebarPanelIcon
        )
      );
      return [disposeMain, disposeEntry];
    })
  );
  if (typeof ctx.effect === "function") {
    ctx.effect(() => () => {
      for (const d of disposers.splice(0)) {
        try {
          d();
        } catch {
        }
      }
      disposeStyles();
    }, "dsh-github-hot-trending:client");
  }
}
function Main() {
  return null;
}
    return module.exports;
  },
});

