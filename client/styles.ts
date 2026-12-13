/**
 * 面板样式：一次性注入 <style>，类名 dshght- 前缀隔离，不依赖宿主 CSS。
 *
 * 设计规范（改颜色/间距前先读）：
 * - 颜色只走 token：--fg / --fg-2 / --muted / --faint / --bg / --card / --sunken / --bd / --bd-soft / --accent / --hot / --good；
 *   优先吃宿主 --dsw-alias-* 变量，取不到再用回退值，深浅色主题都能跟。
 * - 字号阶梯：11/12/13/16/20，行高 1.5；数字一律 tabular-nums。
 * - 间距按 4 的倍数：4/8/12/16/20。
 * - 圆角：控件 8，卡片 14，胶囊 999；阴影只用两层淡投影，不加粗边框与渐变炫光。
 * - 表格：无竖线、表头吸顶、行分隔用 --bd-soft、hover 只换底色；数字列右对齐。
 */
export const STYLE_ID = 'dsh-github-hot-trending-client-style';
export const CSS = `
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
export function injectStyles(): () => void {
  let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!style) { style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style); }
  return () => { style?.remove(); };
}
