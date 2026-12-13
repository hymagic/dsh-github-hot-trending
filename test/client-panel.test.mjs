import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';

// 面板回归：用户反馈「拉数据时没有动画」「数据要表格且精美」。
// 这两条都是纯前端表现，但正是最容易在后续重构里悄悄退回成「一行文字 + 卡片列表」的地方，
// 所以钉成断言：构建产物里必须同时具备加载动画的样式规则与表格结构。
const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const read = (p) => readFile(path.join(root, p), 'utf8');

test('构建产物的 CSS 带三种加载动画（进度条 / 骨架屏 / spinner）', async () => {
  const css = await read('client.js');
  for (const rule of ['@keyframes dshght-slide', '@keyframes dshght-shimmer', '@keyframes dshght-spin']) {
    assert.ok(css.includes(rule), '缺少动画规则 ' + rule);
  }
  assert.ok(css.includes('.dshght-progress'), '缺少进度条 .dshght-progress');
  assert.ok(css.includes('.dshght-bone'), '缺少骨架屏占位 .dshght-bone');
});

test('数据展示是表格而不是卡片列表', async () => {
  const css = await read('client.js');
  assert.ok(css.includes('.dshght-tbl'), '缺少表格样式 .dshght-tbl');
  assert.ok(css.includes('position:sticky'), '表头需要吸顶');
  assert.ok(css.includes('.dshght-rank-top1') && css.includes('.dshght-rank-top2') && css.includes('.dshght-rank-top3'), '前三名需要名次条');
  assert.ok(css.includes('.dshght-heat-bar') && css.includes('.dshght-col-heat'), '热度条列要有样式');
  assert.ok(!/\.dshght-item\b/.test(css), '旧的卡片列表样式 .dshght-item 不应回潮');
  const src = await read('client/index.ts');
  assert.ok(src.includes("'table'") && src.includes("'tbody'") && src.includes("'thead'"), '面板需要真实的 table 结构');
  assert.ok(src.includes('dshght-delta') && src.includes('languageColor'), '行内需要新增星标与语言色点');
});

test('首次加载与刷新都有可见状态', async () => {
  const src = await read('client/index.ts');
  assert.ok(src.includes('skeleton(t, elapsed)'), '首次加载要渲染骨架屏');
  assert.ok(src.includes('dshght-spin'), '加载中要有 spinner');
  assert.ok(src.includes('elapsed'), '加载中要显示已耗时');
  assert.ok(src.includes('dshght-fading'), '刷新时保留旧数据并淡出，避免整屏闪烁');
});
