/**
 * Release gate for /gurugram/residential/godrej-verano/fact-book.
 *
 * Two ideas carry most of the weight here.
 *
 * First, the reference numbers below are transcribed from the project's HRERA
 * Form REP-I, not read back out of the data module. A gate that derives its
 * expectations from the thing it is checking cannot catch a wrong figure, only
 * an inconsistent one. If the data module ever drifts from the filing, these
 * fail.
 *
 * Second, the restriction checks are two-tier. Some phrases are forbidden
 * outright. Others may appear only while being disowned, because the page's
 * stated job is to retire three circulating open-space figures by naming them,
 * and a flat ban made that impossible.
 *
 * Run from postbuild, so a defect fails the build rather than reaching review.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

const ROUTE = '/gurugram/residential/godrej-verano/fact-book';
const CANONICAL = `https://www.godrejproperties.com${ROUTE}`;
const EXPORTED = path.join(root, 'out', 'gurugram', 'residential', 'godrej-verano', 'fact-book.html');
const PKG_DIR = path.join(root, 'Deliverables_Verano');
/* The fact book is a child of the project page, so it packages into its own
 * fact-book/ directory. Nothing may be written at the godrej-verano/ level:
 * that path is the live project page, and an index.html there would replace it. */
const PACKAGED = path.join(
  PKG_DIR, 'site-root', 'gurugram', 'residential', 'godrej-verano', 'fact-book', 'index.html',
);
const DATA = path.join(root, 'src', 'data', 'verano-factbook-content.ts');

const failures = [];
const fail = (m) => failures.push(m);

/* --- the filing's own numbers, transcribed by hand on 4 December 2026 ------ */
/* Source: haryanarera.gov.in/view_project/project_preview_open/4204, Form     */
/* REP-I, Parts B and C. Change one of these only against the filing itself.   */
const FILING = {
  projectSqm: '39,065.31',
  projectAcres: '9.65325',
  licensedAcres: '11.35625',
  permissibleFar: '2.6209',
  proposedFar: '2.40',
  totalUnits: 630,
  scheduleEntries: 37,
  apartmentFootprintSqm: '3,697.53',
  reraCompletion: '31 August 2033',
  constructionStart: '1 September 2026',
  reraNumber: 'RC/REP/HARERA/GGM/1081/813/2026/53',
  dtcpLicence: '129 of 2025',
  tempProjectId: 'RERA-GRG-PROJ-2274-2026',
};
/* Supplied by the business, and self-consistent: the three club areas add to  */
/* the total it also gave. Written in Indian digit grouping, because that is   */
/* how the page renders it for an Indian audience.                            */
/* the 2.08 lakh sq ft total it also gave, and the milestones add to 100.      */
const SUPPLIED = { clubTotalSqft: '2,08,000', paymentTotalPercent: 100 };

if (!fs.existsSync(EXPORTED)) {
  console.error(`❌ ${path.relative(root, EXPORTED)} not found. Did next build run?`);
  process.exit(1);
}
const html = fs.readFileSync(EXPORTED, 'utf8');
const data = fs.readFileSync(DATA, 'utf8');

/** Visible text: scripts, styles and tags removed, entities folded, and the
 *  comment markers React leaves between an expression and adjacent text. */
function visible(doc) {
  return doc
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&rsquo;|&#8217;/g, '’')
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

const text = visible(html);

/* --- 1. identity and indexability ----------------------------------------- */
const canonicals = [...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
if (canonicals.length !== 1) fail(`expected exactly one canonical, found ${canonicals.length}`);
if (canonicals[0] !== CANONICAL) fail(`canonical is ${canonicals[0]}, expected ${CANONICAL}`);

const h1s = [...html.matchAll(/<h1\b/g)].length;
if (h1s !== 1) fail(`expected exactly one h1, found ${h1s}`);

const isDraft = /status:\s*'draft'/.test(data);
const hasNoindex = /name="robots" content="noindex, nofollow"/.test(html);
if (isDraft && !hasNoindex) {
  fail('PUBLICATION.status is draft but the page does not emit noindex, nofollow');
}
if (!isDraft && hasNoindex) {
  fail('PUBLICATION.status is approved but the page still emits noindex');
}
if (isDraft && !/Not approved for publication/i.test(text)) {
  fail('draft page does not carry the visible review banner');
}

/* --- 2. house style: no em dashes ----------------------------------------- */
/* This page quotes no statute, so unlike the transparency gate there is no    */
/* verbatim-quote exemption to subtract. Any em dash is a defect.              */
if (/&mdash;|&#8212;|&#x2014;/i.test(html)) fail('contains an em dash entity; rewrite the sentence');
if (html.includes('—')) fail('contains an em dash character; rewrite the sentence');

/* --- 3. restricted claims ------------------------------------------------- */
function phrasesFrom(blockName) {
  const m = data.match(new RegExp(`export const ${blockName}[\\s\\S]*?\\n\\];`));
  if (!m) return [];
  return [...m[0].matchAll(/pattern:\s*'([^']+)'/g)].map((x) => x[1]);
}
const forbidden = phrasesFrom('FORBIDDEN_PHRASES');
const mustQualify = phrasesFrom('MUST_QUALIFY');
const qualifiers = (data.match(/export const QUALIFIERS = \[[\s\S]*?\];/) || [''])[0];
const qualifierList = [...qualifiers.matchAll(/'([^']+)'/g)].map((x) => x[1]);

if (forbidden.length === 0) fail('FORBIDDEN_PHRASES could not be parsed from the data module');
if (mustQualify.length === 0) fail('MUST_QUALIFY could not be parsed from the data module');
if (qualifierList.length === 0) fail('QUALIFIERS could not be parsed from the data module');

for (const p of forbidden) {
  if (new RegExp(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(text)) {
    fail(`forbidden phrase "${p}" appears in the visible text`);
  }
}

/* A qualified mention has to be disowned inside its own sentence, so the      */
/* check splits on sentence ends rather than scanning the whole page.          */
const sentences = text.split(/(?<=[.!?])\s+/);
for (const p of mustQualify) {
  const re = new RegExp(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  for (const s of sentences) {
    if (!re.test(s)) continue;
    if (!qualifierList.some((q) => s.toLowerCase().includes(q))) {
      fail(`"${p}" is stated without a qualifier, near "${s.slice(0, 120)}"`);
    }
  }
}

/* --- 4. the filing's numbers, as rendered --------------------------------- */
for (const [key, want] of Object.entries(FILING)) {
  if (typeof want === 'number') continue;
  if (!text.includes(want)) fail(`the filing's ${key} (${want}) does not appear on the page`);
}
/* The three totals a reader can add up for themselves. */
if (!new RegExp(`Total units scheduled\\s*${FILING.totalUnits}\\b`).test(text)) {
  fail(`the unit schedule does not total ${FILING.totalUnits} on the page`);
}
if (!new RegExp(`Total\\s*${FILING.projectSqm.replace('.', '\\.')}`).test(text)) {
  fail(`the land-use table does not total ${FILING.projectSqm} sq m on the page`);
}
if (!new RegExp(`Total\\s*${SUPPLIED.paymentTotalPercent}%`).test(text)) {
  fail(`the payment plan does not total ${SUPPLIED.paymentTotalPercent}% on the page`);
}
if (!text.includes(SUPPLIED.clubTotalSqft)) {
  fail(`the club areas do not total ${SUPPLIED.clubTotalSqft} sq ft on the page`);
}
/* 37 filed entries aggregate to 28 distinct carpet areas, so the entry count  */
/* has to be stated rather than counted off the table.                        */
if (!new RegExp(`${FILING.scheduleEntries} filed entries`).test(text)) {
  fail(`the page does not state that the schedule has ${FILING.scheduleEntries} filed entries`);
}

/* --- 5. both possession dates, and no stale one --------------------------- */
if (!text.includes(FILING.reraCompletion)) fail('the RERA completion date is missing');
if (!/June 2033/.test(text)) fail('the possession date published on the project page is missing');
if (/March 2031/.test(text) && !/no longer on the project page|in circulation/i.test(text)) {
  fail('March 2031 appears without the note that it is no longer the published date');
}

/* --- 6. provenance is visible -------------------------------------------- */
for (const label of ['Haryana RERA filing', 'godrejproperties.com', 'Godrej Properties, supplied', 'Calculated here']) {
  if (!text.includes(label)) fail(`provenance label "${label}" never appears; figures are unattributed`);
}

/* --- 7. structured data -------------------------------------------------- */
const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(
  (m) => m[1],
);
if (ldBlocks.length !== 1) fail(`expected one JSON-LD block, found ${ldBlocks.length}`);

let graph = null;
try {
  graph = JSON.parse(
    ldBlocks[0]
      .replace(/\\u003c/g, '<')
      .replace(/\\u003e/g, '>')
      .replace(/\\u0026/g, '&'),
  );
} catch (e) {
  fail(`JSON-LD does not parse: ${e.message}`);
}

if (graph) {
  const nodes = graph['@graph'] || [];
  const types = nodes.map((n) => n['@type']);
  for (const t of ['Organization', 'WebSite', 'ApartmentComplex', 'WebPage', 'FAQPage', 'BreadcrumbList']) {
    if (!types.includes(t)) fail(`JSON-LD is missing a ${t} node`);
  }
  const ids = new Set(nodes.map((n) => n['@id']).filter(Boolean));
  const refs = [...JSON.stringify(graph).matchAll(/"@id":"([^"]+)"/g)].map((m) => m[1]);
  for (const r of refs) {
    if (r.includes('#') && !ids.has(r)) fail(`JSON-LD reference ${r} resolves to no node in the graph`);
  }

  const page = nodes.find((n) => n['@type'] === 'WebPage');
  if (page?.url !== CANONICAL) fail('the WebPage node url disagrees with the canonical');

  const crumb = nodes.find((n) => n['@type'] === 'BreadcrumbList');
  const items = crumb?.itemListElement || [];
  if (items.length !== 4) fail(`expected 4 breadcrumb levels, found ${items.length}`);
  if (items.at(-1)?.item !== CANONICAL) fail('the last breadcrumb item is not this page');
  items.forEach((it, i) => {
    if (it.position !== i + 1) fail(`breadcrumb position ${it.position} is out of sequence`);
  });

  /* FAQ parity. An answer that lives only in the schema is not an answer. */
  const faq = nodes.find((n) => n['@type'] === 'FAQPage');
  const qs = faq?.mainEntity || [];
  if (qs.length < 6) fail(`only ${qs.length} FAQs; the page promises a useful set`);
  for (const q of qs) {
    const question = visible(q.name);
    const answer = visible(q.acceptedAnswer?.text || '');
    if (!text.includes(question)) fail(`FAQ question is not in the visible HTML: "${question.slice(0, 70)}"`);
    if (!text.includes(answer)) fail(`FAQ answer is not in the visible HTML: "${question.slice(0, 70)}"`);
  }
  const details = [...html.matchAll(/<details\b/g)].length;
  if (details !== qs.length) fail(`${qs.length} FAQs in schema but ${details} accordions on the page`);
}

/* --- 8. the links the page is required to carry -------------------------- */
const required = [
  ['https://www.godrejproperties.com/gurugram/residential/godrej-verano', 'the project page it nests under'],
  ['https://www.godrejproperties.com/flats-in-golf-course-extension-road-gurugram', 'the corridor page'],
  ['https://www.godrejproperties.com/transparency/if-we-are-late', 'the delayed-possession page'],
  ['https://haryanarera.gov.in/view_project/project_preview_open/4204', 'the HRERA filing'],
];
for (const [href, what] of required) {
  if (!html.includes(`href="${href}"`)) fail(`no link to ${what} (${href})`);
}

/* --- 9. the package, when one has been built ----------------------------- */
if (fs.existsSync(PACKAGED)) {
  const pkg = fs.readFileSync(PACKAGED, 'utf8');
  if (/\/_next\//.test(pkg)) fail('packaged: still references /_next/ paths');
  if (/<script[^>]*src=/.test(pkg)) fail('packaged: still loads a script; the page must work with JS off');
  if (/&mdash;|&#8212;|&#x2014;/i.test(pkg) || pkg.includes('—')) {
    fail('packaged: contains an em dash');
  }

  const SITE_ROOT = path.join(PKG_DIR, 'site-root');
  const ASSET_PREFIX = `${ROUTE}/assets/`;
  const RESOURCE_TAGS = /<(?:link|img|script|source|iframe|video|audio|embed)\b[^>]*>/gi;
  const refs = new Set();
  for (const tag of pkg.match(RESOURCE_TAGS) || []) {
    for (const m of tag.matchAll(/(?:href|src)="(\/[^"]*)"/g)) refs.add(m[1]);
  }
  for (const m of pkg.matchAll(/url\((['"]?)(\/[^)'"]+)\1\)/g)) refs.add(m[2]);
  for (const ref of refs) {
    if (!ref.startsWith(ASSET_PREFIX)) {
      fail(`packaged: reference ${ref} points outside ${ASSET_PREFIX}`);
      continue;
    }
    if (!fs.existsSync(path.join(SITE_ROOT, ref))) {
      fail(`packaged: asset reference ${ref} has no file in the package`);
    }
  }
  const projectLevel = path.join(SITE_ROOT, 'gurugram', 'residential', 'godrej-verano', 'index.html');
  if (fs.existsSync(projectLevel)) {
    fail('packaged: an index.html sits at the godrej-verano/ level, which would replace the live project page');
  }
  for (const doc of ['README.md', 'publishing-guidelines.md']) {
    if (!fs.existsSync(path.join(PKG_DIR, doc))) fail(`packaged: ${doc} missing`);
  }
}

/* --- 10. fact book 02, the delivery record -------------------------------
   The combat strategy asks for two pages because they answer two different
   questions. This section checks the second page on its own terms, and then
   checks that it has not quietly become a copy of the first. */

const D_ROUTE = '/gurugram/residential/godrej-verano/delivery-record';
const D_CANONICAL = `https://www.godrejproperties.com${D_ROUTE}`;
const D_EXPORTED = path.join(root, 'out', 'gurugram', 'residential', 'godrej-verano', 'delivery-record.html');
const D_PACKAGED = path.join(
  PKG_DIR, 'site-root', 'gurugram', 'residential', 'godrej-verano', 'delivery-record', 'index.html',
);

/* The 18 Gurugram projects, held here rather than read back from the data
   module, so that dropping one from the list fails the build. Read from
   godrejproperties.com on 4 December 2026. */
const GURUGRAM = [
  'Godrej Summit', 'Godrej Aria', 'Godrej Oasis', 'Godrej Icon', 'Godrej Air',
  'Godrej Meridien', 'Godrej Nature Plus', 'Godrej Miraya', 'Godrej Alira',
  'Godrej 101', 'Godrej Aristocrat', 'Godrej Zenith', 'Godrej Astra',
  'Godrej Vrikshya', 'Godrej Sora', 'Godrej Verano', 'Godrej Habitat',
  'Godrej Samaris',
];

if (!fs.existsSync(D_EXPORTED)) {
  fail(`the delivery record was not exported to ${path.relative(root, D_EXPORTED)}`);
} else {
  const dHtml = fs.readFileSync(D_EXPORTED, 'utf8');
  const dText = visible(dHtml);

  const dCanon = [...dHtml.matchAll(/rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  if (dCanon.length !== 1) fail(`delivery: expected one canonical, found ${dCanon.length}`);
  if (dCanon[0] !== D_CANONICAL) fail(`delivery: canonical is ${dCanon[0]}, expected ${D_CANONICAL}`);

  const dH1 = [...dHtml.matchAll(/<h1\b/g)].length;
  if (dH1 !== 1) fail(`delivery: expected one h1, found ${dH1}`);

  if (isDraft && !/name="robots" content="noindex, nofollow"/.test(dHtml)) {
    fail('delivery: PUBLICATION.status is draft but the page does not emit noindex, nofollow');
  }
  if (!isDraft && /name="robots" content="noindex/.test(dHtml)) {
    fail('delivery: PUBLICATION.status is approved but the page still emits noindex');
  }

  if (/&mdash;|&#8212;|&#x2014;/i.test(dHtml)) fail('delivery: contains an em dash entity');
  if (dHtml.includes('—')) fail('delivery: contains an em dash character');

  /* Every Gurugram project has to be on the page. A delivery record that
     silently omits a project is the thing it is supposed to prevent. */
  for (const name of GURUGRAM) {
    if (!dText.includes(name)) fail(`delivery: ${name} is missing from the record`);
  }

  /* The honesty constraint. A published possession date in the past is not a
     record that handover happened on it, and the page has to say so. */
  if (!/not a record of the day it was actually\s+handed over|published possession dates, not recorded handover dates/i.test(dText)) {
    fail('delivery: the page does not distinguish a published possession date from a recorded handover');
  }
  if (!/This page does not claim that/i.test(dText)) {
    fail('delivery: the FAQ no longer states plainly that on-time handover is not claimed here');
  }
  for (const p of forbidden) {
    if (dText.toLowerCase().includes(p.toLowerCase())) {
      fail(`delivery: forbidden phrase "${p}" appears in the visible text`);
    }
  }
  /* Claims the page is not entitled to make on the data it has. */
  for (const re of [
    /delivered (?:every|all) (?:project|home)/i,
    /(?:always|never) (?:late|delayed|on time)/i,
    /handed over on time/i,
    /zero delays?/i,
  ]) {
    if (re.test(dText)) fail(`delivery: makes an unevidenced delivery claim matching ${re}`);
  }

  /* The gaps section is the page's credibility. It must still be there. */
  if (!/What this page does not yet tell you/i.test(dText)) {
    fail('delivery: the section listing what is still missing has been removed');
  }

  const dLd = [...dHtml.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => m[1]);
  if (dLd.length !== 1) fail(`delivery: expected one JSON-LD block, found ${dLd.length}`);
  else {
    let dGraph = null;
    try {
      dGraph = JSON.parse(dLd[0].replace(/\\u003c/g, '<').replace(/\\u003e/g, '>').replace(/\\u0026/g, '&'));
    } catch (e) {
      fail(`delivery: JSON-LD does not parse: ${e.message}`);
    }
    if (dGraph) {
      const nodes = dGraph['@graph'] || [];
      const types = nodes.map((n) => n['@type']);
      for (const t of ['Organization', 'WebSite', 'WebPage', 'ItemList', 'FAQPage', 'BreadcrumbList']) {
        if (!types.includes(t)) fail(`delivery: JSON-LD is missing a ${t} node`);
      }
      const ids = new Set(nodes.map((n) => n['@id']).filter(Boolean));
      const refs = [...JSON.stringify(nodes).matchAll(/\{"@id":"([^"]+)"\}/g)].map((m) => m[1]);
      for (const r of refs) {
        if (r.includes('#') && !ids.has(r)) fail(`delivery: JSON-LD reference ${r} resolves to no node`);
      }
      const page = nodes.find((n) => n['@type'] === 'WebPage');
      if (page?.url !== D_CANONICAL) fail('delivery: the WebPage node url disagrees with the canonical');

      const list = nodes.find((n) => n['@type'] === 'ItemList');
      if ((list?.itemListElement || []).length !== GURUGRAM.length) {
        fail(`delivery: ItemList carries ${(list?.itemListElement || []).length} projects, expected ${GURUGRAM.length}`);
      }
      if (list?.numberOfItems !== GURUGRAM.length) {
        fail(`delivery: ItemList numberOfItems is ${list?.numberOfItems}, expected ${GURUGRAM.length}`);
      }

      const dCrumbs = nodes.find((n) => n['@type'] === 'BreadcrumbList')?.itemListElement || [];
      if (dCrumbs.at(-1)?.item !== D_CANONICAL) fail('delivery: the last breadcrumb item is not this page');
      dCrumbs.forEach((it, i) => {
        if (it.position !== i + 1) fail(`delivery: breadcrumb position ${it.position} is out of sequence`);
      });

      const dFaq = nodes.find((n) => n['@type'] === 'FAQPage');
      const dQs = dFaq?.mainEntity || [];
      if (dQs.length < 4) fail(`delivery: only ${dQs.length} FAQs`);
      for (const q of dQs) {
        const question = visible(q.name);
        const answer = visible(q.acceptedAnswer?.text || '');
        if (!dText.includes(question)) fail(`delivery: FAQ question not in visible HTML: "${question.slice(0, 70)}"`);
        if (!dText.includes(answer)) fail(`delivery: FAQ answer not in visible HTML: "${question.slice(0, 70)}"`);
      }
      const dDetails = [...dHtml.matchAll(/<details\b/g)].length;
      if (dDetails !== dQs.length) fail(`delivery: ${dQs.length} FAQs in schema but ${dDetails} accordions`);
    }
  }

  /* Links out, including the cross-reference the two pages owe each other. */
  for (const [href, what] of [
    [`https://www.godrejproperties.com${ROUTE}`, 'the fact book'],
    ['https://www.godrejproperties.com/gurugram/residential/godrej-verano', 'the project page'],
    ['https://www.godrejproperties.com/flats-in-golf-course-extension-road-gurugram', 'the corridor page'],
    ['https://www.godrejproperties.com/transparency/if-we-are-late', 'the delayed-possession page'],
  ]) {
    if (!dHtml.includes(`href="${href}"`)) fail(`delivery: no link to ${what} (${href})`);
  }
  if (!html.includes(`href="${D_CANONICAL}"`)) {
    fail(`fact book: no link to the delivery record (${D_CANONICAL}); the two pages must cross-reference`);
  }

  /* --- the no-overlap rule ---------------------------------------------
     Two pages exist because they answer two questions. Shared chrome is
     unavoidable: breadcrumbs, the draft banner, the footer, the registered
     office. Shared substance is not. Measured as 8-word runs appearing in
     both, against the shorter page. */
  const shingles = (t, n = 8) => {
    const w = t.split(/\s+/).filter(Boolean);
    const out = new Set();
    for (let i = 0; i + n <= w.length; i += 1) out.add(w.slice(i, i + n).join(' '));
    return out;
  };
  const sa = shingles(text);
  const sb = shingles(dText);
  let shared = 0;
  for (const sh of sb) if (sa.has(sh)) shared += 1;
  const ratio = sb.size === 0 ? 1 : shared / sb.size;
  if (ratio > 0.14) {
    fail(
      `delivery: ${(ratio * 100).toFixed(1)}% of its 8-word runs also appear on the fact book ` +
        `(limit 14%); the two pages are converging`,
    );
  }

  /* Verano's registered detail belongs to the fact book alone. */
  const FACT_BOOK_ONLY = [
    [FILING.projectSqm, 'the land area'],
    [FILING.permissibleFar, 'the permissible FAR'],
    [FILING.proposedFar, 'the proposed FAR'],
    [FILING.dtcpLicence, 'the DTCP licence'],
    [SUPPLIED.clubTotalSqft, 'the club area'],
    ['39,065', 'the land area'],
    [`${FILING.scheduleEntries} `, 'the unit schedule entry count'],
  ];
  for (const [needle, what] of FACT_BOOK_ONLY) {
    if (dText.includes(String(needle))) {
      fail(`delivery: repeats ${what} (${needle}), which belongs on the fact book only`);
    }
  }
  if (/carpet area/i.test(dText)) fail('delivery: repeats the unit schedule, which belongs on the fact book');
  if (/payment (?:plan|milestone)/i.test(dText)) fail('delivery: repeats the payment plan');

  if (fs.existsSync(D_PACKAGED)) {
    const dPkg = fs.readFileSync(D_PACKAGED, 'utf8');
    if (/\/_next\//.test(dPkg)) fail('delivery packaged: still references /_next/ paths');
    if (/<script[^>]*src=/.test(dPkg)) fail('delivery packaged: still loads a script');
    if (/&mdash;|&#8212;|&#x2014;/i.test(dPkg) || dPkg.includes('—')) {
      fail('delivery packaged: contains an em dash');
    }
    const SITE_ROOT = path.join(PKG_DIR, 'site-root');
    const D_ASSET_PREFIX = `${D_ROUTE}/assets/`;
    const RES = /<(?:link|img|script|source|iframe|video|audio|embed)\b[^>]*>/gi;
    const dRefs = new Set();
    for (const tag of dPkg.match(RES) || []) {
      for (const m of tag.matchAll(/(?:href|src)="(\/[^"]*)"/g)) dRefs.add(m[1]);
    }
    for (const m of dPkg.matchAll(/url\((['"]?)(\/[^)'"]+)\1\)/g)) dRefs.add(m[2]);
    for (const ref of dRefs) {
      if (!ref.startsWith(D_ASSET_PREFIX)) {
        fail(`delivery packaged: reference ${ref} points outside ${D_ASSET_PREFIX}`);
        continue;
      }
      if (!fs.existsSync(path.join(SITE_ROOT, ref))) {
        fail(`delivery packaged: asset reference ${ref} has no file in the package`);
      }
    }
  } else {
    fail(`delivery: the package is missing ${path.relative(root, D_PACKAGED)}`);
  }
}

if (failures.length > 0) {
  console.error('Verano fact book validation failed:');
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}

console.log(
  `Verano pages validation passed. Fact book: canonical, single H1, draft noindex, ` +
    `${FILING.totalUnits} units and ${FILING.projectSqm} sq m reconciled against the HRERA filing, ` +
    `${forbidden.length} forbidden phrases absent, ${mustQualify.length} figures named only with a qualifier, ` +
    `FAQ parity, a resolved @graph, no em dashes. Delivery record: all ${GURUGRAM.length} Gurugram ` +
    `projects present, published dates not passed off as handovers, no unevidenced delivery claim, ` +
    `both pages cross-linked, and overlap inside the 14% chrome allowance.`,
);
