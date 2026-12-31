#!/usr/bin/env node
/**
 * Release gate for the Santorra at Godrej MSR City fact book.
 *
 * The page is assembled from a business fact pack that carries its own review
 * markers, so the gate's job is mostly to stop the unfinished parts of that
 * pack reaching a published page:
 *
 *   - Nothing marked "To confirm" in the pack may appear.
 *   - The uncited "2,500 families" figure for Barca may not appear; the cited
 *     1,450 figure is the one on the page.
 *   - Bank account details from the cost sheet may not appear.
 *   - The payment schedule has to sum to 100%, and the cumulative column has
 *     to be the running total of the share column.
 *   - Every FAQ answer in the structured data has to be readable on the page.
 *   - The breadcrumb the schema declares has to be visible, as on the other
 *     fact books.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

const failures = [];
const fail = (m) => failures.push(m);

const SITE = 'https://www.godrejproperties.com';
const ROUTE = '/bengaluru/residential/santorra-at-godrej-msr-city/resources/fact-book';
const FB = SITE + ROUTE;
const PROJECT_PAGE = `${SITE}/bengaluru/residential/santorra-at-godrej-msr-city`;
const RERA = 'PRM/KA/RERA/1250/303/PR/041226/009147';
const BARCA_RERA = 'PRM/KA/RERA/1250/303/PR/010425/007644';

const exported = path.join(root, 'out', 'bengaluru/residential/santorra-at-godrej-msr-city/factbook.html');
if (!fs.existsSync(exported)) {
  console.error(`Santorra validation failed: the export is missing at ${exported}`);
  process.exit(1);
}
const html = fs.readFileSync(exported, 'utf8');

/* Visible text, the way a reader and an extractor see it. */
const visibleText = html
  .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
  /* React writes <!-- --> between adjacent text nodes. A browser renders
     "northeast" + "-facing" with nothing between them, so the comment has to
     go before tags become spaces, or the gate reads text no reader ever sees. */
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&#x27;|&apos;|&rsquo;/g, "'")
  .replace(/&quot;|&#x22;/g, '"')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/\s+/g, ' ')
  .trim();

const norm = (s) =>
  s
    .replace(/\u2019|\u2018/g, "'")
    .replace(/\u201c|\u201d/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
const flat = norm(visibleText);

/* ------------------------------------------------------- the forbidden */

/* Markers from the fact pack that must never reach a reader. */
const FORBIDDEN = [
  ['To confirm', 'an unresolved To-confirm marker from the fact pack'],
  ['2,500 families', 'the uncited Barca family count'],
  ['2500 families', 'the uncited Barca family count'],
  ['delete this box', 'the internal review box from the fact pack'],
  ['Review notes', 'the internal review notes from the fact pack'],
  ['Inner Labs', 'an internal team name'],
  ['SWIFT', 'bank routing detail from the cost sheet'],
  ['IFSC', 'bank routing detail from the cost sheet'],
  ['updated from source documents', 'an editing marker from the fact pack'],
];
for (const [needle, why] of FORBIDDEN) {
  if (flat.toLowerCase().includes(needle.toLowerCase())) fail(`the page contains ${why}: "${needle}"`);
}

/* The possession date, settled.
   The live project page shows "Possession July 2031" while the Karnataka RERA
   record and the fact pack both give 31 December 2031. The business settled
   this on 18 December 2026: the RERA date is the one this page carries,
   because it is the date the Agreement for Sale is written against. The check
   below stops anyone later "correcting" this page to match the project page.
   If the project page is what changes, delete this check with that decision
   recorded, do not just loosen it. */
if (/July 2031/i.test(flat)) {
  fail('the page states July 2031; the settled possession date is the RERA date, 31 December 2031');
}
if (!flat.includes('completion date registered with Karnataka RERA is 31 December 2031')) {
  fail('the page does not say plainly that 31 December 2031 is the registered completion date');
}

/* An account number would be a long digit run next to the collection account. */
if (/Collection Account[^.]{0,80}\d{8,}/i.test(flat)) {
  fail('a bank account number appears next to the collection account');
}

/* No portal or broker is a source for anything here. */
/* The fact pack of 18 December carried the township clubhouse as "1.5 lakh
   sq ft" and attributed it to Barca alone. The business corrected both on
   24 December: it is about 1.47 lakh sq ft, and it is shared across the
   phases, Santorra included. The old figure and the old framing must not
   return. */
for (const [needle, why] of [
  ['1.5 lakh', 'the superseded township clubhouse figure'],
  ['1,5 lakh', 'the superseded township clubhouse figure'],
]) {
  if (flat.includes(needle)) fail(`${why} is back on the page ("${needle}")`);
}
if (/clubhouse[^.]{0,60}only at Barca|clubhouse[^.]{0,40}at Barca\b/i.test(flat)) {
  fail('the township clubhouse is described as belonging to Barca');
}

/* Santorra has two clubhouses and the page must say so, not one. */
if (!/two clubhouses/i.test(flat)) {
  fail('the page does not state that Santorra has two clubhouses');
}

const BANNED_SOURCES = [
  '99acres',
  'housing.com',
  'magicbricks',
  'squareyards',
  'square yards',
  'nobroker',
  'proptiger',
  'commonfloor',
  'makaan',
];
for (const s of BANNED_SOURCES) {
  if (html.toLowerCase().includes(s)) fail(`a broker or portal source appears: ${s}`);
}

/* Em dashes, in the visible copy and in the structured data alike. */
for (const [label, hay] of [
  ['the page', html],
]) {
  for (const d of ['\u2014', '&mdash;', '&#8212;', '&#x2014;']) {
    if (hay.includes(d)) fail(`${label} contains an em dash (${d})`);
  }
}

/* ------------------------------------------------------------- the head */

const canons = [...html.matchAll(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
if (canons.length !== 1 || canons[0] !== FB) {
  fail(`expected exactly one canonical of ${FB}, found ${canons.join(', ') || 'none'}`);
}
const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
if (h1s.length !== 1) fail(`expected one H1, found ${h1s.length}`);

/* The preview must not be indexable. The production copy is a separate step. */
if (!/<meta[^>]+name="robots"[^>]+content="noindex/i.test(html)) {
  fail('the preview copy is missing its noindex');
}

/* No JavaScript is needed to read this page, so no answer may be behind a fetch. */
const ldBlocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(
  (m) => m[1],
);
if (ldBlocks.length !== 1) fail(`expected one JSON-LD block, found ${ldBlocks.length}`);

/* ---------------------------------------------------------------- schema */

let nodes = [];
if (ldBlocks.length === 1) {
  try {
    const parsed = JSON.parse(
      ldBlocks[0].replace(/\\u003c/g, '<').replace(/\\u003e/g, '>').replace(/\\u0026/g, '&'),
    );
    nodes = parsed['@graph'] || [];
  } catch (e) {
    fail(`JSON-LD does not parse: ${e.message}`);
  }
}
const typeOf = (t) => nodes.find((x) => x['@type'] === t);
for (const t of ['Organization', 'WebSite', 'ApartmentComplex', 'WebPage', 'FAQPage', 'BreadcrumbList']) {
  if (!typeOf(t)) fail(`JSON-LD is missing a ${t} node`);
}

const ids = new Set(nodes.map((x) => x['@id']).filter(Boolean));
for (const m of JSON.stringify(nodes).matchAll(/\{"@id":"([^"]+)"\}/g)) {
  if (m[1].includes('#') && !ids.has(m[1])) fail(`JSON-LD reference ${m[1]} resolves to no node`);
}

const page = typeOf('WebPage');
if (page?.url !== FB) fail('the WebPage url disagrees with the canonical');

const complex = typeOf('ApartmentComplex');
if (complex) {
  const alts = complex.alternateName || [];
  /* The names buyers search are the reason this page can be found at all.
     They belong in alternateName, not scattered through the copy. */
  for (const want of ['Godrej Santorra', 'Santorra Godrej MSR City', 'Godrej MSR City Santorra']) {
    if (!alts.includes(want)) fail(`alternateName is missing "${want}"`);
  }
  const props = JSON.stringify(complex.additionalProperty || []);
  if (!props.includes(RERA)) fail('the ApartmentComplex does not carry the RERA registration');
  if (complex.numberOfAccommodationUnits !== 803) {
    fail(`numberOfAccommodationUnits is ${complex.numberOfAccommodationUnits}, expected 803`);
  }
}

/* The breadcrumb the schema promises has to be on the page. */
const crumbs = typeOf('BreadcrumbList')?.itemListElement || [];
if (crumbs.length !== 4) fail(`expected 4 breadcrumbs, found ${crumbs.length}`);
if (crumbs.at(-1)?.item !== FB) fail('the last breadcrumb does not point at this page');
crumbs.forEach((it, i) => {
  if (it.position !== i + 1) fail(`breadcrumb position ${it.position} is out of sequence`);
});
if (!/aria-label="Breadcrumb"/.test(html)) {
  fail('the schema declares a breadcrumb trail but the page renders no visible one');
}
if (!/aria-current="page"/.test(html)) fail('the visible breadcrumb does not mark the current page');
for (const c of crumbs) {
  if (c.name && !flat.includes(norm(c.name))) {
    fail(`breadcrumb "${c.name}" is in the schema but not visible on the page`);
  }
}

/* Every FAQ answer has to be readable, not schema-only. */
const qs = typeOf('FAQPage')?.mainEntity || [];
if (qs.length < 30) fail(`expected at least 30 FAQs, found ${qs.length}`);
let hinglish = 0;
for (const q of qs) {
  const question = norm(q.name || '');
  const answer = norm(q.acceptedAnswer?.text || '');
  if (!flat.includes(question)) fail(`FAQ question not visible: "${question.slice(0, 60)}"`);
  if (!flat.includes(answer)) fail(`FAQ answer not visible in full: "${question.slice(0, 60)}"`);
  if (/\b(kya|hai|hain|kitni|kitna|mein|ke liye|aur)\b/i.test(question)) hinglish += 1;
}
if (hinglish < 5) fail(`expected at least 5 Hinglish FAQs, found ${hinglish}`);

/* --------------------------------------------------------- the arithmetic */

/* The payment schedule must sum to 100 and the cumulative column must be its
   running total. A plan that does not add up is the single most damaging
   error this page could carry. */
const planRows = [
  ...html.matchAll(
    /<th scope="row">([^<]*(?:booking|excavation|floor|terrace|painting|Fire CC|possession)[^<]*)<\/th><td class="n">([\d.]+)%<\/td><td class="n">([\d.]+)%<\/td>/g,
  ),
];
if (planRows.length !== 12) {
  fail(`expected 12 payment milestones in the table, found ${planRows.length}`);
} else {
  let running = 0;
  for (const [, label, share, cum] of planRows) {
    running = Math.round((running + parseFloat(share)) * 100) / 100;
    if (Math.abs(running - parseFloat(cum)) > 0.01) {
      fail(`payment plan: after "${label.trim()}" the running total is ${running}% but the page says ${cum}%`);
    }
  }
  if (Math.abs(running - 100) > 0.01) fail(`the payment plan totals ${running}%, expected 100%`);
}

/* The facing counts are quoted as a share of the plan set, so they have to
   add up to it. */
const facings = [...flat.matchAll(/(\d{2,3}) homes with a (northeast|northwest|southeast|southwest)-facing entrance/g)];
if (facings.length !== 4) {
  fail(`expected 4 entry-facing counts, found ${facings.length}`);
} else {
  const total = facings.reduce((a, m) => a + Number(m[1]), 0);
  if (total !== 795) fail(`the entry-facing counts total ${total}, expected 795`);
}

/* ------------------------------------------------------------- the facts */

const MUST_SAY = [
  [RERA, 'the Santorra RERA registration'],
  [BARCA_RERA, 'the Barca RERA registration, which the comparison depends on'],
  ['31 December 2031', 'the RERA completion date'],
  ['Rs 2.09 Cr', 'the 3 BHK starting price'],
  ['12.29 acres', 'the land area'],
  ['803', 'the home count'],
  ['SANTORRA AT GODREJ MSR CITY', 'the registered project name'],
  ['rera.karnataka.gov.in', 'the portal a buyer verifies on'],
  ['Agreement for Sale', 'the document that governs'],
  ['Santorini', 'the design theme, which is the second search objective'],
  ['48,000 sq ft', "the clubhouse inside Santorra"],
  ['1.47 lakh sq ft', 'the township clubhouse at Godrej MSR City'],
];
for (const [needle, why] of MUST_SAY) {
  if (!flat.includes(needle)) fail(`the page does not state ${why} ("${needle}")`);
}

/* Whole sentences, checked verbatim.
   The minifier silently folded a constant wrongly once and dropped 66
   characters out of the middle of a published sentence. Every other check
   here still passed, because each was looking for a fragment that happened
   to survive. These are the long, assembled strings on the page, asserted
   end to end, so a build that mangles one cannot ship. */
const INTACT = [
  'Godrej states 803 homes for the registered phase. The floor-plan set published with the fact pack covers 795 unit positions',
  'Every milestone after booking refers to the buyer\'s own tower, not to the project as a whole, so two buyers in different towers pay on different dates.',
  '20% of the sale consideration plus GST is paid in the first 60 days',
  'Counted across the 795 unit positions in the floor-plan set.',
  'Take the account details only from your own Godrej cost sheet or the sales team, never from a third party.',
  'Prices can fall as well as rise, and no developer or adviser can promise appreciation.',
  'Where this page and the RERA record or the Agreement for Sale differ, the RERA record and the Agreement for Sale govern.',
];
for (const sentence of INTACT) {
  if (!flat.includes(sentence)) {
    fail(`a sentence did not survive the build intact: "${sentence.slice(0, 70)}..."`);
  }
}

/* The page must not promise what it cannot: no yields, no appreciation. */
const OVERCLAIM = [
  'guaranteed return',
  'assured return',
  'guaranteed appreciation',
  'will appreciate',
  'best investment',
  'risk-free',
];
for (const o of OVERCLAIM) {
  if (flat.toLowerCase().includes(o)) fail(`the page makes an unsupportable claim: "${o}"`);
}

/* Cross-references have to point somewhere real. */
for (const [href, what] of [
  [PROJECT_PAGE, 'the parent project page'],
  [`${SITE}/bengaluru/residential/barca-at-godrej-msr-city`, 'the Barca phase page'],
  [`${SITE}/bengaluru/residential/godrej-msr-city`, 'the township page'],
  [`${SITE}/flats-in-bangalore`, 'the Bengaluru listing'],
]) {
  if (!html.includes(`href="${href}"`)) fail(`the page does not link to ${what} (${href})`);
}

/* Tables need scoped headers to be readable by assistive tech and parsers. */
const tables = [...html.matchAll(/<table[^>]*>[\s\S]*?<\/table>/g)].map((m) => m[0]);
if (tables.length < 7) fail(`expected at least 7 tables, found ${tables.length}`);
tables.forEach((t, i) => {
  if (!/<caption>/.test(t)) fail(`table ${i + 1} has no caption`);
  if (!/scope="col"/.test(t)) fail(`table ${i + 1} has no column headers`);
});

/* ------------------------------------------------------------- the verdict */

if (failures.length) {
  console.error('Santorra fact book validation failed:');
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(
  `Santorra fact book validation passed. ${qs.length} FAQs (${hinglish} Hinglish) matched in full ` +
    `to the visible page, payment plan totals 100% with a correct cumulative column, entry facing ` +
    `totals 795 across four directions, RERA ${RERA} with completion 31 December 2031, ` +
    `${tables.length} captioned tables with scoped headers, one canonical, a visible breadcrumb, ` +
    `alternateName carrying the three names buyers search, and no To-confirm marker, uncited ` +
    `figure, bank detail, broker source or em dash.`,
);
