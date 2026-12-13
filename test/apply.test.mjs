import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apply as applyDefault } from '../lib/index.js';
import { ROUTE_PREFIX } from '../lib/internal.js';

// 复现真实 bug：宿主 webServer 对 (kind,path) 全局唯一，同一个 prefix 注册两次会抛
// `webserver: duplicate prefix route "/api/github-hot-trending"`，整个插件条目变成 FAILED。
// 视图重挂载 / 重载会再次执行 apply()，因此注册必须是幂等的，且已存在时要能识别出来。
function fakeWebServer(existing = []) {
  const calls = [];
  const prefixes = new Map(existing.map((p) => [p, { kind: 'prefix', path: p }]));
  return {
    calls,
    prefixes,
    register(route) {
      if (prefixes.has(route.path)) throw new Error('webserver: duplicate ' + route.kind + ' route "' + route.path + '"');
      prefixes.set(route.path, route);
      calls.push(route);
      return () => { prefixes.delete(route.path); };
    },
  };
}

function fakeCtx(webServer) {
  return {
    webServer,
    get: () => undefined,
    effect(fn) { return fn(); },
    logger: { info() {}, warn() {}, error() {} },
  };
}

test('apply 重复执行不会抛 duplicate prefix route', () => {
  const ws = fakeWebServer();
  const ctx = fakeCtx(ws);
  applyDefault(ctx);
  assert.doesNotThrow(() => applyDefault(fakeCtx(ws)));
  assert.equal(ws.prefixes.size, 1);
  assert.equal(ws.calls.length, 1);
});

test('前缀已被别处注册时跳过而不是抛错', () => {
  const ws = fakeWebServer([ROUTE_PREFIX]);
  assert.doesNotThrow(() => applyDefault(fakeCtx(ws)));
  assert.equal(ws.calls.length, 0);
});