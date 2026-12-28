import test from 'node:test'; import assert from 'node:assert/strict';
import { match, search, hit, SEED } from '../public/core.js';
import { parseRSS, parseFR, safeUrl, refresh, snapshot } from '../src/worker.js';
const kv = () => { const m = new Map(); return { get: async k => m.has(k) ? JSON.parse(m.get(k)) : null, put: async (k, v) => m.set(k, v) }; };
const rss = '<rss><channel><item><title>Work permit update</title><link>https://www.uscis.gov/a</link><pubDate>Thu, 17 Dec 2026 15:00:00 GMT</pubDate></item></channel></rss>';
test('aliases', () => { for (const q of ['N400', 'N 400', 'n-400', 'naturalización']) assert.ok(search(q).some(x => x[0] === 'citizenship'), q); });
test('no collisions', () => {
  assert.equal(hit('Form I-821D renewal', 'tps'), null);
  assert.equal(hit('U.S. Citizenship and Immigration Services notice', 'citizenship'), null);
  assert.equal(hit('Already read the application', 'work'), null);
});
test('ANY and ALL', () => { const i = { title: 'EAD for asylum applicants' }; assert.ok(match(i, ['pending', 'work'], true)); assert.ok(!match(SEED[0], ['pending', 'work'])); });
test('RSS and FR parsing', () => {
  assert.equal(parseRSS(rss).length, 1);
  for (const bad of ['<html></html>', '<rss><channel>', '<!DOCTYPE x><rss></rss>']) assert.throws(() => parseRSS(bad));
  assert.throws(() => parseFR('{"results":[{"agencies":[{"slug":"epa"}]}]}', true));
  assert.equal(safeUrl('https://uscis.gov.evil.com', 'uscis.gov'), null);
  assert.equal(safeUrl('https://a@uscis.gov', 'uscis.gov'), null);
});
test('429 and 304 keep data', async () => {
  const env = { FEED: kv() };
  await refresh('uscis', env, async () => new Response(rss));
  const a = await refresh('uscis', env, async () => new Response(null, { status: 304 }));
  assert.equal(a.items.length, 1);
  const b = await refresh('uscis', env, async () => new Response('', { status: 429 }));
  assert.equal(b.items.length, 1); assert.ok(b.retryAt);
});
test('before first cron and without KV', async () => {
  assert.equal((await snapshot({ FEED: kv() })).sources[0].status, 'waiting');
  assert.equal((await snapshot({})).sources[0].status, 'unavailable');
});
