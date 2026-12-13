#!/usr/bin/env node
/**
 * 面板预览：用假宿主（React + 假 slots + 假 fetch）跑真实 client.js，判读面板的加载态与表格态，
 * 并导出两帧静态 HTML 供肉眼检查。不联网、不碰宿主。
 *
 * React / react-dom / jsdom 只在预览时用，不进插件依赖：
 *   npm --prefix %TEMP%\panel-preview-deps i react@18 react-dom@18 jsdom
 *   $env:NODE_PATH = '%TEMP%\panel-preview-deps\node_modules'; node scripts/preview-panel.mjs
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
// 解析顺序：NODE_PATH 指向的临时依赖目录（有就用）-> 插件自身的 node_modules。
const extraPaths = (process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean);
const require = createRequire(path.join(extraPaths[0] ?? root, 'noop.cjs'));
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

const bundle = await readFile(path.join(root, 'client.js'), 'utf8');
const registered = new Map();
const noop = () => {};
globalThis.window = { __ModuleLoader__: { load: (m) => { registered.set(m.id, m); } } };
const fakeRequire = (name) => { if (name === 'react') return React; throw new Error('unexpected require: ' + name); };
new Function('window', 'require', 'module', 'exports', bundle)(globalThis.window, fakeRequire, { exports: {} }, {});
const mod = registered.get('dsh-github-hot-trending');
if (!mod) throw new Error('client.js 没有注册 dsh-github-hot-trending 模块');
const factoryExports = mod.factory(fakeRequire);

const SAMPLE = {
  ok: true, fetchedAt: '2026-12-12T14:20:00.000Z', mode: 'both',
  hot: { count: 3, items: [
    { rank: 1, fullName: 'langbot-app/LangBot', url: 'https://github.com/langbot-app/LangBot', description: 'Production-grade platform for building IM bots with LLM, supporting QQ, Discord, Slack and more.', language: 'Python', starsText: '10.2k', delta: 1556, deltaUnit: 'day', insight: { value: '一站式 IM 机器人平台，开箱即用接入多家模型。', scenarios: '客服机器人、社群运营、内部知识问答。', source: 'readme', readmeUrl: 'https://github.com/langbot-app/LangBot#readme' } },
    { rank: 2, fullName: 'XiaomingX/ai-money-maker-handbook', url: 'https://github.com/XiaomingX/ai-money-maker-handbook', description: '用 AI 赚钱的实战手册与案例拆解。', language: 'TypeScript', starsText: '4.8k', delta: 1312, deltaUnit: 'day', insight: { value: '覆盖从选题到变现的完整链路。', scenarios: '副业尝试、独立开发者增长。', source: 'readme', readmeUrl: 'https://github.com/XiaomingX/ai-money-maker-handbook#readme' } },
    { rank: 3, fullName: 'zed-industries/gpui', url: 'https://github.com/zed-industries/gpui', description: 'Rust GPU-accelerated UI framework powering the Zed editor.', language: 'Rust', starsText: '6.1k', delta: 1080, deltaUnit: 'day' },
  ] },
  trending: { count: 2, items: [
    { rank: 1, fullName: 'koala73/worldmonitor', url: 'https://github.com/koala73/worldmonitor', description: 'Real-time global event monitor dashboard.', language: 'Go', starsText: '2.3k', delta: 675, deltaUnit: 'day' },
    { rank: 2, fullName: 'openai/agents-md', url: 'https://github.com/openai/agents-md', description: '', language: '', starsText: '980', delta: 214, deltaUnit: 'day' },
  ] },
  warnings: ['部分项目 README 抓取超时，价值/场景可能缺失'],
};

let fetchOutcome = 'ok';
globalThis.fetch = async () => {
  if (fetchOutcome === 'fail') throw new Error('网络不可用（预览注入的故障）');
  return { ok: true, status: 200, json: async () => SAMPLE };
};

// 先把 jsdom 的 document 装好，再 apply（apply 会注入 <style>，依赖 document）。
const before = globalThis.window;
const { JSDOM } = loadJsdom();
const dom = new JSDOM('<!doctype html><html><head></head><body><div id="mount"></div></body></html>', { pretendToBeVisual: true });
const g = dom.window;
globalThis.document = g.document;
// react-dom 用 (node.ownerDocument.defaultView || window) 判定 HTMLIFrameElement，window 上必须真有这些构造器。
// 注意：不要用 jsdom 的 setTimeout/setInterval 覆盖全局——jsdom 内部又调 window.setTimeout，会自我递归爆栈。
const fakeWindow = {
  __ModuleLoader__: before.__ModuleLoader__, document: g.document,
  HTMLIFrameElement: g.HTMLIFrameElement, HTMLElement: g.HTMLElement, Node: g.Node,
  requestAnimationFrame: g.requestAnimationFrame.bind(g), getComputedStyle: g.getComputedStyle.bind(g),
};
globalThis.window = fakeWindow;
const origError = console.error;
const reactErrors = [];
console.error = (...a) => { reactErrors.push(a.join(' ')); };

function mount() {
  let view = null;
  const panelCalls = [];
  // 宿主的 locale 是 LocaleRuntime 实例，不是字符串：给 getSnapshot / getLocale / subscribe 才和真宿主同形。
  const listeners = new Set();
  const locale = {
    lang: 'zh',
    getSnapshot: () => ({ active: locale.lang, locales: ['zh', 'en'], revision: 1 }),
    getLocale: () => ({ active: locale.lang, locales: ['zh', 'en'], revision: 1 }),
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    setLocale: (id) => { locale.lang = id; for (const fn of listeners) fn(); },
  };
  const layout = { selectPanel: (id) => { panelCalls.push(id); }, panelInfo: null };
  const slots = {
    register: (opts, comp) => { if (opts.name === 'main') view = comp; return noop; },
    inject: (name, fn) => { fn(); return noop; },
  };
  const ctx = { get: (k) => (k === 'slots' ? slots : k === 'locale' ? locale : k === 'layout' ? layout : undefined), effect: (fn) => fn() };
  factoryExports.apply(ctx);
  if (!view) throw new Error('面板没有注册到 main 槽位');
  return { view, locale, layout, panelCalls };
}

const mounted = mount();
const View = mounted.view;

// 第一帧：effect 尚未跑，服务端渲染即「首次加载」形态。
// 预览里等一会儿再截图，把入场淡入动画关掉，否则截图会拍到半透明的中间帧。
const loadingHtml = renderToStaticMarkup(React.createElement(View));
const loadingChecks = [
  ['加载中：骨架屏', loadingHtml.includes('dshght-skel')],
  ['加载中：进度条', loadingHtml.includes('dshght-progress')],
  ['加载中：spinner', loadingHtml.includes('dshght-spin')],
  ['加载中：未出现表格', !loadingHtml.includes('dshght-tbl')],
];
await writeFile(path.join(root, 'preview-loading.html'), page(loadingHtml, '加载中'), 'utf8');

// 第二帧：真 React 跑 effects -> fetch 返回 -> 重渲染，等 DOM 稳定后取快照。
const { createRoot } = require('react-dom/client');
const rootEl = g.document.getElementById('mount');
const reactRoot = createRoot(rootEl);
reactRoot.render(React.createElement(View));
const loaded = await waitFor(() => rootEl.innerHTML.includes('dshght-tbl'), 5000);
const loadedHtml = rootEl.innerHTML;
// 点击「返回对话」：只在卸载前测，否则 DOM 已被清空。
const backEl = [...g.document.body.querySelectorAll('button')].find((b) => String(b.className || '').includes('dshght-back')) || null;
if (backEl) backEl.dispatchEvent(new g.MouseEvent('click', { bubbles: true }));
await new Promise((r) => setTimeout(r, 50));
const backCallOk = mounted.panelCalls.length === 1 && mounted.panelCalls[0] === null;
reactRoot.unmount();
const loadedChecks = [
  ['数据到达：表格结构', loaded && loadedHtml.includes('<table')],
  ['数据到达：排名/项目/星标/热度/语言 五列', ['dshght-c-rank', 'dshght-c-repo', 'dshght-c-stars', 'dshght-c-heat', 'dshght-c-lang'].every((c) => loadedHtml.includes(c))],
  ['前三名名次条', loadedHtml.includes('dshght-rank-top1') && loadedHtml.includes('dshght-rank-top2') && loadedHtml.includes('dshght-rank-top3')],
  ['语言色点', loadedHtml.includes('dshght-lang-dot')],
  ['新增星标 + 热度条', loadedHtml.includes('dshght-delta') && loadedHtml.includes('dshght-heat-bar')],
  ['热度条相对最大值拉满（Top1 100%）', /dshght-heat-bar"[^>]*><i style="width:\s*100%/.test(loadedHtml)],
  ['价值/场景块', loadedHtml.includes('dshght-insight')],
  ['统计卡', loadedHtml.includes('dshght-stat')],
  ['已退出加载态（无骨架屏）', !loadedHtml.includes('dshght-skel')],
  ['出现时间戳', loadedHtml.includes('dshght-stamp')],
  ['无 React 渲染告警', reactErrors.filter((e) => /Warning|Error/.test(e)).length === 0],
  ['中文界面：面板标题与返回按钮是中文', loadedHtml.includes('GitHub 热榜') && loadedHtml.includes('返回对话')],
  ['返回对话按钮存在（有 layout 服务时）', loadedHtml.includes('dshght-back')],
  ['返回对话：selectPanel(null) 被调用', backCallOk],
];

await writeFile(path.join(root, 'preview-loaded.html'), page(loadedHtml, '数据到达'), 'utf8');

// 第三帧：请求失败 -> 错误块 + 重试按钮，且不再挂骨架屏。
fetchOutcome = 'fail';
const rootEl2 = g.document.createElement('div');
g.document.body.appendChild(rootEl2);
const reactRoot2 = createRoot(rootEl2);
reactRoot2.render(React.createElement(View));
const failed = await waitFor(() => rootEl2.innerHTML.includes('dshght-err'), 5000);
// 骨架屏有 450ms 最短停留，稍等再取快照，否则会拍到「骨架屏 + 错误块」同框。
await new Promise((r) => setTimeout(r, 600));
const failHtml = rootEl2.innerHTML;
reactRoot2.unmount();
const failChecks = [
  ['失败态：错误块', failed && failHtml.includes('dshght-err')],
  ['失败态：重试按钮', failHtml.includes('dshght-btn')],
  ['失败态：无骨架屏', !failHtml.includes('dshght-skel')],
  ['失败态：无进度条', !failHtml.includes('dshght-progress')],
];
await writeFile(path.join(root, 'preview-error.html'), page(failHtml, '请求失败'), 'utf8');

// 第四帧：宿主切到英文后，同一组件必须跟着换成英文文案（证明文案来自 locale 快照而不是硬编码）。
mounted.locale.setLocale('en');
const rootEl3 = g.document.createElement('div');
g.document.body.appendChild(rootEl3);
const reactRoot3 = createRoot(rootEl3);
reactRoot3.render(React.createElement(View));
const enOk = await waitFor(() => rootEl3.innerHTML.includes('GitHub Hot') || rootEl3.innerHTML.includes('Back to chat'), 3000);
const enHtml = rootEl3.innerHTML;
reactRoot3.unmount();
loadingChecks.push(['切到英文：返回按钮文案变 Back to chat', enOk && enHtml.includes('Back to chat')]);
mounted.locale.setLocale('zh');

console.error = origError;

let bad = 0;
for (const [name, ok] of [...loadingChecks, ...loadedChecks, ...failChecks]) { if (!ok) bad += 1; console.log((ok ? 'PASS ' : 'FAIL ') + name); }
console.log(bad === 0 ? '预览校验全部通过（preview-loading/loaded/error.html）' : '预览校验失败 ' + bad + ' 项');
process.exitCode = bad === 0 ? 0 : 1;

async function waitFor(pred, timeoutMs) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (pred()) return true;
    await new Promise((r) => setTimeout(r, 25));
  }
  return pred();
}

function loadJsdom() { return require('jsdom'); }

function page(body, phase) {
  const css = part('export const CSS =');
  const markdownCss = part('export const MARKDOWN_CSS =');
  return [
    '<!doctype html><meta charset="utf-8"><title>preview ' + phase + '</title>',
    '<style>body{margin:0;padding:20px;background:#eef1f6;font-family:system-ui,-apple-system,sans-serif}',
    css,
    markdownCss,
    '.dshght-root{background:#fff;padding:16px;border-radius:14px;max-width:1080px;margin:0 auto;height:auto;min-height:520px}',
    '.dshght-fadein{animation:none!important}.dshght-tablewrap{overflow-y:visible}</style>',
    '<div>' + body + '</div>',
  ].join('');
}

/** 样式以模板字面量进 bundle，转义形式不确定；直接从 client/*.ts 源码读更稳。 */
function part(prefix) {
  const fs = require('node:fs');
  for (const file of ['styles.ts', 'markdown.ts']) {
    const p = path.join(root, 'client', file);
    if (!fs.existsSync(p)) continue;
    const m = fs.readFileSync(p, 'utf8').match(new RegExp(prefix + ' `([\\s\\S]*?)`;'));
    if (m) return m[1];
  }
  return '';
}