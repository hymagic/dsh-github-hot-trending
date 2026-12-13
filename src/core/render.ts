import type { TrendResult, TrendItem } from '../types.js';

function fmt(n: number): string { return n.toLocaleString('en-US'); }
function unit(u: TrendItem['deltaUnit']): string { return u === 'today' ? 'today' : u === 'week' ? 'this week' : u === 'month' ? 'this month' : 'recent'; }

function insightLines(item: TrendItem): string[] {
  const i = item.insight;
  if (!i) return [];
  const src = i.source === 'readme' ? (i.readmeUrl ? '[README](' + i.readmeUrl + ')' : 'README') : '项目描述';
  const out = ['   - 💡 价值：' + i.value, '   - 🎯 场景：' + i.scenarios, '   - 来源：' + src];
  return out;
}

export function renderMarkdown(result: TrendResult, limit = 25): string {
  const lines: string[] = [];
  const stamp = result.fetchedAt.replace('T', ' ').slice(0, 19);
  lines.push('# GitHub 趋势榜 / 热榜' + (result.language ? ' · ' + result.language : ''));
  lines.push('');
  lines.push('> 抓取时间：' + stamp + ' · 数据源：GitHub Trending · 模式：' + result.mode);
  lines.push('');
  for (const w of result.warnings) { lines.push('> ⚠ ' + w); }
  if (result.warnings.length) lines.push('');
  if (result.trending) {
    const t = result.trending;
    lines.push('## 趋势榜 · ' + t.label);
    lines.push('');
    lines.push('[查看原始榜单](' + t.url + ') · ' + t.count + ' 个项目' + (t.fromCache ? ' · 缓存' : ''));
    lines.push('');
    for (const item of t.items.slice(0, limit)) {
      lines.push(item.rank + '. [' + item.fullName + '](' + item.url + ') — ⭐ ' + item.starsText + (item.language ? ' · ' + item.language : '') + (item.deltaLabel ? ' · ' + item.deltaLabel : ''));
      lines.push(...insightLines(item));
    }
    lines.push('');
  }
  if (result.hot) {
    const h = result.hot;
    lines.push('## 热榜 · 按新增 Star 排序');
    lines.push('');
    lines.push('来源：' + h.url + ' · Top ' + h.count + (h.fromCache ? ' · 缓存' : ''));
    lines.push('');
    for (const item of h.items) {
      lines.push(item.rank + '. [' + item.fullName + '](' + item.url + ') — ⭐ ' + fmt(item.stars) + ' · +' + fmt(item.delta) + ' ' + unit(item.deltaUnit) + (item.language ? ' · ' + item.language : ''));
      lines.push(...insightLines(item));
    }
    lines.push('');
  }
  return lines.join('\n');
}

