#!/usr/bin/env node
/** 打包后检查 client.js 确实带上了新版表格与加载动画的类名/关键帧（防止交了旧 bundle）。 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const src = await readFile(path.join(root, 'client.js'), 'utf8');
const need = ['dshght-skel', 'dshght-tbl', 'dshght-progress', 'dshght-rank-top1', 'dshght-lang-dot', 'dshght-stat', 'dshght-heat-bar', 'dshght-col-heat', 'keyframes dshght-shimmer', 'keyframes dshght-slide', 'keyframes dshght-spin'];
const missing = need.filter((k) => !src.includes(k));
console.log('client.js 字节数:', Buffer.byteLength(src));
for (const k of need) console.log((src.includes(k) ? 'PASS ' : 'FAIL ') + k);
console.log(missing.length === 0 ? 'bundle 校验通过' : 'bundle 缺 ' + missing.length + ' 项');
process.exitCode = missing.length === 0 ? 0 : 1;
