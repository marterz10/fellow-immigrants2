// Checked Dec 28, 2026. Each string: items split by "|". Order: watch out, steps, fees, timing.
const F = ['Fee schedule', 'https://www.uscis.gov/g-1055'], L = ['Find legal help', 'https://www.immigrationadvocates.org/legaldirectory/'];
const g = (en, es, ...src) => ({ en, es, src: [...src, F, L] });
export const GUIDES = {
asylum: g([
'USCIS and the courts charge $105 for each year your case stays pending. No waiver.|A court paused the penalties for not paying, but the fee is still owed. Pay on time and keep the receipt.|Decision holds from late 2025 were struck down by a court in June 2026, but cases can still be slow.|A proposal to limit asylum work permits is not final.',
'File Form I-589 within 1 year of arriving (limited exceptions).|Attend your biometrics appointment.|Attend your interview or court hearings. Never miss one.|Report every change of address.',
'I-589: $100|Each year pending: $105|First work permit: $570|Renewal: $745 online, $795 paper',
'Ask for a work permit 150 days after filing; approval is possible from day 180.|The case itself can take years.'], [
'USCIS y las cortes cobran $105 por cada año que el caso siga pendiente. Sin exención.|Un juez suspendió las sanciones por no pagar, pero la tarifa se sigue debiendo. Paga a tiempo y guarda el recibo.|Un juez anuló en junio de 2026 las pausas de decisiones, pero los casos aún pueden tardar.|Una propuesta para limitar los permisos de trabajo por asilo no es definitiva.',
'Presenta el I-589 dentro de 1 año de llegar (hay pocas excepciones).|Ve a la cita de huellas.|Ve a tu entrevista o audiencias. No faltes nunca.|Informa cada cambio de dirección.',
'I-589: $100|Cada año pendiente: $105|Primer permiso de trabajo: $570|Renovación: $745 en línea, $795 en papel',
'Pide el permiso 150 días después de presentar; se puede aprobar desde el día 180.|El caso puede tardar años.'],
['USCIS: asylum form', 'https://www.uscis.gov/i-589'], ['ASAP: asylum updates', 'https://asaptogether.org/en/breaking-news/']),
work: g([
'Most renewals no longer get an automatic extension (since Oct 30, 2025). If your card expires first, you may have to stop working.|Many new cards (asylum, refugee, pending green card) last 18 months at most.|Renewal backlogs are large.',
'Find your category code on your card or notice.|File Form I-765 as early as allowed, often 180 days before expiry.|Keep the receipt. A receipt alone usually does not let you keep working.',
'Most categories: $470 online, $520 paper|With a pending green card filed after April 2024: $260|Asylum: $570 first, $745 or $795 renewal',
'Varies a lot by category. Do not count on a date.'], [
'La mayoría de las renovaciones ya no tienen extensión automática (desde el 30 oct 2025). Si la tarjeta vence antes, quizá debas dejar de trabajar.|Muchas tarjetas nuevas (asilo, refugiado, residencia pendiente) duran máximo 18 meses.|Hay grandes atrasos en renovaciones.',
'Busca tu código de categoría en la tarjeta o el aviso.|Presenta el I-765 lo antes permitido, muchas veces 180 días antes de vencer.|Guarda el recibo. El recibo solo normalmente no permite seguir trabajando.',
'La mayoría: $470 en línea, $520 en papel|Con residencia pendiente presentada después de abril 2024: $260|Asilo: $570 el primero, $745 o $795 la renovación',
'Varía mucho según la categoría. No cuentes con una fecha.'],
['USCIS: work permit form', 'https://www.uscis.gov/i-765'], ['Final rule: no automatic extension', 'https://www.federalregister.gov/documents/2026/10/14/2026-20955/removal-of-automatic-extensions-for-certain-employment-authorization-documents']),
citizenship: g([
'From Jan 19, 2027 only the new N-400 edition (01/30/26) is accepted. It asks for social media handles.|New civics test: 12 correct out of up to 20, from 128 questions.|A proposal would raise the fee to $1,280–$1,330 and end waivers. Not final.|Denial rates more than doubled from May 2024 to May 2026.',
'Check eligibility: usually 5 years with a green card, or 3 if married to a U.S. citizen.|You can file up to 90 days early.|Gather travel dates, taxes and court records. See a lawyer about any arrest.|File N-400, then biometrics.|Interview with English and civics test.|Take the Oath.',
'$710 online, $760 paper|Reduced fee $380 (paper) if your income qualifies|Fee waiver still available for now',
'Depends on your local office; often many months.'], [
'Desde el 19 ene 2027 solo se acepta la nueva edición del N-400 (01/30/26). Pide usuarios de redes sociales.|Nuevo examen cívico: 12 correctas de hasta 20, de 128 preguntas.|Una propuesta subiría la tarifa a $1,280–$1,330 y quitaría exenciones. No es definitiva.|Las negaciones se duplicaron con creces entre mayo 2024 y mayo 2026.',
'Revisa requisitos: normalmente 5 años con residencia, o 3 si estás casado con ciudadano.|Puedes presentar hasta 90 días antes.|Junta fechas de viajes, impuestos y récords de corte. Si tuviste un arresto, consulta un abogado.|Presenta el N-400 y da huellas.|Entrevista con examen de inglés y cívica.|Juramento.',
'$710 en línea, $760 en papel|Tarifa reducida $380 (papel) si tus ingresos califican|La exención sigue disponible por ahora',
'Depende de tu oficina local; a menudo muchos meses.'],
['USCIS: N-400', 'https://www.uscis.gov/n-400'], ['New N-400 announcement', 'https://content.govdelivery.com/accounts/USDHSCIS/bulletins/436ccc5'], ['Fee proposal', 'https://www.federalregister.gov/documents/2026/06/23/2026-12542/naturalization-application-fee-adjustments']),
greencard: g([
'A May 2026 USCIS memo calls getting a green card inside the U.S. “extraordinary”, so officers may deny more. The law did not change.|Do not leave the U.S. because of this without legal advice.|Immigrant visa interviews were paused worldwide in Aug 2026; only some posts have clearly resumed. Check your embassy.',
'Find your category (family, job, asylum, other).|Wait for an available visa unless you are an immediate relative.|File I-485 in the U.S., or go through a consulate.|Medical exam (I-693).|Biometrics and interview.',
'I-485: $1,440 (adult, paper)|Work permit with it: $260|Travel document: $630',
'From months to many years, by category and country.'], [
'Un memo de USCIS de mayo 2026 llama “extraordinario” obtener la residencia dentro de EE. UU.; pueden negar más. La ley no cambió.|No salgas de EE. UU. por esto sin asesoría legal.|Las entrevistas de visa de inmigrante se pausaron en ago 2026; solo algunas sedes las han reanudado claramente. Revisa tu embajada.',
'Identifica tu categoría (familia, empleo, asilo, otra).|Espera visa disponible, salvo que seas familiar inmediato.|Presenta el I-485 en EE. UU. o usa el consulado.|Examen médico (I-693).|Huellas y entrevista.',
'I-485: $1,440 (adulto, papel)|Permiso de trabajo junto: $260|Documento de viaje: $630',
'De meses a muchos años, según categoría y país.'],
['USCIS: I-485', 'https://www.uscis.gov/i-485'], ['ILRC: the memo explained', 'https://ilrc.org/community-resources/faq-uscis-memo-adjustment-status']),
family: g([
'Immigrant visa interviews were paused worldwide in Aug 2026; only some posts have clearly resumed. Check your embassy.|Travel restrictions cover nationals of 39 countries.|An approved I-130 does not by itself give status or permission to work.',
'A U.S. citizen or green card holder files Form I-130.|A citizen’s spouse, children under 21 and parents (if the citizen is 21+) have no visa line.|Others wait for their date in the Visa Bulletin.|Then I-485 or consular processing.',
'I-130: $625 online, $675 paper',
'Some categories wait many years.'], [
'Las entrevistas de visa de inmigrante se pausaron en ago 2026; solo algunas sedes las han reanudado claramente. Revisa tu embajada.|Hay restricciones de viaje para nacionales de 39 países.|Un I-130 aprobado no da por sí solo estatus ni permiso de trabajo.',
'Un ciudadano o residente presenta el I-130.|Cónyuge, hijos menores de 21 y padres (si el ciudadano tiene 21+) no hacen fila.|Los demás esperan su fecha en el Boletín de Visas.|Luego I-485 o consulado.',
'I-130: $625 en línea, $675 en papel',
'Algunas categorías esperan muchos años.'],
['USCIS: I-130', 'https://www.uscis.gov/i-130'], ['Visa Bulletin Jan 2027', 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-january-2027.html']),
tps: g([
'Since June 2026 the Supreme Court largely bars courts from reviewing TPS endings.|Ended for many countries, including Haiti, Venezuela, Honduras, Nicaragua, Syria, Somalia, Ethiopia and Yemen.|Current holders from El Salvador, Lebanon, Sudan and Ukraine keep protection for now, until DHS announces otherwise.',
'Check your country’s USCIS page.|Keep your approval notices and work permits.|If your TPS ended, get legal help now about other options.',
'Depends on the form. Check the fee schedule.',
'A new announcement can come at any time.'], [
'Desde junio 2026, la Corte Suprema limita mucho que los jueces revisen el fin del TPS.|Terminó para muchos países, como Haití, Venezuela, Honduras, Nicaragua, Siria, Somalia, Etiopía y Yemen.|Los titulares actuales de El Salvador, Líbano, Sudán y Ucrania siguen protegidos por ahora, hasta que DHS anuncie otra cosa.',
'Revisa la página de tu país en USCIS.|Guarda tus aprobaciones y permisos.|Si tu TPS terminó, busca ayuda legal ya.',
'Depende del formulario. Revisa la lista de tarifas.',
'Puede haber un anuncio en cualquier momento.'],
['USCIS: TPS', 'https://www.uscis.gov/humanitarian/temporary-protected-status'], ['IRC: TPS explained', 'https://www.rescue.org/article/behind-headlines-temporary-protected-status']),
daca: g([
'Only renewals are processed, not first-time requests.|Many renewals now take 7 months or more, and some people lose work permission.|DACA alone does not guarantee protection from deportation.',
'Note your expiry date today.|File 150 days before expiry: I-821D with I-765 and I-765WS.|Attend biometrics.|Talk to a lawyer before travel, or after any arrest.',
'$555 online ($85 + $470)|$605 paper ($85 + $520)',
'Do not wait. Delays can pass your expiry date.'], [
'Solo se tramitan renovaciones, no solicitudes nuevas.|Muchas renovaciones tardan 7 meses o más y algunos pierden el permiso de trabajo.|DACA por sí solo no garantiza protección contra la deportación.',
'Anota hoy tu fecha de vencimiento.|Presenta 150 días antes: I-821D con I-765 e I-765WS.|Ve a las huellas.|Consulta un abogado antes de viajar o tras un arresto.',
'$555 en línea ($85 + $470)|$605 en papel ($85 + $520)',
'No esperes. Los atrasos pueden pasar tu fecha.'],
['USCIS: DACA', 'https://www.uscis.gov/i-821d'], ['Congress letter on delays', 'https://correa.house.gov/imo/media/doc/letter_to_dhs_and_uscsis_addressing_worsening_daca_processing_delays.pdf']),
visas: g([
'Full or partial travel restrictions apply to 39 countries.|Immigrant visa interviews were paused in Aug 2026; only some posts have clearly resumed. Temporary visas are separate.|Check before booking anything.',
'Check whether your country is restricted.|Fill out the DS-160 (temporary visa).|Pay and book the interview.|Bring proof of your purpose and ties home.|A visa does not guarantee entry.',
'Depends on the visa type. See travel.state.gov.',
'Interview waits differ a lot by city.'], [
'Hay restricciones totales o parciales para 39 países.|Las entrevistas de visa de inmigrante se pausaron en ago 2026; solo algunas sedes las reanudaron claramente. Las visas temporales van aparte.|Revisa antes de reservar.',
'Verifica si tu país tiene restricciones.|Llena el DS-160 (visa temporal).|Paga y agenda la entrevista.|Lleva prueba del motivo y de tus vínculos.|La visa no garantiza la entrada.',
'Depende del tipo de visa. Ver travel.state.gov.',
'La espera cambia mucho según la ciudad.'],
['State Department', 'https://travel.state.gov'], ['Country restrictions list', 'https://www.aip.org/research/visa-immigration/country-specific-bans'])
};
