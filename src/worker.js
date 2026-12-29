import { XMLParser, XMLValidator } from 'fast-xml-parser';
const FR = 'https://www.federalregister.gov/api/v1/documents.json';
const AGENCIES = ['u-s-citizenship-and-immigration-services', 'executive-office-for-immigration-review'];
const IMM = /\b(immigra|visas?\b|asylum|refugee|noncitizen|nonimmigrant|naturaliz|alien|protected status|employment authorization|adjustment of status)/i;
export const today = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(d);
export function safeUrl(u, host) {
  try { const x = new URL(u); return x.protocol === 'https:' && !x.username && !x.password && (x.hostname === host || x.hostname.endsWith('.' + host)) ? x.href : null; } catch { return null; }
}
const clean = s => String(s ?? '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
// Whole text or nothing: a cut excerpt could drop a condition or a "not".
const excerpt = s => { const t = clean(s); return t.length <= 3000 && /[.!?]$/.test(t) ? t : ''; };
const valid = i => i.title && i.url && /^\d{4}-\d\d-\d\d$/.test(i.date) && i.date <= today();

export function parseFR(text, byAgency) {
  const j = JSON.parse(text);
  if (j.count === 0) return [];
  if (!Array.isArray(j.results)) throw Error('Unexpected response shape');
  const rows = j.results.filter(r => byAgency ? r.agencies?.some(a => AGENCIES.includes(a.slug)) : IMM.test(`${r.title} ${r.abstract}`));
  if (byAgency && j.results.length && !rows.length) throw Error('Agency filter not applied');
  const kinds = { 'Proposed Rule': 'Proposed rule', Rule: 'Published rule', Notice: 'Notice' };
  return rows.map(r => ({ id: 'fr:' + r.document_number, source: 'Federal Register', kind: kinds[r.type] || 'Document', title: clean(r.title), excerpt: excerpt(r.abstract), date: r.publication_date, url: safeUrl(r.html_url, 'federalregister.gov') })).filter(valid);
}
export function parseRSS(xml) {
  if (/<!DOCTYPE|<!ENTITY/i.test(xml) || !/<rss[\s>]/.test(xml) || XMLValidator.validate(xml) !== true) throw Error('Not valid RSS');
  const list = [new XMLParser({ parseTagValue: false }).parse(xml).rss?.channel?.item ?? []].flat();
  const out = list.map(x => { const us = String(x.pubDate).match(/(\d\d)\/(\d\d)\/(\d{4})/); const d = new Date(us ? `${us[3]}-${us[1]}-${us[2]}T12:00:00Z` : x.pubDate); const url = safeUrl(String(x.link).replace(/^http:/, 'https:'), 'uscis.gov');
    return { id: 'uscis:' + url, source: 'USCIS', kind: 'USCIS announcement', title: clean(x.title), excerpt: excerpt(x.description), date: isNaN(d) ? '' : today(d), url }; }).filter(valid);
  if (list.length && !out.length) throw Error('Feed had no readable items');
  return out;
}
const q = extra => FR + '?' + new URLSearchParams([['order', 'newest'], ['per_page', '15'], ...['title', 'abstract', 'type', 'publication_date', 'html_url', 'document_number', 'agencies'].map(f => ['fields[]', f]), ...extra]);
export const SOURCES = {
  fr: { name: 'Federal Register (USCIS and EOIR)', host: 'federalregister.gov', url: q(AGENCIES.map(a => ['conditions[agencies][]', a])), parse: t => parseFR(t, true) },
  uscis: { name: 'USCIS newsroom', host: 'uscis.gov', url: 'https://www.uscis.gov/news/rss-feed/59144', parse: parseRSS },
  frterm: { name: 'Federal Register (immigration search)', host: 'federalregister.gov', url: q([['conditions[term]', 'immigration']]), parse: t => parseFR(t, false) }
};
for (const [k, term] of [['asylum', 'asylum'], ['work permits', '"employment authorization"'], ['citizenship', 'naturalization'], ['TPS', '"temporary protected status"'], ['green cards', '"adjustment of status"'], ['visas', '"immigrant visa"']])
  SOURCES['fr-' + k.replace(' ', '-')] = { name: 'Federal Register: ' + k, host: 'federalregister.gov', url: q([['conditions[term]', term]]), parse: t => parseFR(t, false) };
export async function refresh(key, env, fetcher = fetch, now = Date.now()) {
  if (!env.FEED) return;
  const s = SOURCES[key], prev = (await env.FEED.get('s:' + key, 'json')) || { items: [] };
  if (prev.retryAt > now) return prev;
  const next = { ...prev, lastAttemptAt: new Date(now).toISOString() };
  try {
    const headers = { 'User-Agent': 'FellowImmigrants/1.0 (independent news reader)' };
    if (prev.v === 2 && prev.etag) headers['If-None-Match'] = prev.etag;
    if (prev.v === 2 && prev.modified) headers['If-Modified-Since'] = prev.modified;
    const res = await fetcher(s.url, { headers, signal: AbortSignal.timeout(10000) });
    if (res.url && !safeUrl(res.url, s.host)) throw Error('Unexpected redirect');
    if (!(res.status === 304 && prev.v === 2 && prev.items.length)) {
      if (!res.ok) { const wait = Number(res.headers.get('retry-after')) || (res.status === 429 ? 3600 : 1500); next.retryAt = now + wait * 1000; throw Error('HTTP ' + res.status); }
      const body = await res.text();
      if (body.length > 1500000) throw Error('Response too large');
      const items = s.parse(body);
      if (!items.length && prev.items.length) throw Error('Empty result; kept earlier items');
      next.items = [...new Map([...prev.items, ...items].map(i => [i.id, i])).values()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 40);
      next.v = 2; next.etag = res.headers.get('etag'); next.modified = res.headers.get('last-modified');
    }
    next.lastSuccessAt = next.lastAttemptAt; delete next.error; delete next.retryAt;
  } catch (e) { next.error = String(e.message).slice(0, 80); }
  await env.FEED.put('s:' + key, JSON.stringify(next));
  return next;
}
export async function snapshot(env, now = Date.now()) {
  const items = new Map(), sources = [];
  for (const [key, s] of Object.entries(SOURCES)) {
    let d = null, broken = !env.FEED;
    try { d = await env.FEED?.get('s:' + key, 'json'); } catch { broken = true; }
    d?.items.slice(0, 12).forEach(i => items.set(i.url, i));
    const age = d?.lastSuccessAt ? now - Date.parse(d.lastSuccessAt) : null;
    const status = broken ? 'unavailable' : !d ? 'waiting' : age === null ? 'unavailable' : d.error || age > 5400000 ? 'delayed' : 'ok';
    sources.push({ key, name: s.name, status, lastAttemptAt: d?.lastAttemptAt || null, lastSuccessAt: d?.lastSuccessAt || null, latest: d?.items[0]?.date || null, count: d?.items.length || 0, error: d?.error || null });
  }
  return { generatedAt: new Date(now).toISOString(), sources, items: [...items.values()].sort((a, b) => b.date.localeCompare(a.date)) };
}
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=60', 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'", 'referrer-policy': 'no-referrer' } });
export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname;
    if (!path.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (req.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
    if (path === '/api/feed') return json(await snapshot(env));
    if (path === '/api/health') { const { generatedAt, sources } = await snapshot(env); return json({ generatedAt, kv: !!env.FEED, sources }); }
    return json({ error: 'Not found' }, 404);
  },
  async scheduled(c, env, ctx) {
    const keys = Object.keys(SOURCES), key = keys[Math.floor(c.scheduledTime / 300000) % keys.length];
    if (key) ctx.waitUntil(refresh(key, env));
  }
};
