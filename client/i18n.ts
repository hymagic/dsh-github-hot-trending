/**
 * 极简文案：跟随宿主 locale 的当前语言（ctx.locale.getSnapshot().active），缺省中文。
 * 注意：宿主 locale 服务是 LocaleRuntime 实例，不是 {language} 对象——早期版本按 locale.language 取，
 * 永远拿到空串，界面就回落到英文/键名。
 */
export type Translate = (key: string, params?: Record<string, string | number>) => string;
const ZH: Record<string, string> = {
  title: 'GitHub 热榜 / 趋势榜', subtitle: '按新增 Star 排名 · 支持项目价值与使用场景', mode: '榜单', period: '周期', language: '语言', limit: '数量',
  enrich: '价值/场景', refresh: '刷新', loading: '抓取中…', empty: '暂无数据', hot: '热榜', trending: '趋势榜', both: '两者',
  daily: '日榜', weekly: '周榜', monthly: '月榜', stars: '星标', today: '今日新增', 'this-week': '本周新增', 'this-month': '本月新增',
  value: '价值', scenarios: '场景', source: '来源', readme: 'README', fetchFail: '抓取失败', force: '强制刷新', all: '全部',
  count: '条', loadingHint: '正在抓取 GitHub Trending', refreshing: '刷新中，稍后自动更新',
  emptyTitle: '这个条件下没有榜单条目', emptyHint: '试试换语言或周期，或把数量调大',
  cacheHint: '同一条件 10 分钟内走缓存', updated: '更新于', rank: '排名', project: '项目', starsCol: '星标', deltaCol: '新增', langCol: '语言',
  retry: '重试', warnings: '提示',
  // 新版表格用的标签
  repo: '项目仓库', info: '价值与场景', heat: '热度', newStars: '新增 Stars', totalStars: '总星标',
  top3: 'Top 3', statItems: '条目', statDelta: '新增星标', statLangs: '语言', statEnriched: '已提炼价值',

  periodDaily: '近 24 小时', periodWeekly: '近 7 天', periodMonthly: '近 30 天', growthShare: '新增占比',
  back: '返回对话', readmeShort: 'README',
};
const EN: Record<string, string> = {
  title: 'GitHub Hot / Trending', subtitle: 'Ranked by new stars, with value & use cases', mode: 'Board', period: 'Period', language: 'Language', limit: 'Limit',
  enrich: 'Value/Scenes', refresh: 'Refresh', loading: 'Loading…', empty: 'No data', hot: 'Hot', trending: 'Trending', both: 'Both',
  daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', stars: 'Stars', today: 'Today', 'this-week': 'This week', 'this-month': 'This month',
  value: 'Value', scenarios: 'Scenarios', source: 'Source', readme: 'README', fetchFail: 'Fetch failed', force: 'Force refresh', all: 'All',
  count: 'items', loadingHint: 'Fetching GitHub Trending', refreshing: 'Refreshing, the view updates when done',
  emptyTitle: 'No entries for this filter', emptyHint: 'Try another language or period, or raise the limit',
  cacheHint: 'Same filter is cached for 10 minutes', updated: 'Updated', rank: 'Rank', project: 'Repository', starsCol: 'Stars', deltaCol: 'New', langCol: 'Language',
  retry: 'Retry', warnings: 'Notes',
  repo: 'Repository', info: 'Value & use case', heat: 'Heat', newStars: 'New stars', totalStars: 'Total stars',
  top3: 'Top 3', statItems: 'Items', statDelta: 'New stars', statLangs: 'Languages', statEnriched: 'With value',
  periodDaily: 'Last 24h', periodWeekly: 'Last 7 days', periodMonthly: 'Last 30 days', growthShare: 'New-star share',
  back: 'Back to chat', readmeShort: 'README',
};
export function buildTranslate(locale: any): Translate {
  const raw = localeLanguage(locale);
  const dict = String(raw).toLowerCase().startsWith('zh') ? ZH : EN;
  return (key) => dict[key] ?? ZH[key] ?? key;
}

/**
 * 从宿主 locale 服务取当前语言：兼容 LocaleRuntime（getSnapshot().active / getLocale().active）、
 * 旧式 {language} 对象、以及直接给字符串的测试替身。
 */
export function localeLanguage(locale: any): string {
  if (locale == null) return '';
  if (typeof locale === 'string') return locale;
  try {
    const snap = typeof locale.getSnapshot === 'function' ? locale.getSnapshot() : typeof locale.getLocale === 'function' ? locale.getLocale() : null;
    if (snap) return String(snap.active ?? snap.language ?? '');
  } catch { /* 取不到就继续按对象字段读 */ }
  return String(locale.active ?? locale.language ?? locale.locale ?? '');
}
