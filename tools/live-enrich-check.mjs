import { fetchBoards, renderMarkdown } from '../lib/internal.js';
// 真数据验证 enrich：抓少量项目 README 提取价值与场景
const result = await fetchBoards({ mode: 'hot', period: 'daily', limit: 5, force: true, enrich: true });
const items = result.hot?.items ?? [];
console.log('enriched', items.length, 'items');
for (const it of items) {
  console.log('---', it.fullName);
  console.log('  insight:', JSON.stringify(it.insight ?? null));
}
console.log('--- markdown head ---');
console.log(renderMarkdown(result, 5).split('\n').slice(0, 28).join('\n'));
