/** 客户端与宿主的唯一接触点：只拿 react；组件用 h() 手写，避免 jsx runtime 依赖。 */
import React from 'react';
export const h: any = React.createElement;
export { React };
export interface ChildrenProps { children?: any; [key: string]: any; }
export function Root(props: ChildrenProps): any { return h('div', { className: 'dshght-root' }, props.children); }
export function Btn(props: ChildrenProps & { onClick?: () => void; variant?: 'primary' | 'ghost'; small?: boolean; disabled?: boolean; title?: string }): any {
  const cls = ['dshght-btn' + (props.variant === 'primary' ? ' dshght-btn-primary' : '') + (props.small === true ? ' dshght-btn-sm' : '')].join(' ');
  return h('button', { type: 'button', className: cls, onClick: props.onClick, disabled: props.disabled === true, title: props.title }, props.children);
}
export function Select(props: ChildrenProps & { value?: string; onChange?: (v: string) => void; options: Array<{ value: string; label: string }> }): any {
  return h('select', { className: 'dshght-select', value: props.value, onChange: (e: any) => props.onChange?.(e.target.value) },
    props.options.map((o) => h('option', { key: o.value, value: o.value }, o.label)));
}
