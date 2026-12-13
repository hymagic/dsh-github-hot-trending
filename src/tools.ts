/**
 * 对外工具：`github_trending`（直接抓取 GitHub Trending，无 core / 无 LLM）。
 */
import { fetchBoards, renderMarkdown } from './core/trend.js';
import type { Period, ListMode } from './types.js';

const OUTPUT_SCHEMA = {
  type: 'object',
  additionalProperties: true,
  properties: {
    ok: { type: 'boolean', required: true },
    fetchedAt: { type: 'string' },
    language: { type: 'string' },
    mode: { type: 'string' },
    warnings: { type: 'array', items: { type: 'string' } },
    markdown: { type: 'string', required: true },
  },
} as const;

function normalizePeriod(value: unknown): Period {
  return value === 'weekly' || value === 'monthly' ? value : 'daily';
}
function normalizeMode(value: unknown): ListMode {
  return value === 'trending' || value === 'hot' ? value : 'both';
}

export function createGithubTrendingTool() {
  return {
    name: 'github_trending',
    description:
      '获取 GitHub 趋势榜 / 热榜（直接抓取 GitHub Trending 页面并按新增 Star 排热榜，不需要模型、不需要本地 core）。' +
      '返回 trending（趋势榜）与 hot（按新增 Star 排序的热榜）及 Markdown 渲染。' +
      'mode=trending|hot|both；period=daily|weekly|monthly；language 如 typescript/python/go/rust；limit 每榜条数(1-100)。',
    parameters: {
      mode: { type: 'string', enum: ['both', 'trending', 'hot'], description: '要哪个榜：both=两个都给（默认）' },
      period: { type: 'string', enum: ['daily', 'weekly', 'monthly'], description: '周期，默认 daily' },
      language: { type: 'string', description: '语言过滤，如 typescript；留空为全部语言' },
      limit: { type: 'number', description: '每榜显示条数 1-100，默认 25' },
      force: { type: 'boolean', description: 'true 忽略 10 分钟缓存强制重新抓取' },
      enrich: { type: 'boolean', description: 'true 抓取各项目 README 并提取价值与使用场景（默认 false；开启后每个项目会多抓一次 README）' },
    },
    output: {
      schema: OUTPUT_SCHEMA,
      render: (_args: unknown, value: { markdown?: string }) => [{ type: 'text', text: typeof value?.markdown === 'string' ? value.markdown : '' }],
    },
    async execute(args: { mode?: string; period?: string; language?: string; limit?: number; force?: boolean; enrich?: boolean } = {}, exec: { signal?: AbortSignal } = {}) {
      const mode = normalizeMode(args.mode);
      const period = normalizePeriod(args.period);
      const limit = Math.min(Math.max(Math.round(Number(args.limit ?? 25)) || 25, 1), 100);
      try {
        const result = await fetchBoards({ mode, period, language: args.language ?? '', limit, force: args.force === true, enrich: args.enrich === true, signal: exec.signal });
        return { ok: true, ...result, markdown: renderMarkdown(result, limit) };
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return { ok: false, fetchedAt: new Date().toISOString(), language: args.language ?? '', mode, warnings: [message], markdown: '❌ 获取失败：' + message };
      }
    },
  };
}

