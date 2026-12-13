/**
 * 插件入口：装配 HTTP 路由 + 对外工具；webServer 为硬依赖（必须 inject），tools 惰性取。
 */
import { createRoutes, ROUTE_PREFIX } from './host/routes.js';
import { createGithubTrendingTool } from './tools.js';
import { fetchBoards, renderMarkdown } from './core/trend.js';

export const name = 'dsh-github-hot-trending';
export const version = '0.1.8';
/** 硬依赖：访问 ctx.webServer 前 cordis 要求先 inject，否则启动报 cannot get property without inject。 */
export const inject = ['webServer'];

/** 本进程是否已注册过路由：防止重叠实例（view 重挂载）重复注册同一 prefix。 */
let registered = false;

export interface PluginContext {
  get?: (name: string) => unknown;
  on?: (event: string, listener: () => void) => unknown;
  effect?: (factory: () => unknown, label?: string) => unknown;
  logger?: { info?: (s: string) => void; warn?: (s: string) => void; error?: (s: string) => void };
  webServer?: {
    register: (options: { kind: string; path: string; handler: unknown }) => unknown;
    prefixes?: Map<string, unknown>;
  };
  [key: string]: unknown;
}

export function apply(ctx: PluginContext): void {
  const get = (key: string): unknown => (typeof ctx.get === 'function' ? ctx.get(key) : undefined);
  const log = (msg: string): void => { ctx.logger?.info?.('[dsh-github-hot-trending] ' + msg); };

  const handler = createRoutes({ logger: (event, data) => ctx.logger?.info?.('[dsh-github-hot-trending] ' + event + (data ? ' ' + JSON.stringify(data) : '')) });
  const register = (): void => {
    const webServer = ctx.webServer ?? (get('webServer') as PluginContext['webServer']);
    if (!webServer || typeof webServer.register !== 'function') {
      ctx.logger?.warn?.('[dsh-github-hot-trending] webServer 未就绪，跳过路由注册');
      return;
    }
    // 宿主 webServer 对 (kind,path) 是全局唯一的：同一个 prefix 注册两次会抛
    // webserver: duplicate prefix route。视图/重载时 effect 可能重新执行，因此本进程内只注册一次，
    // 且先 probes 所有前缀路由，命中即跳过，避免把插件打进 FAILED fiber。
    const table = (webServer as { prefixes?: Map<string, unknown> }).prefixes;
    if (registered || (typeof table?.has === 'function' && table.has(ROUTE_PREFIX))) {
      log('routes.already-registered, skip ' + ROUTE_PREFIX);
      return;
    }
    const disposer = webServer.register({ kind: 'prefix', path: ROUTE_PREFIX, handler }) as (() => void) | undefined;
    registered = true;
    log('routes.registered at ' + ROUTE_PREFIX);
    if (typeof disposer === 'function' && typeof ctx.on === 'function') {
      ctx.on('dispose', () => { registered = false; });
    }
  };
  if (typeof ctx.effect === 'function') ctx.effect(register, 'dsh-github-hot-trending:routes');
  else register();

  void (async () => {
    const tools = get('tools') as { register?: (definition: unknown) => unknown } | undefined;
    if (!tools || typeof tools.register !== 'function') return;
    try {
      const mod = await import('@deepseek-ai/dsh-tools') as { defineTool?: (d: unknown) => unknown };
      if (typeof mod.defineTool !== 'function') return;
      tools.register(mod.defineTool(createGithubTrendingTool()));
      log('tool registered: github_trending');
    } catch (error) {
      ctx.logger?.error?.('[dsh-github-hot-trending] 工具注册失败：' + (error instanceof Error ? error.message : String(error)));
    }
  })();

  log('plugin loaded v' + version);
}

export default { name, version, inject, apply };

export { fetchBoards, renderMarkdown };

