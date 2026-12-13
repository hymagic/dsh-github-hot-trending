import type http from 'node:http';
import { fetchBoards, renderMarkdown } from '../core/trend.js';
import type { Period, ListMode } from '../types.js';

export const ROUTE_PREFIX = '/api/github-hot-trending';
export const HEADER = 'x-dsh-github-hot-trending';

type PluginLogger = (event: string, data?: Record<string, unknown>) => void;

export interface RouteOptions { logger?: PluginLogger }

function sendJson(res: http.ServerResponse, status: number, body: unknown): void {
  const data = JSON.stringify(body);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(data);
}

function parse(url: URL): { mode: ListMode; period: Period; language: string; limit: number; force: boolean; enrich: boolean } {
  const modeRaw = url.searchParams.get('mode');
  const periodRaw = url.searchParams.get('period');
  const mode: ListMode = modeRaw === 'trending' || modeRaw === 'hot' ? modeRaw : 'both';
  const period: Period = periodRaw === 'weekly' || periodRaw === 'monthly' ? periodRaw : 'daily';
  const limit = Math.min(Math.max(Number(url.searchParams.get('limit') ?? 25) || 25, 1), 100);
  return { mode, period, language: url.searchParams.get('language') ?? '', limit, force: url.searchParams.get('force') === '1', enrich: url.searchParams.get('enrich') === '1' };
}

export function createRoutes(options: RouteOptions = {}) {
  return async function handler(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (req.headers[HEADER.toLowerCase()] !== '1') {
      options.logger?.('route.rejected', { reason: 'missing-header', path: url.pathname });
      sendJson(res, 403, { ok: false, code: 'FORBIDDEN', message: '需要 ' + HEADER + ': 1 请求头' });
      return;
    }
    // webServer.register({kind:'prefix'}) 不保证剥掉 req.url 里的前缀：有的宿主传入带完整前缀的路径，
    // 有的传入已剥前缀的相对路径。两种都兼容，否则 /api/github-hot-trending/board 永远匹配不到 /board。
    const rawPath = url.pathname;
    const path = rawPath === ROUTE_PREFIX || rawPath.startsWith(ROUTE_PREFIX + '/')
      ? (rawPath.slice(ROUTE_PREFIX.length) || '/')
      : rawPath;
    if (req.method === 'GET' && (path === '/board' || path === '/board/')) {
      const args = parse(url);
      try {
        const result = await fetchBoards({ ...args, signal: undefined });
        sendJson(res, 200, { ok: true, ...result, markdown: renderMarkdown(result, args.limit) });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        options.logger?.('route.error', { path, message });
        sendJson(res, 502, { ok: false, code: 'UPSTREAM', message });
      }
      return;
    }
    if (req.method === 'GET' && (path === '/health' || path === '/')) {
      sendJson(res, 200, { ok: true, plugin: 'dsh-github-hot-trending' });
      return;
    }
    sendJson(res, 404, { ok: false, code: 'NOT_FOUND', message: '未知路由：' + path });
  };
}

