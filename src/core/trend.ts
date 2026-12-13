import type { Period, TrendItem, TrendList, HotList, TrendResult, ListMode } from '../types.js';
export { renderMarkdown } from './render.js';
import { enrichItems } from './enrich.js';
import type { Insight } from '../types.js';

export const PERIOD_LABELS: Record<Period, string> = { daily: '日榜', weekly: '周榜', monthly: '月榜' };
export const PERIOD_URLS: Record<Period, string> = {
  daily: 'https://github.com/trending?since=daily',
  weekly: 'https://github.com/trending?since=weekly',
  monthly: 'https://github.com/trending?since=monthly',
};

export function buildUrl(period: Period, language = ''): string {
  const u: string = PERIOD_URLS[period] ?? 'https://github.com/trending?since=daily';
  const lang = language.trim();
  return lang === '' ? u : u.replace('github.com/trending', 'github.com/trending/' + encodeURIComponent(lang));
}

function stripTags(input: string): string {
  return input.replace(/<[^>]*>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
}

function parseNumber(text: string): number {
  const n = Number(text.replace(/,/g, '').trim());
  return Number.isFinite(n) ? n : 0;
}

export function parseTrendingHtml(html: string, limit: number): TrendItem[] {
  const articles = html.split('<article class="Box-row">').slice(1);
  const items: TrendItem[] = [];
  for (const article of articles) {
    const h2 = article.match(/<h2 class="h3 lh-condensed">([\s\S]*?)<\/h2>/);
    const href = h2?.[1]?.match(/href="\/([^"\/]+)\/([^"?#]+)"[^>]*class="Link"/);
    if (!href?.[1] || !href?.[2]) continue;
    const owner = href[1];
    const repo = href[2];
    const fullName = owner + '/' + repo;
    const desc = article.match(/<p class="col-9 color-fg-muted my-1 tmp-pr-4">([\s\S]*?)<\/p>/)?.[1] ?? '';
    const language = stripTags(article.match(/<span itemprop="programmingLanguage">([\s\S]*?)<\/span>/)?.[1] ?? '');
    const starHref = '/'+owner+'/'+repo+'/stargazers';
    const starIdx = article.indexOf(starHref);
    let starsText = '0';
    if (starIdx >= 0) {
      const tail = article.slice(starIdx);
      const m = tail.match(/<\/svg>\s*([\d,]+)\s*<\/a>/);
      if (m?.[1]) starsText = m[1];
    }
    const stars = parseNumber(starsText);
    const dm = article.match(/([\d,]+)\s+stars?\s+(today|this week|this month)/);
    const delta = parseNumber(dm?.[1] ?? '0');
    const w = dm?.[2] ?? '';
    const deltaUnit: TrendItem['deltaUnit'] = w === 'today' ? 'today' : w === 'this week' ? 'week' : w === 'this month' ? 'month' : 'unknown';
    const deltaLabel = dm?.[0]?.trim() ?? '';
    const builtBy = Array.from(article.matchAll(/<img[^>]*alt="@([^"]+)"/g)).map((m) => m[1] ?? '').filter(Boolean);
    items.push({ rank: items.length + 1, owner, repo, fullName,
      url: 'https://github.com/' + fullName,
      description: stripTags(desc), language, stars, starsText, delta, deltaLabel, deltaUnit, builtBy });
    if (items.length >= limit) break;
  }
  return items;
}

interface CacheEntry { at: number; value: TrendItem[] }
const sharedCache = new Map<string, CacheEntry>();
const DEFAULT_TTL = 10 * 60 * 1000;

export interface FetchOptions {
  period: Period;
  language?: string;
  limit?: number;
  ttlMs?: number;
  force?: boolean;
  fetchImpl?: typeof fetch;
  signal?: AbortSignal;
  cache?: Map<string, CacheEntry>;
}

export async function fetchTrending(options: FetchOptions): Promise<TrendList> {
  const period = options.period;
  const language = (options.language ?? '').trim();
  const limit = Math.min(Math.max(Math.round(options.limit ?? 25), 1), 100);
  const url = buildUrl(period, language);
  const cache = options.cache ?? sharedCache;
  const now = Date.now();
  const cached = cache.get(url);
  const ttl = options.ttlMs ?? DEFAULT_TTL;
  if (!options.force && cached && now - cached.at < ttl) {
    return { period, label: PERIOD_LABELS[period] ?? period, url, fetchedAt: new Date(cached.at).toISOString(), fromCache: true, count: Math.min(cached.value.length, limit), items: cached.value.slice(0, limit) };
  }
  const impl = options.fetchImpl ?? fetch;
  const res = await impl(url, { headers: { 'User-Agent': 'Mozilla/5.0 (dsh-github-hot-trending)', 'Accept-Language': 'en-US,en;q=0.9' }, signal: options.signal });
  if (!res.ok) throw new Error('抓取 ' + url + ' 失败：HTTP ' + res.status);
  const html = await res.text();
  const items = parseTrendingHtml(html, 100);
  if (items.length === 0) throw new Error('解析 ' + url + ' 没有得到任何条目（页面结构可能已变化）');
  cache.set(url, { at: now, value: items });
  return { period, label: PERIOD_LABELS[period] ?? period, url, fetchedAt: new Date(now).toISOString(), fromCache: false, count: Math.min(items.length, limit), items: items.slice(0, limit) };
}

export function toHotList(trending: TrendList, limit: number): HotList {
  const items = [...trending.items].sort((a, b) => b.delta - a.delta).slice(0, limit);
  return { fetchedAt: trending.fetchedAt, fromCache: trending.fromCache, url: trending.url + '&view=hot', count: items.length, items };
}

export async function fetchBoards(options: {
  period?: Period;
  language?: string;
  limit?: number;
  mode?: ListMode;
  force?: boolean;
  enrich?: boolean;
  fetchImpl?: typeof fetch;
  signal?: AbortSignal;
} = {}): Promise<TrendResult> {
  const period = options.period ?? 'daily';
  const limit = Math.min(Math.max(Math.round(options.limit ?? 25), 1), 100);
  const mode = options.mode ?? 'both';
  const warnings: string[] = [];
  let trending: TrendList | undefined;
  let hot: HotList | undefined;
  const fetchedAt = new Date().toISOString();
  const shared = { period, language: options.language ?? '', limit: 100, force: options.force, fetchImpl: options.fetchImpl, signal: options.signal };
  if (mode === 'trending' || mode === 'both') trending = await fetchTrending(shared);
  if (mode === 'hot' || mode === 'both') {
    const source = trending ?? await fetchTrending(shared);
    hot = toHotList(source, limit);
  }
  if (options.enrich === true) {
    const impl = options.fetchImpl ?? fetch;
    const insightCache = new Map<string, Insight>();
    const [tItems, hItems] = await Promise.all([
      trending ? enrichItems(trending.items, { fetchImpl: impl, signal: options.signal, cache: insightCache }) : Promise.resolve([]),
      hot ? enrichItems(hot.items, { fetchImpl: impl, signal: options.signal, cache: insightCache }) : Promise.resolve([]),
    ]);
    if (trending) trending = { ...trending, items: tItems };
    if (hot) hot = { ...hot, items: hItems };
  }
  return { fetchedAt, language: options.language ?? '', mode, ...(trending ? { trending } : {}), ...(hot ? { hot } : {}), warnings };
}

