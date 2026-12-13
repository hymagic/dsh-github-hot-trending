import { fetchBoards, renderMarkdown } from '../lib/internal.js';
const result = await fetchBoards({ mode: 'both', period: 'daily', limit: 10, force: true });
console.log('fetchedAt', result.fetchedAt, 'mode', result.mode);
console.log('trending count', result.trending?.count);
console.log('top5 trending:', result.trending?.items.slice(0,5).map(i => i.fullName + ' ⭐'+i.stars+' +'+i.delta+' '+i.deltaUnit).join(' | '));
console.log('hot count', result.hot?.count);
console.log('top5 hot:', result.hot?.items.slice(0,5).map(i => i.fullName + ' +'+i.delta).join(' | '));
console.log('--- markdown head ---');
console.log(renderMarkdown(result, 10).split('\n').slice(0, 20).join('\n'));
