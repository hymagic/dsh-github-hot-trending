import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRoutes } from '../lib/internal.js';

// 复现真实 bug：webServer.register({kind:'prefix'}) 把带完整前缀的 URL 传给 handler，
// 若 handler 不剥前缀，/api/github-hot-trending/health 会落 404。
function call(handler, url, headers = {}) {
  const req = { url, method: 'GET', headers };
  let status, body;
  const res = {
    set statusCode(v) { status = v; },
    get statusCode() { return status; },
    setHeader() {},
    end(data) { body = data; },
  };
  return Promise.resolve(handler(req, res)).then(() => ({ status, body: JSON.parse(body) }));
}

const H = { 'x-dsh-github-hot-trending': '1' };

test('health route: 带完整前缀（宿主未剥前缀）', async () => {
  const handler = createRoutes();
  const r = await call(handler, '/api/github-hot-trending/health', H);
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true);
});

test('health route: 已剥前缀的相对路径', async () => {
  const handler = createRoutes();
  const r = await call(handler, '/health', H);
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true);
});

test('board 路由匹配（带完整前缀时不再误判未知路由）', async () => {
  const handler = createRoutes();
  // 不带 header 必被 403，说明请求确实进了 handler 且 header 校验生效；
  // 这里只验证路由前缀剥离逻辑，不触发真实抓取。
  const r = await call(handler, '/api/github-hot-trending/board?mode=hot&limit=2', H);
  assert.notEqual(r.body.code, 'NOT_FOUND');
});

test('缺 header 返回 403', async () => {
  const handler = createRoutes();
  const r = await call(handler, '/api/github-hot-trending/health', {});
  assert.equal(r.status, 403);
  assert.equal(r.body.code, 'FORBIDDEN');
});
