/**
 * Release gate for the Godrej Epoque fact book.
 *
 * This file holds its OWN copy of every figure, typed in from the project
 * information and the official project page rather than imported from
 * src/data/epoque-factbook-content.ts. That is the point: if someone edits a
 * figure in the content module and not here, the build fails. A validator that
 * imports its expectations from the thing it is validating checks nothing.
 *
 * It also checks what the page may NOT say, which for this project matters as
 * much as what it does: no density claim it cannot support, no figure from a
 * listing site, no rental yield, no reference to a legal matter with no
 * published position, and none of the internal narration that would turn a
 * buyer reference page into a report on how it was assembled.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

const SITE = 'https://www.godrejproperties.com';
const PROJECT_ROUTE = '/hyderabad/residential/godrej-epoque';
const REFERENCE_SEGMENT = 'resources';
const FB_ROUTE = `${PROJECT_ROUTE}/${REFERENCE_SEGMENT}/fact-book`;
const FB = `${SITE}${FB_ROUTE}`;
const PROJECT_PAGE = `${SITE}${PROJECT_ROUTE}`;
const BLOG = `${SITE}/project-highlights/epoque-a-lifestyle-built-to-last`;

/* ------------------------- the independent copy of the facts ------------- */

const F = {
  rera: 'P02400011291',
  hmda: '2439/HMDA/SWBP/2026',
  possession: 'August 2031',
  units: 1018,
  acres: 5.03,
  towers: 2,
  floors: 57,
  club: '65,000',
  liftsT1: 10,
  liftsT2: 8,
  basements: 5,
  /* The twelve distinct unit plans, typed in from the unit plan independently
     of the content module: [variant, carpet, saleable]. The gate recomputes the
     carpet band from these, so a figure changed in one place and not the other
     fails the build. */
  variants: ['3 BHK Premium', '3 BHK Luxe', '3 BHK Grande', '4 BHK Luxe', '4 BHK Grande'],
  plans: [
    ['3 BHK Premium', 1235.36, 1960.0],
    ['3 BHK Luxe', 1369.07, 2263.31],
    ['3 BHK Luxe', 1383.44, 2268.95],
    ['3 BHK Luxe', 1407.67, 2301.12],
    ['3 BHK Luxe', 1407.67, 2302.44],
    ['3 BHK Luxe', 1492.09, 2487.14],
    ['3 BHK Grande', 1646.59, 2704.42],
    ['4 BHK Luxe', 1893.04, 3147.79],
    ['4 BHK Grande', 1983.33, 3208.13],
    ['4 BHK Grande', 1987.86, 3222.03],
    ['4 BHK Grande', 1993.46, 3227.97],
    ['4 BHK Grande', 1997.34, 3236.03],
  ],
  priceThree: 'Rs 2.99 Cr',
  priceFour: 'Rs 4.35 Cr',
  maintenance: 'Rs 6 per sq ft',
  sinking: 'Rs 72 per sq ft',
  advance: 'Rs 144 per sq ft',
  commutes: [
    ['Financial District', '4.8', '11'],
    ['Gachibowli', '7.1', '17'],
    ['HITEC City', '14.3', '23'],
    ['Outer Ring Road', '0.2', '2'],
    ['Rajiv Gandhi International Airport', '30', '50'],
  ],
  telangana: [
    ['Godrej Madison Avenue', 'January 2025', 'January 2029'],
    ['Godrej Regal Pavilion', 'August 2025', 'October 2030'],
    ['Godrej Brooklyn Avenue', 'June 2026', '2031'],
    ['Godrej Epoque', 'October 2026', 'August 2031'],
  ],
};

/* Homes per acre is recomputed here, from this file's own inputs. */
const PER_ACRE = Math.round(F.units / F.acres);
const PER_TOWER = Math.round(F.units / F.towers);

const FORBIDDEN = [
  'low density',
  'all approvals in place',
  'guaranteed',
  'sold out',
  'best project',
  'delivers on time',
  'hands over on time',
  'proven track record',
  'rental yield',
  'assured return',
  'writ petition',
  'clear title',
  'court',
];

/* Figures in circulation for this project that are wrong or unusable here. */
const WITHDRAWN = [
  '204 homes per acre',
  '204 units per acre',
  '204 per acre',
  'Rs 2.60 Cr',
  '2.60 Cr',
  'Rs 3.5 Cr',
  '45,000 to',
  '3.2%',
  '4.5%',
  '3.5% average',
];

/* Internal narration. A buyer reference page states the fact or names the gap;
   it does not report on who supplied what, or on what a question asked. */
const LEAKS = [
  'action tracker',
  'the business has',
  'business has said',
  'business ne khud',
  'as supplied by the business',
  'supplied against a question',
  'has pointed to the brochure',
  'has not supplied',
  'factsheet',
  'innerlabs',
  'discoverability report',
  'combat strategy',
  'ethinos',
  'reverse proxy',
];

const BROKERS = [
  '99acres',
  'housing.com',
  'homznspace',
  'magicbricks',
  'squareyards',
  'nobroker',
  'proptiger',
  'epoqueneopolishyderabad',
];

/* --------------------------------- helpers ------------------------------- */

const problems = [];
const fail = (m) => problems.push(m);

const read = (p) => fs.readFileSync(p, 'utf8');
const visible = (h) =>
  h
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&rsquo;|&#8217;/g, '’')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
/* Tags removed with NO space, for matching text that spans an inline element.
   The space-inserting version above turns "89.3%" into "89.3 %". */
const frag = (h) =>
  h
    /* Script and style blocks go FIRST. Without this the JSON-LD text itself
       lands in the haystack, and every schema-to-visible check below passes by
       finding the answer in the schema it came from. */
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&rsquo;|&#8217;/g, '’')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

const exported = path.join(root, 'out', 'hyderabad/residential/godrej-epoque/fact-book.html');
const packDir = path.join(root, 'Deliverables_Epoque');
const packed = path.join(packDir, 'site-root', FB_ROUTE.slice(1), 'index.html');
const cmsHead = path.join(packDir, 'cms-head-fact-book.html');

for (const p of [exported, packed, cmsHead]) {
  if (!fs.existsSync(p)) {
    console.error(`❌ ${path.relative(root, p)} missing. Run the build and the packager first.`);
    process.exit(1);
  }
}

const exp = read(exported);
const pack = read(packed);
const head = read(cmsHead);
const text = visible(exp);
const flat = frag(exp);
const packText = visible(pack);

/* ------------------------------- 1. identity ----------------------------- */

const canons = [...exp.matchAll(/rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
if (canons.length !== 1) fail(`expected one canonical, found ${canons.length}`);
else if (canons[0] !== FB) fail(`canonical is ${canons[0]}, expected ${FB}`);

const packCanons = [...pack.matchAll(/rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
if (packCanons.length !== 1 || packCanons[0] !== FB)
  fail(`packaged canonical is ${packCanons.join(', ') || 'missing'}, expected one ${FB}`);

const h1s = [...exp.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
if (h1s.length !== 1) fail(`expected one h1, found ${h1s.length}`);

/* Preview noindex present; production copy clean. */
if (!/name="robots"[^>]*content="noindex/.test(exp))
  fail('the exported page carries no preview noindex, so the Vercel preview is crawlable');
if (/name="robots"/.test(pack)) fail('the packaged page still carries a robots meta');
if (/name="robots"/.test(head)) fail('cms-head still carries a robots meta');

/* Nothing may sit at the project page level. */
const projLevel = path.join(packDir, 'site-root', PROJECT_ROUTE.slice(1), 'index.html');
if (fs.existsSync(projLevel))
  fail('the pack contains an index.html at the godrej-epoque level, which would replace the live project page');

/* --------------------------- 2. the figures ------------------------------ */

const must = [
  F.rera,
  F.hmda,
  F.possession,
  F.club,
  F.priceThree,
  F.priceFour,
  F.maintenance,
  F.sinking,
  F.advance,
  '1,018',
  '5.03',
  '57',
  `${PER_ACRE} homes per acre`,
  'Survey No. 239 and 240',
  'Plot No. 16',
  ...F.plans.map(([, carpet]) => carpet.toLocaleString('en-IN')),
  ...F.plans.map(([, , saleable]) => saleable.toLocaleString('en-IN')),
  ...F.variants,
];
for (const m of must) {
  if (!flat.includes(m)) fail(`missing required figure: ${m}`);
}
if (!flat.includes(`${PER_TOWER} per tower`)) fail(`missing homes per tower: ${PER_TOWER}`);
if (!new RegExp(`${F.liftsT1} passenger lifts`).test(flat)) fail('Tower 1 lift count missing');
if (!new RegExp(`${F.liftsT2} (?:passenger lifts|in Tower 2)`).test(flat))
  fail('Tower 2 lift count missing');
if (!new RegExp(`${F.basements} basement`).test(flat)) fail('basement count missing');

for (const [place, km, min] of F.commutes) {
  if (!flat.includes(place)) fail(`commute row missing: ${place}`);
  if (!flat.includes(km)) fail(`commute distance missing for ${place}: ${km}`);
  if (!flat.includes(min)) fail(`commute time missing for ${place}: ${min}`);
}

for (const [name, launch, poss] of F.telangana) {
  if (!flat.includes(name)) fail(`Telangana project missing: ${name}`);
  if (!flat.includes(launch)) fail(`${name}: launch date ${launch} missing`);
  if (!flat.includes(poss)) fail(`${name}: registered possession ${poss} missing`);
}
/* The page must say, in words, that nothing has been handed over. */
if (!/handed over none of them|has not handed over any/.test(flat))
  fail('the page does not state plainly that no Telangana project has been handed over');
if (!flat.includes('Not yet')) fail('the Telangana table has no handover column marked Not yet');

/* The four destinations Godrej names for this project, typed in independently.
   No distance is published against any of them, so the gate also refuses a
   drive time attached to one: inventing a number here is the exact failure this
   section is most exposed to. */
const DESTINATIONS = [
  ['Oakridge International School', 'Gachibowli'],
  ['Phoenix Greens School', 'Kokapet'],
  ['Continental Hospitals', 'Financial District'],
  ['Star Hospitals', 'Nanakramguda'],
];
for (const [place, area] of DESTINATIONS) {
  if (!flat.includes(place)) fail(`neighbourhood destination missing: ${place}`);
  if (!flat.includes(area)) fail(`area missing for ${place}: ${area}`);
  const near = flat.slice(Math.max(0, flat.indexOf(place) - 120), flat.indexOf(place) + 200);
  if (/\d+\s*(?:km|minutes|min\b)/i.test(near))
    fail(`${place} carries a distance or drive time, and none is published for it`);
}
if (!/No distance or drive time is published against any of them/.test(flat))
  fail('the neighbourhood section does not say that no distance is published');
if (!/not a quality ranking/i.test(flat))
  fail('the neighbourhood section makes no quality disclaimer');

/* Vastu: the compliance claim is only publishable with the sentence that
   qualifies it, which is the part routinely dropped elsewhere. */
if (!/fully Vastu compliant/.test(flat)) fail('the Vastu position is missing');
if (!/does not mean every home has an east facing entrance/.test(flat))
  fail('the page claims Vastu compliance without the east facing qualification');

/* The carpet band is no longer quoted in prose. Prerak asked on 28 December
   for the summary note to carry no percentages, so the band now lives only in
   the table's own column, one row per plan. The per-plan check below still
   recomputes every one of those figures, so the disclosure is unchanged; what
   went is the sentence that repeated it. These two assertions keep the prose
   honest: the comparison instruction must survive, and no stray band may
   reappear in the copy. */
const pcts = F.plans.map(([, c, sale]) => (c / sale) * 100);
const lo = Math.min(...pcts).toFixed(1);
const hi = Math.max(...pcts).toFixed(1);
if (flat.includes(`${lo} to ${hi} per cent`) || flat.includes(`${lo} and ${hi} per cent`))
  fail(`the carpet band is quoted in prose again (${lo} to ${hi} per cent); it belongs in the table only`);
if (!flat.includes('compare carpet against carpet'))
  fail('the page no longer tells a buyer to compare carpet against carpet');
for (const [, carpet, saleable] of F.plans) {
  const pct = ((carpet / saleable) * 100).toFixed(1);
  if (!flat.includes(`${pct}%`)) fail(`carpet share ${pct}% missing for the ${saleable} sq ft plan`);
}
/* Saleable must never be presented as carpet, which is the error this whole
   section exists to prevent. */
if (!/RERA carpet/i.test(flat)) fail('the page never names the RERA carpet area');
if (!/saleable/i.test(flat)) fail('the page never names the saleable area');

/* The density figure must be the computed one and must disclose its inputs. */
if (!/measures the plot|measures the plot rather than the building/.test(flat))
  fail('the density section does not say what homes per acre measures');

/* -------------------------- 3. what it may not say ----------------------- */

const lower = text.toLowerCase();
for (const bad of FORBIDDEN) {
  if (lower.includes(bad)) fail(`forbidden phrase on the page: "${bad}"`);
}
for (const bad of WITHDRAWN) {
  if (flat.includes(bad)) fail(`withdrawn figure on the page: "${bad}"`);
}
for (const leak of LEAKS) {
  if (lower.includes(leak)) fail(`internal material on the page: "${leak}"`);
  if (packText.toLowerCase().includes(leak)) fail(`internal material in the pack: "${leak}"`);
}
for (const b of BROKERS) {
  if (exp.toLowerCase().includes(b)) fail(`broker source referenced: ${b}`);
}
/* 204 must not appear as a density anywhere, in any wording. */
if (/\b204\b/.test(flat)) fail('the page carries 204, which does not reconcile with 1,018 over 5.03 acres');

/* Em dashes, in the export, the pack and the head. */
for (const [name, body] of [
  ['exported page', exp],
  ['packaged page', pack],
  ['cms-head', head],
]) {
  for (const [label, needle] of [
    ['em dash', '—'],
    ['&mdash;', '&mdash;'],
    ['&#8212;', '&#8212;'],
    ['&#x2014;', '&#x2014;'],
  ]) {
    const n = body.split(needle).length - 1;
    if (n) fail(`${name}: ${n} ${label}`);
  }
}
/* Entities that were written into a JS string instead of JSX would render raw. */
for (const ent of ['&rsquo;', '&amp;amp;', '&nbsp;']) {
  if (text.includes(ent)) fail(`a literal "${ent}" is rendering as text`);
}

/* ------------------------------ 4. schema -------------------------------- */

const blocks = [...exp.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map(
  (m) => m[1],
);
if (blocks.length !== 1) fail(`expected one JSON-LD block, found ${blocks.length}`);
let graph = [];
try {
  graph = JSON.parse(blocks[0])['@graph'];
} catch (e) {
  fail(`JSON-LD does not parse: ${e.message}`);
}
const byType = (t) => graph.filter((n) => n['@type'] === t);
for (const t of ['Organization', 'WebSite', 'ApartmentComplex', 'WebPage', 'FAQPage', 'BreadcrumbList']) {
  if (!byType(t).length) fail(`schema has no ${t}`);
}
const complex = byType('ApartmentComplex')[0];
if (complex && complex.numberOfAccommodationUnits !== F.units)
  fail(`schema says ${complex.numberOfAccommodationUnits} units, expected ${F.units}`);
const props = (complex?.additionalProperty || []).map((p) => p.value);
if (!props.includes(F.rera)) fail('schema does not carry the RERA registration');
if (!props.includes(F.hmda)) fail('schema does not carry the HMDA permit');

const wp = byType('WebPage')[0];
if (wp && wp.url !== FB) fail(`schema WebPage url is ${wp.url}, expected ${FB}`);

/* Breadcrumbs must match the visible trail and end at this page. */
const crumbs = byType('BreadcrumbList')[0]?.itemListElement || [];
if (crumbs.length !== 4) fail(`expected 4 breadcrumbs, found ${crumbs.length}`);
if (crumbs.at(-1)?.item !== FB) fail('the last breadcrumb does not point at this page');
if (!/aria-label="Breadcrumb"/.test(exp))
  fail('schema declares a breadcrumb trail but the page renders no visible one');
if (!/aria-current="page"/.test(exp)) fail('the visible breadcrumb does not mark the current page');
for (const c of crumbs) {
  if (!flat.includes(c.name) && c.name !== 'Godrej Properties')
    fail(`breadcrumb "${c.name}" is in schema but not visible on the page`);
}

/* FAQ parity, on the FULL answer text rather than a prefix. */
const faqs = byType('FAQPage')[0]?.mainEntity || [];
if (faqs.length < 20) fail(`expected at least 20 FAQs across both wordings, found ${faqs.length}`);
let hinglish = 0;
for (const f of faqs) {
  const q = f.name;
  const a = (f.acceptedAnswer?.text || '').replace(/\s+/g, ' ').trim();
  if (!flat.includes(q)) fail(`FAQ question not visible on the page: "${q.slice(0, 60)}"`);
  if (!flat.includes(a)) fail(`FAQ answer not visible in full on the page: "${q.slice(0, 60)}"`);
  if (/\b(kya|kab|kitni|kitna|kitne|kaun|kaise|hai|hain|milega|milta|door)\b/.test(q)) hinglish += 1;
}
if (hinglish < 5) fail(`expected at least 5 Hinglish FAQs, found ${hinglish}`);

/* --------------------------- 5. links and tables ------------------------- */

for (const [label, url] of [
  ['the project page', PROJECT_PAGE],
  ['the companion article the neighbourhood data comes from', BLOG],
  ['the Telangana RERA portal', 'https://rera.telangana.gov.in/'],
  [
    'the unit plan it takes every area from',
    'https://www.godrejproperties.com/digitalcollateral/hyderabad/godrej-epoque/pdf/unit_plan.pdf',
  ],
]) {
  if (!exp.includes(`href="${url}"`)) fail(`no link to ${label} (${url})`);
}
/* Every in-page nav target must exist. */
for (const m of exp.matchAll(/href="#([a-z-]+)"/g)) {
  if (!new RegExp(`id="${m[1]}"`).test(exp)) fail(`in-page link #${m[1]} has no target`);
}
/* Tables must be real tables with scoped headers. */
const tables = (exp.match(/<table/g) || []).length;
if (tables < 6) fail(`expected at least 6 tables, found ${tables}`);
const scoped = (exp.match(/<th scope=/g) || []).length;
const ths = (exp.match(/<th\b/g) || []).length;
if (scoped !== ths) fail(`${ths - scoped} of ${ths} table headers have no scope`);
if (!/<caption>/.test(exp)) fail('tables carry no captions');

/* The pack must be JavaScript free and self contained. */
if (/<script(?![^>]*application\/ld\+json)/.test(pack))
  fail('the packaged page still carries JavaScript');
if (/src="\/_next|href="\/_next/.test(pack)) fail('the packaged page still points at /_next');
const packAssets = path.join(packDir, 'site-root', FB_ROUTE.slice(1), 'assets');
for (const f of fs.readdirSync(packAssets)) {
  if (f.endsWith('.js')) fail(`the pack ships a script: ${f}`);
}

/* ------------------------------- verdict --------------------------------- */

if (problems.length) {
  console.error(`\n❌ Epoque fact book validation failed with ${problems.length} problem(s):\n`);
  for (const p of problems) console.error(`   - ${p}`);
  console.error('');
  process.exit(1);
}
console.log(
  `Epoque fact book validation passed. ${PER_ACRE} homes per acre recomputed from ${F.units} over ${F.acres} acres, ` +
    `${faqs.length} FAQs (${hinglish} Hinglish) matched in full to the visible page, ${F.plans.length} unit plans with carpet ${lo} to ${hi}% of saleable, all 4 Telangana projects with ` +
    `launch and registered possession dates and none handed over, ${tables} scoped tables, one canonical, preview ` +
    `noindex stripped from the production copy, and no broker source, withdrawn figure or internal material.`,
);
