/** 侧栏图标：上升折线（与 GitHub 趋势的折线相邻但不同色，放它下面）。 */
import { h } from './ui.js';
export function SidebarPanelIcon(props: { size?: number; active?: boolean }): any {
  const size = typeof props.size === 'number' ? props.size : 16;
  return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: props.active ? '#f59e0b' : 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
    h('path', { d: 'M4 18 L10 11 L14 15 L20 7' }),
    h('path', { d: 'M15 7 h5 v5' }),
  );
}
