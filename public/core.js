// id, English, Spanish, aliases. Add a line here to add a topic.
export const TOPICS = [
 ['asylum','Asylum','Asilo','asylum|asylee|asilo|i589'],
 ['pending','Pending asylum','Asilo pendiente','pending asylum|asylum applicant|asylum applicants|asylum application|asylum applications|asilo pendiente|solicitantes de asilo|i589'],
 ['interview','Asylum interviews','Entrevistas de asilo','asylum interview|asylum interviews|entrevista de asilo'],
 ['work','Work permits','Permisos de trabajo','work permit|work permits|work authorization|employment authorization|ead|i765|permiso de trabajo|autorizacion de empleo'],
 ['citizenship','Citizenship (N-400)','Ciudadanía (N-400)','citizenship|naturalization|n400|n600|n648|civics test|oath of allegiance|naturalizacion|ciudadania'],
 ['greencard','Green cards','Residencia permanente','green card|green cards|permanent resident|permanent residence|adjustment of status|i485|i90|i751|residencia|tarjeta verde'],
 ['family','Family petitions','Peticiones familiares','i130|petition for alien relative|family sponsored|family preference|i129f|fiance|peticion familiar|residencia por matrimonio'],
 ['tps','TPS','TPS','tps|temporary protected status|i821|estatus de proteccion temporal'],
 ['daca','DACA','DACA','daca|deferred action for childhood arrivals|i821d'],
 ['parole','Parole','Parole y permisos humanitarios','parole|permiso humanitario|advance parole'],
 ['refugee','Refugees','Refugiados','refugee|refugees|resettlement|refugiados|i730'],
 ['humanitarian','VAWA, T, U and SIJ','VAWA, T, U y SIJ','vawa|t nonimmigrant|u nonimmigrant|special immigrant juvenile|i360|i914|i918'],
 ['jobs','Work visas','Visas de trabajo','h1b|h2a|h2b|l1|i129|i140|perm|labor certification|employment based|eb1|eb2|eb3|eb4|eb5|visas de trabajo'],
 ['students','Students and exchange','Estudiantes e intercambio','student visa|students|sevis|stem opt|optional practical training|exchange visitor|estudiantes'],
 ['visas','Visas and travel','Visas y viajes','consulate|consular|visa appointment|visitor visa|ds160|ds260|esta|i94|i539|i131|consulado|cita de visa'],
 ['bulletin','Visa Bulletin and DV','Boletín de Visas y DV','visa bulletin|priority date|priority dates|diversity visa|boletin de visas|fecha de prioridad'],
 ['courts','Immigration courts','Cortes de inmigración','immigration court|immigration courts|immigration judge|eoir|executive office for immigration review|removal proceedings|board of immigration appeals|detention|deportation|court updates|corte de inmigracion|deportacion'],
 ['general','Fees and general processes','Tarifas y trámites generales','fee|fees|i912|i601|i601a|public charge|i693|biometrics|ar11|fraud|scam|tarifas|fraude']
];
export const SUBS = { pending: ['interview','work','courts'], citizenship: ['n4interview','civics','oath'] };
export const EXTRA = [['n4interview','Interview','Entrevista','interview|entrevista'],['civics','Civics test','Examen cívico','civics|english test|examen civico'],['oath','Oath','Juramento','oath|juramento']];
const find = id => [...TOPICS, ...EXTRA].find(t => t[0] === id);
export const norm = s => ' ' + String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/\bu\.s\./g, 'us').replace(/(us )?citizenship and immigration services/g, ' ') // agency name is not the citizenship topic
  .replace(/\b(i|n|h|l|eb|ds|ar)[\s\u2010-\u2015-]*(\d+[a-z]?)\b/g, '$1$2').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
export const hit = (text, id) => { const t = norm(text); return find(id)[3].split('|').find(a => t.includes(' ' + a + ' ')) || null; };
export function match(item, ids, all = false) {
  const hits = ids.map(id => ({ id, phrase: hit(item.title, id) || hit(item.excerpt || '', id), direct: !!hit(item.title, id) })).filter(h => h.phrase);
  return (all ? hits.length === ids.length : hits.length) ? { hits, direct: hits.some(h => h.direct) } : null;
}
export const search = q => { const n = norm(q).trim(); return TOPICS.filter(([id, en, es, al]) => !n || norm(en + ' ' + es).includes(n) || al.split('|').some(a => a.startsWith(n) || (' ' + n + ' ').includes(' ' + a + ' '))); };
export const SEED = [
 { id: 'seed:n400', source: 'USCIS', kind: 'USCIS announcement', date: '2026-12-17', url: 'https://content.govdelivery.com/accounts/USDHSCIS/bulletins/436ccc5',
   title: 'USCIS announced a new edition of Form N-400', es: 'USCIS anunció una nueva edición del formulario N-400',
   excerpt: 'The new 01/30/26 edition collects more information, including social media handles. USCIS said that starting January 19, 2027, it will accept only that edition.',
   excerptEs: 'La nueva edición 01/30/26 pide más información, incluidos usuarios de redes sociales. USCIS indicó que desde el 19 de enero de 2027 solo aceptará esa edición.' },
 { id: 'fr:2026-25582', source: 'Federal Register', kind: 'Notice', date: '2026-12-16', url: 'https://www.federalregister.gov/d/2026-25582',
   title: 'USCIS published a notice about the Petition for Alien Relative', es: 'USCIS publicó un aviso sobre la petición de familiar extranjero',
   excerpt: 'A paperwork notice about proposed revisions to the Form I-130 information collection, with comments due January 15, 2027. It is not a change to who is eligible.',
   excerptEs: 'Aviso de trámite sobre cambios propuestos a la recopilación de datos del formulario I-130, con comentarios hasta el 15 de enero de 2027. No cambia quién cumple los requisitos.' }
];
