import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseTrendingHtml, toHotList, extractInsight } from '../lib/internal.js';

const fixture = `<article class="Box-row">
<h2 class="h3 lh-condensed"><a href="/foo/alpha" class="Link">foo / alpha</a></h2>
<p class="col-9 color-fg-muted my-1 tmp-pr-4">Alpha desc</p>
<span itemprop="programmingLanguage">TypeScript</span>
<a href="/foo/alpha/stargazers"></svg>1,000</a>
<span>500 stars today</span></article>
<article class="Box-row">
<h2 class="h3 lh-condensed"><a href="/bar/beta" class="Link">bar / beta</a></h2>
<p class="col-9 color-fg-muted my-1 tmp-pr-4">Beta desc</p>
<a href="/bar/beta/stargazers"></svg>200</a>
<span>900 stars today</span></article>`;

test('parseTrendingHtml extracts fields', () => {
  const items = parseTrendingHtml(fixture, 25);
  assert.equal(items.length, 2);
  assert.equal(items[0].fullName, 'foo/alpha');
  assert.equal(items[0].stars, 1000);
  assert.equal(items[0].delta, 500);
  assert.equal(items[0].deltaUnit, 'today');
  assert.equal(items[0].language, 'TypeScript');
  assert.equal(items[1].description, 'Beta desc');
});


test('extractInsight prefers Why/Features and Use cases sections', () => {
  const readme = ['# Demo', '', 'Intro line that is long enough to be prose here.', '', '## Why', 'It saves context and tokens for agents.', '', '## Use Cases', 'Use it when running many CLI tools daily.', ''].join('\n');
  const item = { rank: 1, owner: 'a', repo: 'b', fullName: 'a/b', url: 'u', description: 'd', language: '', stars: 1, starsText: '1', delta: 1, deltaLabel: '', deltaUnit: 'today', builtBy: [] };
  const insight = extractInsight(readme, item, 'readme-url');
  assert.match(insight.value, /saves context/);
  assert.match(insight.scenarios, /running many CLI tools/);
  assert.equal(insight.source, 'readme');
  assert.equal(insight.readmeUrl, 'readme-url');
});
test('toHotList sorts by delta', () => {
  const items = parseTrendingHtml(fixture, 25);
  const hot = toHotList({ period: 'daily', label: '日榜', url: 'u', fetchedAt: 't', fromCache: false, count: 2, items }, 2);
  assert.equal(hot.items[0].fullName, 'bar/beta');
  assert.equal(hot.items[1].fullName, 'foo/alpha');
});
