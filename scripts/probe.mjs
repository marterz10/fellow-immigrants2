import { SOURCES } from '../src/worker.js';
for (const [k, s] of Object.entries(SOURCES)) {
  try {
    const r = await fetch(s.url, { signal: AbortSignal.timeout(10000) });
    const items = r.ok ? s.parse(await r.text()) : [];
    console.log(k, r.status, r.headers.get('content-type'), 'items:', items.length, '|', items[0]?.date, items[0]?.title, '|', new URL(r.url).hostname);
  } catch (e) { console.log(k, 'FAILED', e.message); }
}
