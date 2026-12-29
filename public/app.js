import { TOPICS, SEED, match } from './core.js';
import { GUIDES } from './guides.js';
import { HELP } from './help.js';
const ICONS = { asylum: '🕊️', work: '💼', citizenship: '🗽', greencard: '🪪', family: '🏠', tps: '🛡️', daca: '🎓', visas: '✈️' };
const S = {
  en: { hero: 'Know your rights. Know your next step.', free: 'Free legal help', call: 'NYC: call 800-354-0365', nat: 'Find help nationwide', cases: 'Your case', today: 'Just published', wa: 'Send on WhatsApp', print: 'Print', old: 'This page has not been reviewed in over 30 days. Confirm everything.', warn: '⚠️ What changed and watch out', steps: '✅ What you can do', fees: 'Fees', time: 'Timing', links: 'Official links and sources', news: 'Latest news', asof: 'Checked Dec 28, 2026. Rules change fast: confirm before you file.', pick: 'What is your case?', all: 'All news', more: 'More cases', back: '← Back', none: 'No news for this case right now.', read: 'Read the original (English)', noText: 'No summary provided. Open the original for details.', archive: 'Archive', checked: 'Last checked: ', some: 'Some sources are not loading, so news may be missing.', wait: 'Waiting for the first automatic check.', offline: 'Could not load new stories. Showing the archive.', status: 'Check your case status', scams: 'Avoid scams', bulletin: 'Visa Bulletin, January 2027', legal: 'Independent. Not the government. Not legal advice.' },
  es: { hero: 'Conoce tus derechos. Conoce tu próximo paso.', free: 'Ayuda legal gratis', call: 'NYC: llama al 800-354-0365', nat: 'Buscar ayuda en el país', cases: 'Tu caso', today: 'Recién publicado', wa: 'Enviar por WhatsApp', print: 'Imprimir', old: 'Esta página no se revisa hace más de 30 días. Confirma todo.', warn: '⚠️ Cambios y alertas', steps: '✅ Qué puedes hacer', fees: 'Costos', time: 'Tiempos', links: 'Enlaces y fuentes', news: 'Últimas noticias', asof: 'Revisado el 28 dic 2026. Las reglas cambian: confirma antes de presentar.', pick: '¿Cuál es tu caso?', all: 'Todas las noticias', more: 'Más casos', back: '← Volver', none: 'No hay noticias sobre este caso por ahora.', read: 'Leer el original (en inglés)', noText: 'No hay resumen. Abre el original para ver los detalles.', archive: 'Archivo', checked: 'Última revisión: ', some: 'Algunas fuentes no cargan; pueden faltar noticias.', wait: 'Esperando la primera revisión automática.', offline: 'No se pudieron cargar noticias nuevas. Se muestra el archivo.', status: 'Consulta el estado de tu caso', scams: 'Evita estafas', bulletin: 'Boletín de Visas, enero de 2027', legal: 'Independiente. No es el Gobierno ni asesoría legal.' }
};
const KINDS = { 'USCIS announcement': 'Anuncio', Notice: 'Aviso', 'Proposed rule': 'Norma propuesta', 'Published rule': 'Norma publicada', Document: 'Documento' };
const MAIN = Object.keys(GUIDES);
let lang = 'en'; try { lang = localStorage.getItem('fi-lang') === 'es' ? 'es' : 'en'; } catch {}
let cat = null, sec = 'steps', data = null, failed = false, open = null;
const $ = id => document.getElementById(id), t = k => S[lang][k];
const h = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(Boolean)); return e; };
const btn = (textContent, onclick, className = '') => h('button', { type: 'button', textContent, onclick, className });
const link = (textContent, href) => h('a', { textContent, href, target: '_blank', rel: 'noopener noreferrer' });
const name = id => TOPICS.find(x => x[0] === id)[lang === 'en' ? 1 : 2];
const day = d => new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(d + 'T12:00:00Z'));
const go = id => { history.pushState({ cat: id }, ''); cat = id; open = null; sec = 'steps'; render(); scrollTo(0, 0); };
function stories() {
  const m = new Map((data?.items || []).map(i => [i.id, i]));
  SEED.forEach(s => m.set(s.id, { ...m.get(s.id), ...s, archive: !m.has(s.id) }));
  const list = [...m.values()].sort((a, b) => b.date.localeCompare(a.date));
  return cat === 'all' ? list : list.map(i => ({ ...i, m: match(i, [cat]) })).filter(i => i.m).sort((a, b) => b.m.direct - a.m.direct);
}
function story(i) {
  const es = lang === 'es', title = (es && i.es) || i.title, text = (es && i.excerptEs) || i.excerpt;
  const d = h('details', { name: 'story', open: open === i.id },
    h('summary', {}, h('span', { textContent: title }), h('small', { textContent: [i.source, es ? KINDS[i.kind] || i.kind : i.kind, day(i.date), i.archive && t('archive')].filter(Boolean).join(' · ') })),
    h('p', { textContent: text || t('noText') }), h('p', {}, link(t('read'), i.url)));
  d.ontoggle = () => { if (d.open) open = i.id; else if (open === i.id) open = null; };
  return d;
}
const stale = () => Date.now() - Date.parse('2026-12-28') > 30 * 864e5 && h('p', { className: 'alert', textContent: t('old') });
const share = title => h('p', {}, Object.assign(link(t('wa'), 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + location.origin + '/#' + cat)), { className: 'wa' }));
function home() {
  const tile = (id, text) => btn(HELP[id].icon + ' ' + text, () => go(id), 'tile ' + id);
  cat = 'all'; const latest = stories().slice(0, 3); cat = null;
  return [h('section', { className: 'hero' }, h('h1', { textContent: t('hero') }), h('div', { className: 'help' }, ...Object.keys(HELP).map(id => tile(id, HELP[id][lang][0])))),
    h('section', { className: 'free' }, h('h2', { textContent: t('free') }), h('a', { href: 'tel:8003540365', textContent: t('call') }), link(t('nat'), 'https://www.immigrationadvocates.org/legaldirectory/')),
    h('h2', { textContent: t('cases') }), h('div', { className: 'grid' }, ...MAIN.map(id => btn(ICONS[id] + ' ' + name(id), () => go(id))), btn(t('all'), () => go('all'), 'wide')),
    latest.length && h('h2', { textContent: t('today') }), ...latest.map(story)];
}
function guide() {
  const g = GUIDES[cat], news = stories();
  const part = (key, ...kids) => { const d = h('details', { name: 'sec', className: 'sec', open: sec === key }, h('summary', { textContent: t(key) }), ...kids); d.ontoggle = () => { if (d.open) sec = key; else if (sec === key) sec = null; }; return d; };
  return [h('small', { textContent: t('asof') }), stale(), share(name(cat)),
    ...[['steps', 1], ['warn', 0], ['fees', 2], ['time', 3]].map(([k, n]) => part(k, h(k === 'steps' ? 'ol' : 'ul', {}, ...g[lang][n].split('|').map(x => h('li', { textContent: x }))))),
    part('news', ...(news.length ? news.slice(0, 10).map(story) : [h('p', { textContent: t('none') })])),
    part('links', ...g.src.map(([label, url]) => h('p', {}, link(label, url))))];
}
function render() {
  document.documentElement.lang = lang;
  $('lang').textContent = lang === 'en' ? 'Español' : 'English';
  let view;
  if (!cat) view = home();
  else if (HELP[cat]) { const [title, items] = HELP[cat][lang]; view = [btn(t('back'), () => history.back(), 'plain'), h('h1', { textContent: title }), stale(), share(title), h('ol', { className: 'steps' }, ...items.split('|').map(x => h('li', { textContent: x }))), h('p', {}, link(...HELP[cat].link)), btn(t('print'), () => print())]; }
  else if (0) view = [h('h1', { textContent: t('pick') }), h('div', { className: 'grid' },
    ...MAIN.map(id => btn(name(id), () => go(id))),
    btn(t('all'), () => go('all'), 'wide'))];
  else {
    view = [btn(t('back'), () => history.back(), 'plain'), h('h1', { textContent: cat === 'all' ? t('all') : name(cat) }),
      ...(GUIDES[cat] ? guide() : stories().slice(0, 20).map(story))];
  }
  $('app').replaceChildren(...view.filter(Boolean));
  const src = data?.sources || [], checked = src.map(s => s.lastSuccessAt).filter(Boolean).sort().pop();
  const warn = failed ? 'offline' : src.length && src.every(s => s.status === 'waiting') ? 'wait' : src.some(s => s.status === 'delayed' || s.status === 'unavailable') ? 'some' : null;
  $('foot').replaceChildren(...[warn && h('p', { textContent: t(warn) }), checked && h('p', { textContent: t('checked') + new Date(checked).toLocaleString(lang === 'en' ? 'en-US' : 'es-US', { timeZone: 'America/New_York' }) }),
    h('p', {}, link(t('status'), 'https://www.uscis.gov/case-status-redirect'), ' · ', link(t('scams'), 'https://www.uscis.gov/avoidscams')), h('p', { textContent: t('legal') })].filter(Boolean));
}
async function load() {
  try { const r = await fetch('/api/feed', { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw Error(); data = await r.json(); failed = false; } catch { failed = true; }
  render();
}
$('lang').onclick = () => { lang = lang === 'en' ? 'es' : 'en'; try { localStorage.setItem('fi-lang', lang); } catch {} render(); };
onpopstate = e => { cat = e.state?.cat ?? null; open = null; render(); };
const deep = location.hash.slice(1);
cat = history.state?.cat ?? null;
if (GUIDES[deep] || HELP[deep]) { history.replaceState(null, '', location.pathname); history.pushState({ cat: deep }, ''); cat = deep; }
render(); load();
setInterval(() => document.visibilityState === 'visible' && load(), 300000);
