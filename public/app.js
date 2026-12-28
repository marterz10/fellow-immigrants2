import { TOPICS, SUBS, EXTRA, SEED, match, search } from './core.js';
const S = {
 en: { indep:'Independent', tag:'U.S. immigration news in plain language.', short:'Independent service. Not the government. Not legal advice.', find:'Find your topic', hint:'Asylum, N-400, work permit…', noform:'I don’t know my form number: use everyday words, like “work permit” or “citizenship”.', apply:'Apply', all:'All news', mine:'My topics', top:'Top', latest:'Latest', news:'News', topics:'Topics', saved:'Saved', sources:'Sources', about:'Updates about ', clear:'Clear all', matchAll:'Matches all', related:'Related coverage', none:'No matching updates in the sources we checked.', partial:'Some sources are delayed or unavailable, so coverage is partial.', waiting:'Automatic checks have not run yet. Showing archived items.', offline:'Could not load live news. Showing archived items.', archive:'From the archive', read:'Read original', more:'Details', why:'Why this appears: ', pub:'Published ', general:'General news. This page cannot tell how it affects your case. Current legal effect not verified.', save:'Save', savedOn:'Saved ✓', share:'Share', copied:'Link copied', fresh:'Show new stories', remember:'Remember topics and saved items on this device (others who use it can see them)', wipe:'Clear this device', checked:'Last successful check: ', latestItem:'Latest item: ', never:'never', ok:'Automatic', wait:'Waiting for first check', delayed:'Delayed', unavailable:'Unavailable', link:'Link only', tools:'Official case tools', bulletin:'Visa Bulletin for January 2027', emptySaved:'Nothing saved yet.', older:'Show older items', every:'Checks scheduled about every 30 minutes. Not real-time.',
  legal:'Independent news project. Not affiliated with the U.S. government. General information only. This is not legal advice. This site cannot check your case or determine your eligibility.' },
 es: { indep:'Independiente', tag:'Noticias de inmigración de EE. UU. en palabras sencillas.', short:'Servicio independiente. No es el Gobierno ni asesoría legal.', find:'Busca tu tema', hint:'Asilo, N-400, permiso de trabajo…', noform:'No sé el número de mi formulario: usa palabras comunes, como “permiso de trabajo” o “ciudadanía”.', apply:'Aplicar', all:'Todas', mine:'Mis temas', top:'Destacadas', latest:'Recientes', news:'Noticias', topics:'Temas', saved:'Guardadas', sources:'Fuentes', about:'Novedades sobre ', clear:'Borrar todo', matchAll:'Coincide con todos', related:'Cobertura relacionada', none:'No hay novedades sobre esto en las fuentes revisadas.', partial:'Algunas fuentes están retrasadas o no disponibles; la cobertura es parcial.', waiting:'Las revisiones automáticas aún no se han hecho. Se muestran notas de archivo.', offline:'No se pudieron cargar las noticias. Se muestran notas de archivo.', archive:'Del archivo', read:'Leer el original', more:'Detalles', why:'Por qué aparece: ', pub:'Publicado el ', general:'Noticia general. Esta página no puede saber cómo afecta tu caso. No se verificó el efecto legal actual.', save:'Guardar', savedOn:'Guardada ✓', share:'Compartir', copied:'Enlace copiado', fresh:'Ver noticias nuevas', remember:'Recordar temas y guardados en este dispositivo (quien lo use podrá verlos)', wipe:'Borrar datos de este dispositivo', checked:'Última revisión exitosa: ', latestItem:'Publicación más reciente: ', never:'nunca', ok:'Automática', wait:'Esperando la primera revisión', delayed:'Retrasada', unavailable:'No disponible', link:'Solo enlace', tools:'Herramientas oficiales', bulletin:'Boletín de Visas de enero de 2027', emptySaved:'Aún no has guardado nada.', older:'Ver notas anteriores', every:'Revisiones programadas cada 30 minutos aprox. No es en tiempo real.',
  legal:'Proyecto informativo independiente, sin afiliación con el Gobierno de EE. UU. Esta página no ofrece asesoría legal ni puede consultar tu caso o determinar si cumples los requisitos.' }
};
const KINDS = { 'USCIS announcement':'Anuncio de USCIS', Notice:'Aviso', 'Proposed rule':'Norma propuesta', 'Published rule':'Norma publicada', Document:'Documento' };
const store = { get: () => { try { return JSON.parse(localStorage.getItem('fi')); } catch { return null; } }, set: v => { try { v ? localStorage.setItem('fi', JSON.stringify(v)) : localStorage.removeItem('fi'); } catch {} } };
const old = store.get();
const st = { lang: old?.lang || 'en', sel: new Set(old?.sel), saved: new Set(old?.saved), remember: !!old, sub: null, all: false, mine: !!old?.sel?.length, sort: 'top', view: 'news', limit: 15, feed: null, next: null, failed: false };
const $ = id => document.getElementById(id), t = k => S[st.lang][k];
const h = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(Boolean)); return e; };
const btn = (text, fn, pressed) => { const b = h('button', { type: 'button', textContent: text, onclick: fn }); if (pressed !== undefined) b.setAttribute('aria-pressed', pressed); return b; };
const link = (text, href) => h('a', { textContent: text, href, target: '_blank', rel: 'noopener noreferrer' });
const label = id => [...TOPICS, ...EXTRA].find(x => x[0] === id)[st.lang === 'en' ? 1 : 2];
const day = d => new Intl.DateTimeFormat(st.lang === 'en' ? 'en-US' : 'es-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(d + 'T12:00:00Z'));
const when = d => d ? new Date(d).toLocaleString(st.lang === 'en' ? 'en-US' : 'es-US', { timeZone: 'America/New_York' }) : t('never');
const persist = () => store.set(st.remember ? { lang: st.lang, sel: [...st.sel], saved: [...st.saved] } : null);
const set = patch => { Object.assign(st, patch); persist(); render(); };
const toggle = id => { st.sel.has(id) ? st.sel.delete(id) : st.sel.add(id); set({ mine: st.sel.size > 0, sub: null, view: 'news' }); };

const items = () => { const m = new Map((st.feed?.items || []).map(i => [i.id, i])); SEED.forEach(s => m.set(s.id, { ...(m.get(s.id) || { archive: true }), ...s, archive: !m.has(s.id) })); return [...m.values()]; };
const score = i => (i.m?.direct ? 40 : 0) + Math.max(0, 25 - (Date.now() - Date.parse(i.date)) / 86400000) + 15 - (/information collection|paperwork/i.test(i.title + i.excerpt) ? 15 : 0);

function card(i, lead) {
  const es = st.lang === 'es', title = es && i.es || i.title, text = es ? i.excerptEs || i.excerpt : i.excerpt;
  const share = btn(t('share'), async () => { try { if (navigator.share) await navigator.share({ title, url: i.url }); else { await navigator.clipboard.writeText(i.url); share.textContent = t('copied'); } } catch {} });
  return h('article', { className: lead ? 'lead' : '' },
    h('p', { className: 'note', textContent: `${i.source}, ${es ? KINDS[i.kind] || i.kind : i.kind}. ${t('pub')}${day(i.date)}. ${i.archive ? t('archive') + '. ' : ''}${es && !i.es ? 'Original en inglés.' : ''}` }),
    h('h3', { textContent: title, lang: es && !i.es ? 'en' : st.lang }),
    h('p', { className: 'note', textContent: TOPICS.filter(x => match(i, [x[0]])).slice(0, 3).map(x => label(x[0])).join(', ') }),
    h('details', {}, h('summary', { textContent: t('more') }),
      text && h('p', { textContent: text }),
      es && i.es && h('p', { className: 'note', textContent: 'Original: ' + i.title }),
      i.m && h('p', { className: 'note', textContent: t('why') + i.m.hits.map(x => `${label(x.id)} (“${x.phrase}”)`).join(', ') }),
      h('p', { className: 'note', textContent: t('general') })),
    h('div', { className: 'row' }, link(t('read') + ' (EN)', i.url), btn(t(st.saved.has(i.id) ? 'savedOn' : 'save'), () => { st.saved.has(i.id) ? st.saved.delete(i.id) : st.saved.add(i.id); set({}); }), share));
}
function sourcesPanel() {
  const rows = (st.feed?.sources || []).map(s => h('article', {}, h('h3', { textContent: s.name }), h('p', { className: 'note', textContent: `${t(s.status === 'waiting' ? 'wait' : s.status)}. ${t('checked')}${when(s.lastSuccessAt)}. ${t('latestItem')}${s.latest ? day(s.latest) : '—'}` })));
  const links = [['USCIS case status','https://www.uscis.gov/case-status-redirect'],['EOIR case information','https://www.justice.gov/eoir/check-case-status'],['Avoid scams','https://www.uscis.gov/avoidscams'],['Pro bono legal providers','https://www.justice.gov/eoir/list-pro-bono-legal-service-providers'],['EOIR notices (' + t('link') + ')','https://www.justice.gov/eoir/notices-and-press-releases'],['Form I-589','https://www.uscis.gov/i-589'],['Form N-400','https://www.uscis.gov/n-400']];
  return [h('h2', { textContent: t('sources') }), h('p', { className: 'note', textContent: t('every') }), ...rows,
    h('p', {}, link(t('bulletin'), 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-january-2027.html')),
    h('h2', { textContent: t('tools') }), ...links.map(l => h('p', {}, link(...l)))];
}
function open() { $('q').value = ''; list(); $('sheet').showModal(); }
function list() {
  $('list').replaceChildren(...search($('q').value).map(([id]) => h('label', {}, h('input', { type: 'checkbox', checked: st.sel.has(id), onchange: e => { e.target.checked ? st.sel.add(id) : st.sel.delete(id); } }), label(id))));
}
function feedView() {
  let all = items();
  if (st.view === 'saved') all = all.filter(i => st.saved.has(i.id));
  const ids = st.view === 'news' && st.mine ? [...st.sel] : [];
  if (ids.length) all = all.map(i => ({ ...i, m: match(i, ids, st.all) })).filter(i => i.m && (!st.sub || match(i, [st.sub])));
  all.sort((a, b) => (st.sort === 'top' ? score(b) - score(a) : 0) || b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
  if (ids.length) all.sort((a, b) => b.m.direct - a.m.direct);
  const bad = st.feed?.sources.filter(s => s.status !== 'ok') || [];
  const warn = st.failed ? 'offline' : st.feed && bad.length === st.feed.sources.length && !st.feed.items.length ? (bad.every(s => s.status === 'waiting') ? 'waiting' : 'offline') : bad.length ? 'partial' : null;
  const cards = all.slice(0, st.limit).map((i, n) => card(i, !n));
  const firstRelated = ids.length ? all.findIndex(i => !i.m.direct) : -1;
  if (firstRelated >= 0 && firstRelated < cards.length) cards.splice(firstRelated, 0, h('h2', { textContent: t('related') }));
  return [
    h('h2', { textContent: st.view === 'saved' ? t('saved') : ids.length ? t('about') + ids.map(label).join(', ') : t('all') }),
    st.view === 'news' && h('div', { className: 'row' }, btn(t('all'), () => set({ mine: false, sub: null }), !st.mine), st.sel.size && btn(t('mine'), () => set({ mine: true }), st.mine), btn(t('top'), () => set({ sort: 'top' }), st.sort === 'top'), btn(t('latest'), () => set({ sort: 'latest' }), st.sort === 'latest'), ids.length > 1 && btn(t('matchAll'), () => set({ all: !st.all }), st.all)),
    h('div', { className: 'row' }, ...ids.flatMap(id => SUBS[id] || []).map(s => btn(label(s), () => set({ sub: st.sub === s ? null : s }), st.sub === s))),
    warn && h('p', { className: 'warn', textContent: t(warn) }),
    st.next && btn(t('fresh'), () => set({ feed: st.next, next: null })),
    ...cards, !cards.length && h('p', { textContent: t(st.view === 'saved' ? 'emptySaved' : 'none') }),
    all.length > st.limit && btn(t('older'), () => set({ limit: st.limit + 15 })),
    h('p', {}, h('label', {}, h('input', { type: 'checkbox', checked: st.remember, onchange: e => set({ remember: e.target.checked }) }), ' ' + t('remember'))),
    btn(t('wipe'), () => { st.sel.clear(); st.saved.clear(); set({ remember: false, mine: false }); })
  ];
}
function render() {
  document.documentElement.lang = st.lang;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('lang').textContent = st.lang === 'en' ? 'Español' : 'English';
  $('find').textContent = `${t('find')}: ${t('hint')}`; $('q').placeholder = t('hint');
  $('chips').replaceChildren(...[...new Set(['asylum','work','citizenship','greencard', ...st.sel])].map(id => btn(label(id) + (st.sel.has(id) ? ' ×' : ''), () => toggle(id), st.sel.has(id))), st.sel.size ? btn(t('clear'), () => { st.sel.clear(); set({ mine: false, sub: null }); }) : btn(t('topics'), open));
  $('feed').replaceChildren(...(st.view === 'sources' ? sourcesPanel() : feedView()).filter(Boolean));
  $('left').replaceChildren(h('h2', { textContent: t('topics') }), ...TOPICS.map(([id]) => Object.assign(btn(label(id), () => toggle(id), st.sel.has(id)), { className: 't' })));
  $('right').replaceChildren(...sourcesPanel());
  $('nav').replaceChildren(...['news','topics','saved','sources'].map(v => btn(t(v), () => { if (v === 'topics') return open(); set({ view: v }); scrollTo(0, 0); }, st.view === v)));
}
async function load() {
  try {
    const r = await fetch('/api/feed', { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw Error();
    const data = await r.json(); st.failed = false;
    const known = new Set(st.feed?.items.map(i => i.id));
    if (st.feed?.items.length && data.items.some(i => !known.has(i.id))) st.next = data; else st.feed = data;
  } catch { st.failed = true; }
  render();
}
$('lang').onclick = () => set({ lang: st.lang === 'en' ? 'es' : 'en' });
$('find').onclick = open; $('q').oninput = list;
$('apply').onclick = () => { $('sheet').close(); set({ mine: st.sel.size > 0, sub: null, view: 'news' }); };
render(); load();
setInterval(() => document.visibilityState === 'visible' && load(), 300000);
