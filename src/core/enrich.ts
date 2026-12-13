import type { TrendItem, Insight } from '../types.js';

const README_NAMES = ['README.md', 'readme.md', 'README.MD', 'README.rst', 'README'];
const MAX_README = 300 * 1024;

export async function fetchReadme(
  fullName: string,
  fetchImpl: typeof fetch = fetch,
  signal?: AbortSignal,
): Promise<{ text: string; url: string } | null> {
  for (const name of README_NAMES) {
    const url = 'https://raw.githubusercontent.com/' + fullName + '/HEAD/' + name;
    try {
      const res = await fetchImpl(url, { headers: { 'User-Agent': 'Mozilla/5.0 (dsh-github-hot-trending)' }, signal });
      if (!res.ok) continue;
      const text = await res.text();
      if (text.length > 0) return { text: text.slice(0, MAX_README), url };
    } catch { /* 下一个候选 */ }
  }
  return null;
}

function clean(line: string): string {
  return line
    .replace(/^\s*[-*>\d.]+\s*/, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isProse(line: string): boolean {
  const t = line.trim();
  if (t.length < 25 || t.length > 400) return false;
  if (/^[\s#>|*\-\d`]/.test(t)) return false;
  if (t.includes('[![')) return false;
  if (/^(npm|pnpm|yarn|git|cd|curl|docker|claude|codex|gemini)\s/i.test(t)) return false;
  if (t.includes('http') && t.split(' ').length < 6) return false;
  return true;
}

const VALUE_HEADING = /^(why|what is|value|benefits?|features?|highlights?|overview|about|introduction|the problem|motivation|亮点|特性|价值|优势|简介|这是一个|为什么)/i;
const SCENE_HEADING = /^(use cases?|usage|scenarios?|when to use|who is (it )?for|examples?|getting started|quick ?start|typical|适用|使用场景|应用场景|用法|示例|快速开始|谁需要)/i;

function sectionLines(text: string, heading: RegExp, max = 3): string[] {
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? '';
    const h = line.match(/^#{1,4}\s+(.+)$/);
    if (!h || !h[1] || !heading.test(clean(h[1]))) continue;
    const picked: string[] = [];
    for (let j = i + 1; j < lines.length && picked.length < max; j++) {
      const next = lines[j] ?? '';
      if (/^#{1,4}\s/.test(next)) break;
      const c = clean(next);
      if (c && isProse(c)) picked.push(c);
    }
    if (picked.length) return picked;
  }
  return [];
}

function firstParagraph(text: string): string {
  const lines = text.split(/\r?\n/);
  let seenTitle = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? '';
    if (/^#\s/.test(line)) { seenTitle = true; continue; }
    if (!seenTitle) continue;
    const c = clean(line);
    if (c && isProse(c)) return c;
  }
  return '';
}

function clip(s: string, max = 220): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  return cut.slice(0, Math.max(cut.lastIndexOf('，'), cut.lastIndexOf('。'), cut.lastIndexOf('. ')) + 1) || cut;
}

function fromDescription(desc: string): Insight {
  const d = desc.trim() || '该项目暂无简介';
  return { value: clip(d), scenarios: clip('用途可从项目描述推断：' + d), source: 'description' };
}

export function extractInsight(readme: string, item: TrendItem, readmeUrl?: string): Insight {
  const valueLines = sectionLines(readme, VALUE_HEADING);
  const sceneLines = sectionLines(readme, SCENE_HEADING);
  const intro = firstParagraph(readme);
  const value = clip(valueLines.join(' ') || intro || item.description);
  const scenarios = clip(sceneLines.join(' ') || intro || item.description);
  if (!value && !scenarios) return fromDescription(item.description);
  return { value: value || clip(item.description), scenarios: scenarios || value, source: 'readme', ...(readmeUrl ? { readmeUrl } : {}) };
}

export async function enrichItems(
  items: TrendItem[],
  options: { fetchImpl?: typeof fetch; signal?: AbortSignal; concurrency?: number; cache?: Map<string, Insight> } = {},
): Promise<TrendItem[]> {
  const out = [...items];
  const impl = options.fetchImpl ?? fetch;
  const limit = options.concurrency ?? 4;
  const cache = options.cache ?? new Map<string, Insight>();
  let cursor = 0;
  async function worker(): Promise<void> {
    while (cursor < out.length) {
      const idx = cursor++;
      const item = out[idx];
      if (!item) continue;
      const cached = cache.get(item.fullName);
      if (cached) { out[idx] = { ...item, insight: cached }; continue; }
      try {
        const readme = await fetchReadme(item.fullName, impl, options.signal);
        const insight = readme ? extractInsight(readme.text, item, readme.url) : fromDescription(item.description);
        cache.set(item.fullName, insight);
        out[idx] = { ...item, insight };
      } catch {
        const insight = fromDescription(item.description);
        cache.set(item.fullName, insight);
        out[idx] = { ...item, insight };
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, out.length) }, () => worker()));
  return out;
}

