/**
 * Client half 入口：侧栏「GitHub 热榜」面板。
 * 结构：标题条 → 控制条 → 进度条 → 统计卡 → 榜表格（排名 / 项目 / 星标 / 热度 / 语言）。
 * 视觉规范见 styles.ts 顶部注释；数据只来自 host 的 /api/github-hot-trending/board，不碰文件、不碰核心。
 */
import { buildTranslate } from './i18n.js';
import { injectStyles } from './styles.js';
import { getBoard } from './api.js';
import type { BoardResult, TrendItem } from './api.js';
import { SidebarPanelIcon } from './panel-icon.js';
import { languageColor } from './langs.js';
import { Btn, h, React, Select } from './ui.js';

export const PANEL_ID = 'dsh-github-hot-trending';
export const inject = ['slots', 'locale', 'layout'];

interface Slots {
  register: (options: Record<string, unknown>, component: any) => () => void;
  inject: (name: string, factory: () => unknown) => () => void;
}

type T = ReturnType<typeof buildTranslate>;
type List = { items?: TrendItem[]; count?: number };

function fmt(n: number): string { return Number.isFinite(n) ? n.toLocaleString('en-US') : '0'; }

/** 首次加载骨架屏至少停留 450ms，避免快速返回时闪烁。 */
const MIN_SPIN_MS = 450;

/** 返回箭头：16px 线性图标，跟随 currentColor，不引入图标包。 */
function BackIcon(): any {
  return h('svg', { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true' },
    h('path', { d: 'M9.5 3.5 5 8l4.5 4.5', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }),
  );
}
function unitKey(it: TrendItem): string {
  return it.deltaUnit === 'week' ? 'this-week' : it.deltaUnit === 'month' ? 'this-month' : 'today';
}

/** 总量按 1.2k / 3.4M 缩写，保持星标列窄而齐。 */
function fmtCompact(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'k';
  return String(n);
}

function totalStars(it: TrendItem): number {
  const n = Number(String(it.starsText || '').replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(n) || n <= 0) return it.delta || 0;
  return /k/i.test(String(it.starsText)) ? Math.round(n * 1e3) : Math.round(n);
}

function dividerCount(lists: List[]): number {
  let n = 0;
  for (const l of lists) { if ((l.items ?? []).length > 0) n += 1; }
  return Math.max(0, n - 1);
}

function StatCard(props: { label: string; value: string; tone?: string; sub?: string }): any {
  return h('div', { className: 'dshght-stat' },
    h('span', { className: 'dshght-stat-label' }, props.label),
    h('span', { className: 'dshght-stat-value' + (props.tone ? ' dshght-stat-' + props.tone : '') }, props.value),
    props.sub ? h('span', { className: 'dshght-stat-sub' }, props.sub) : null,
  );
}

// 统计卡只放在首个榜单上方：两张榜的概要并排会互相抢注意力，且分享同一批指标。
function statsRow(lists: List[], t: T): any {
  const items = lists.flatMap((l) => l.items ?? []);
  const totalDelta = items.reduce((s, it) => s + (it.delta || 0), 0);
  const totalAll = items.reduce((s, it) => s + totalStars(it), 0);
  const share = totalAll > 0 ? '+' + (totalDelta / totalAll * 100).toFixed(2) + '%' : '';
  const langs = new Set<string>();
  for (const it of items) { if (it.language) langs.add(it.language); }
  const withInsight = items.filter((it) => it.insight?.value || it.insight?.scenarios).length;
  return h('div', { className: 'dshght-stats' },
    h(StatCard, { key: 'c', label: t('statItems'), value: fmt(items.length) }),
    h(StatCard, { key: 'd', label: t('statDelta'), value: '+' + fmt(totalDelta), tone: 'hot', sub: share ? t('growthShare') + ' ' + share : undefined }),
    h(StatCard, { key: 'l', label: t('statLangs'), value: String(langs.size) }),
    h(StatCard, { key: 'e', label: t('statEnriched'), value: withInsight + ' / ' + items.length }),
  );
}

function skeletonRow(i: number): any {
  return h('div', { className: 'dshght-skel-row', key: 'sk' + i },
    h('span', { className: 'dshght-bone', style: { width: '22px', height: '22px', borderRadius: '8px', flex: 'none' } }),
    h('span', { style: { display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, minWidth: 0 } },
      h('span', { className: 'dshght-bone', style: { width: (120 + (i * 37) % 110) + 'px' } }),
      h('span', { className: 'dshght-bone', style: { width: (42 + (i * 23) % 40) + '%' } }),
    ),
    h('span', { className: 'dshght-bone', style: { width: '48px', flex: 'none' } }),
    h('span', { className: 'dshght-bone', style: { width: '84px', height: '6px', flex: 'none' } }),
    h('span', { className: 'dshght-bone', style: { width: '56px', flex: 'none' } }),
  );
}

function skeleton(t: T, elapsed: number): any {
  const rows: any[] = [];
  for (let i = 0; i < 7; i += 1) rows.push(skeletonRow(i));
  return h('div', { className: 'dshght-skel dshght-fadein', key: 'skeleton', 'aria-busy': 'true' },
    h('div', { className: 'dshght-skel-head' },
      h('span', { className: 'dshght-bone', style: { width: '28px' } }),
      h('span', { className: 'dshght-bone', style: { width: '60px' } }),
      h('span', { className: 'dshght-spacer' }),
      h('span', { className: 'dshght-bone', style: { width: '40px' } }),
      h('span', { className: 'dshght-bone', style: { width: '52px' } }),
      h('span', { className: 'dshght-bone', style: { width: '40px' } }),
    ),
    ...rows,
    h('div', { className: 'dshght-status', style: { padding: '12px 16px' } },
      h('span', { className: 'dshght-spin' }), t('loadingHint') + ' … ' + elapsed.toFixed(1) + 's'),
  );
}

function rowView(it: TrendItem, maxDelta: number, sumDelta: number, t: T): any {
  const ins = it.insight;
  const slash = it.fullName.indexOf('/');
  const owner = slash > 0 ? it.fullName.slice(0, slash + 1) : '';
  const repo = slash > 0 ? it.fullName.slice(slash + 1) : it.fullName;
  const rankCls = 'dshght-rank' + (it.rank <= 3 ? ' dshght-rank-top' + it.rank : '');
  const pct = maxDelta > 0 ? Math.max(3, Math.round((it.delta || 0) / maxDelta * 100)) : 0;
  const share = sumDelta > 0 ? ((it.delta || 0) / sumDelta * 100) : 0;
  const total = totalStars(it);
  return h('tr', { key: it.fullName },
    h('td', { className: 'dshght-c-rank' }, h('span', { className: rankCls }, String(it.rank))),
    h('td', { className: 'dshght-c-repo' },
      h('a', { className: 'dshght-repo', href: it.url, target: '_blank', rel: 'noopener noreferrer', title: t('repo') + '：' + it.fullName },
        owner ? h('span', { className: 'dshght-owner' }, owner) : null, h('span', null, repo)),
      it.description ? h('p', { className: 'dshght-desc', title: it.description }, it.description) : null,
      ins && (ins.value || ins.scenarios)
        ? h('div', { className: 'dshght-insight' },
            ins.value ? h('div', null, h('b', null, t('value')), h('span', null, ins.value)) : null,
            ins.scenarios ? h('div', null, h('b', null, t('scenarios')), h('span', null, ins.scenarios)) : null,
            ins.readmeUrl ? h('div', null, h('b', null, t('source')), h('a', { href: ins.readmeUrl, target: '_blank', rel: 'noopener noreferrer' }, t('readme'))) : null,
          )
        : null,
    ),
    h('td', { className: 'dshght-c-stars' },
      h('div', { className: 'dshght-stars', title: t('totalStars') + '：' + fmt(total) }, fmt(total), h('b', null, '★')),
      h('div', { className: 'dshght-delta', title: t('newStars') }, '+' + fmt(it.delta || 0)),
      h('div', { className: 'dshght-heat-meta', style: { justifyContent: 'flex-end' } }, t(unitKey(it))),
    ),
    h('td', { className: 'dshght-c-heat' },
      h('div', { className: 'dshght-heat' },
        h('div', { className: 'dshght-heat-bar', role: 'img', 'aria-label': '+' + fmt(it.delta || 0) },
          h('i', { style: { width: pct + '%' } })),
        h('div', { className: 'dshght-heat-meta' },
          h('span', null, t('heat')),
          h('b', null, share.toFixed(1) + '%')),
      ),
    ),
    h('td', { className: 'dshght-c-lang' },
      it.language
        ? h('span', { className: 'dshght-lang' }, h('i', { className: 'dshght-lang-dot', style: { background: languageColor(it.language) } }), it.language)
        : h('span', { className: 'dshght-lang' }, h('i', { className: 'dshght-lang-dot', style: { background: '#cbd5e1' } }), '—'),
    ),
  );
}

function table(list: List, kind: 'hot' | 'trending', withDivider: boolean, t: T): any {
  const items = list.items ?? [];
  const sumDelta = items.reduce((s, it) => s + (it.delta || 0), 0);
  const maxDelta = items.reduce((m, it) => Math.max(m, it.delta || 0), 0);
  const sub = list.count ?? items.length;
  return h('section', { className: 'dshght-sect', key: kind + '-' + withDivider },
    h('div', { className: 'dshght-sect-head' },
      h('span', { className: 'dshght-badge' + (kind === 'hot' ? ' dshght-badge-hot' : '') }, kind === 'hot' ? t('hot') : t('trending')),
      h('span', null, fmt(sub) + ' ' + t('count')),
      h('span', { className: 'dshght-sect-note' },
        items[0] ? (items[0].deltaUnit === 'week' ? t('periodWeekly') : items[0].deltaUnit === 'month' ? t('periodMonthly') : t('periodDaily')) : '',
      ),
    ),
    h('div', { className: 'dshght-table' },
      h('table', { className: 'dshght-tbl' },
        h('colgroup', null,
          h('col', { className: 'dshght-col-rank' }),
          h('col', null),
          h('col', { className: 'dshght-col-stars' }),
          h('col', { className: 'dshght-col-heat' }),
          h('col', { className: 'dshght-col-lang' }),
        ),
        h('thead', null, h('tr', null,
          h('th', null, t('rank')),
          h('th', null, t('project')),
          h('th', { className: 'dshght-num' }, t('starsCol')),
          h('th', null, t('heat') + ' / ' + t('growthShare')),
          h('th', null, t('langCol')),
        )),
        h('tbody', null, ...items.map((it) => rowView(it, maxDelta, sumDelta, t))),
      ),
    ),
  );
}

function BoardView({ t, back }: { t: T; back: any }): any {
  const [mode, setMode] = React.useState('hot');
  const [period, setPeriod] = React.useState('daily');
  const [language, setLanguage] = React.useState('');
  const [limit, setLimit] = React.useState('20');
  const [enrich, setEnrich] = React.useState(true);
  const [data, setData] = React.useState<BoardResult | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [tick, setTick] = React.useState(0);
  const [elapsed, setElapsed] = React.useState(0);

  React.useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true); setError(''); setElapsed(0);
    const startedAt = Date.now();
    // 计时器让「正在拉」变成肉眼可见的事实，而不是一句静态文字。
    const timer = setInterval(() => { setElapsed(Math.round((Date.now() - startedAt) / 100) / 10); }, 100);
    getBoard({ mode, period, language, limit: Math.min(100, Math.max(1, Number(limit) || 20)), enrich, force: tick > 0 }, ctrl.signal)
      .then((res) => { setData(res); })
      .catch((e: any) => { if (e?.name !== 'AbortError') setError(e?.message || t('fetchFail')); })
      // 最小骨架展示时长：数据从缓存瞬间返回时也不会「闪一下就没有」，加载动画才看得见。
      .finally(() => {
        clearInterval(timer);
        const wait = Math.max(0, MIN_SPIN_MS - (Date.now() - startedAt));
        setTimeout(() => { if (!ctrl.signal.aborted) setLoading(false); }, wait);
      });
    return () => { clearInterval(timer); ctrl.abort(); };
  }, [mode, period, language, limit, enrich, tick]);

  const refresh = (): void => { setTick((v: number) => v + 1); };
  const lists: Array<{ key: 'hot' | 'trending'; list: List }> = [];
  if (data?.hot) lists.push({ key: 'hot', list: data.hot });
  if (data?.trending) lists.push({ key: 'trending', list: data.trending });
  const shown = lists.filter((l) => (l.list.items ?? []).length > 0);
  const hasRows = shown.length > 0;
  const firstLoad = loading && data === null;
  // 只在「正在拉且没有新数据落到本地」时淡出；请求已完成只等骨架最短时长的话保持清晰，免得截图/肉眼看到半透明。
  const dim = loading && data === null;
  const stamp = data?.fetchedAt ? new Date(data.fetchedAt) : null;
  const periodLabel = period === 'weekly' ? t('periodWeekly') : period === 'monthly' ? t('periodMonthly') : t('periodDaily');

  return h('div', { className: 'dshght-root' },
    h('div', { className: 'dshght-head' },
      h('div', { className: 'dshght-head-main' },
        h('span', { className: 'dshght-title' }, t('title')),
        h('span', { className: 'dshght-sub' }, t('subtitle')),
      ),
      h('div', { className: 'dshght-head-aside' },
        h('span', { className: 'dshght-stamp' },
          periodLabel,
          stamp ? ' · ' + t('updated') + ' ' + stamp.toLocaleTimeString() : '',
          ' · ' + t('cacheHint')),
        back,
      ),
    ),
    h('div', { className: 'dshght-controls' },
      h('div', { className: 'dshght-field' }, h('span', { className: 'dshght-tiles' },
        ...[{ value: 'hot', label: t('hot') }, { value: 'trending', label: t('trending') }, { value: 'both', label: t('both') }].map((o) =>
          h('button', { key: o.value, type: 'button', className: 'dshght-tile' + (mode === o.value ? ' dshght-tile-on' : ''), onClick: () => setMode(o.value) }, o.label)),
      )),
      h('div', { className: 'dshght-field' }, h('span', { className: 'dshght-field-label' }, t('period')),
        h(Select, { value: period, onChange: setPeriod, options: [
          { value: 'daily', label: t('daily') }, { value: 'weekly', label: t('weekly') }, { value: 'monthly', label: t('monthly') },
        ] })),
      h('div', { className: 'dshght-field' }, h('span', { className: 'dshght-field-label' }, t('language')),
        h('input', { className: 'dshght-input', value: language, placeholder: t('all'), style: { width: '104px' }, onChange: (e: any) => setLanguage(e.target.value.trim()) })),
      h('div', { className: 'dshght-field' }, h('span', { className: 'dshght-field-label' }, t('limit')),
        h('input', { className: 'dshght-input', value: limit, type: 'number', min: 1, max: 100, style: { width: '64px' }, onChange: (e: any) => setLimit(e.target.value) })),
      h('div', { className: 'dshght-field' },
        h(Btn, { onClick: () => setEnrich((v: boolean) => !v), variant: 'ghost', small: true, title: t('enrich') },
          (enrich ? '☑ ' : '☐ ') + t('enrich'))),
      h('span', { className: 'dshght-spacer' }),
      h(Btn, { onClick: refresh, variant: 'primary', disabled: loading, title: t('force') },
        loading ? h('span', { className: 'dshght-spin' }) : null,
        h('span', null, loading ? t('refreshing') : t('refresh'))),
    ),
    loading ? h('div', { className: 'dshght-progress', role: 'progressbar', 'aria-label': t('loading') }) : null,
    firstLoad
      ? h('div', { className: 'dshght-tablewrap' }, skeleton(t, elapsed))
      : h('div', { className: 'dshght-tablewrap' + (dim ? ' dshght-fading' : ''), key: 'board' },
          loading ? h('div', { className: 'dshght-status' }, h('span', { className: 'dshght-spin' }), t('refreshing') + ' … ' + elapsed.toFixed(1) + 's') : null,
          error ? h('div', { className: 'dshght-err' },
            h('span', null, t('fetchFail') + '：' + error),
            h('span', { className: 'dshght-spacer' }),
            h(Btn, { onClick: refresh, small: true }, t('retry'))) : null,
          !error && data && !hasRows
            ? h('div', { className: 'dshght-msg' }, h('span', { className: 'dshght-msg-title' }, t('emptyTitle')), h('span', null, t('emptyHint')))
            : null,
          hasRows ? h('div', { className: 'dshght-fadein', key: 'stats' }, statsRow(shown.map((l) => l.list), t)) : null,
          ...shown.map((l) => h('div', { key: l.key + '-wrap', className: 'dshght-fadein' }, table(l.list, l.key, false, t))),
          data?.warnings && data.warnings.length > 0
            ? h('ul', { className: 'dshght-warn' }, h('li', null, t('warnings')), ...data.warnings.map((w, i) => h('li', { key: 'w' + i }, w)))
            : null,
        ),
  );
}

export function apply(ctx: any): void {
  const slots = ctx.get?.('slots') as Slots | undefined;
  if (!slots || typeof slots.register !== 'function') return;
  // 文案与语言都要跟随宿主 locale 变化：ctx.locale 的 getSnapshot()/subscribe() 是快照源，
  // 语言在设置里切换后（locale/change），面板与侧栏标题都要立刻重新取字典。
  const locale = () => ctx.get?.('locale');
  const useLang = typeof React.useSyncExternalStore === 'function'
    ? (): number => React.useSyncExternalStore(
        (cb: () => void) => { const svc = locale(); return svc && typeof svc.subscribe === 'function' ? svc.subscribe(cb) : () => {}; },
        () => { const svc = locale(); return svc && typeof svc.getSnapshot === 'function' ? svc.getSnapshot().revision : 0; },
        // 第三个参数是 SSG/静态渲染必需的 getServerSnapshot；省略时 react-dom/server 会直接抛错。
        () => 0,
      )
    : (): number => 0;
  const readT = (): T => buildTranslate(locale());
  const disposeStyles = injectStyles();
  const disposers: Array<() => void> = [];

  // 宿主 layout 服务：selectPanel(null) 即回到对话主区（ui-layout 的 AppFrame 在 activePanelId 为空时渲染 conversation）。
  function leavePanel(): void {
    const layout = ctx.get?.('layout');
    if (layout && typeof layout.selectPanel === 'function') {
      try { layout.selectPanel(null); } catch { /* selectPanel 抛错（面板未注册）时保持当前页，不误关用户正在看的内容 */ }
    }
  }
  // 有路可走才出按钮：宿主没提供 layout 服务时干脆不显示，避免出现点了没反应的死按钮。
  const hasLayout = (): boolean => {
    const layout = ctx.get?.('layout');
    return Boolean(layout) && typeof layout.selectPanel === 'function';
  };

  /**
   * 面板外壳：只负责「语言 / 返回对话」顶栏与主体。
   * 宿主切语言时只重渲染这一层；主体在模块作用域，切换语言不会重置用户选的条件与已拉到的数据。
   */
  function PanelView(): any {
    useLang();
    const t = readT();
    const back = hasLayout()
      ? h('button', { type: 'button', className: 'dshght-back', title: t('back'), 'aria-label': t('back'), onClick: leavePanel },
          h(BackIcon, null), h('span', null, t('back')))
      : null;
    return h(BoardView, { t, back });
  }
  disposers.push(
    slots.inject('main', () => {
      const disposeMain = slots.register({ name: 'main', key: PANEL_ID }, PanelView);
      // order 41 -> 紧跟在「GitHub 趋势」(40) 下面
      const disposeEntry = slots.inject('sidebar.panellist', () =>
        slots.register(
          // label 接受字符串或返回字符串的函数（ui-slots 的 resolveSlotLabel 两者都认）；
          // 函数读最新的 t，宿主切语言后会重新计算侧栏标题。
          { name: 'sidebar.panellist', id: PANEL_ID, order: 41, label: () => readT()('title') },
          SidebarPanelIcon,
        ),
      );
      return [disposeMain, disposeEntry];
    }),
  );

  if (typeof ctx.effect === 'function') {
    ctx.effect(() => () => { for (const d of disposers.splice(0)) { try { d(); } catch {} } disposeStyles(); }, 'dsh-github-hot-trending:client');
  }
}

export function Main(): any { return null; }
