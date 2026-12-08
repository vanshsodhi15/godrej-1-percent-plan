/**
 * Release gate for the two Godrej Verano Project Highlights posts.
 *
 *   /project-highlights/godrej-verano-gcer-density-and-open-space-study
 *   /project-highlights/godrej-verano-possession-date-explained
 *
 * The filing figures below are held here independently of
 * src/data/verano-blogs-content.ts, and the derived measures are recomputed
 * from them. If a figure drifts in either place the build fails rather than
 * publishing a comparison that no longer matches the filings.
 *
 * Source of truth: each project's own Form REP-I on the Haryana Real Estate
 * Regulatory Authority, Gurugram, register, read 8 December 2026.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const SITE = 'https://www.godrejproperties.com';
const HUB = `${SITE}/project-highlights`;

const STUDY_ROUTE = '/project-highlights/godrej-verano-gcer-density-and-open-space-study';
const POSS_ROUTE = '/project-highlights/godrej-verano-possession-date-explained';
const PKG_DIR = path.join(root, 'Deliverables_Verano_Blogs');

const FB = `${SITE}/gurugram/residential/godrej-verano/fact-book`;
const DR = `${SITE}/gurugram/residential/godrej-verano/delivery-record`;
const PROJECT = `${SITE}/gurugram/residential/godrej-verano`;
const DELAY = `${SITE}/transparency/if-we-are-late`;
const CORRIDOR = `${SITE}/flats-in-golf-course-extension-road-gurugram`;
const REGISTER = 'https://haryanarera.gov.in/admincontrol/registered_projects/2';

const failures = [];
const fail = (m) => failures.push(m);

const SQFT_PER_SQM = 10.76391;
const SQFT_PER_ACRE = 43560;

/* ------------------------------- the five filings, held independently here */

const FILINGS = [
  {
    name: 'Godrej Verano',
    id: 4204,
    registration: 'GGM/1081/813/2026/53',
    acres: 9.65325,
    licensedAcres: 11.35625,
    farPermissible: 2.6209,
    farProposed: 2.4,
    units: 630,
    unit: 'sqm',
    site: 39065.31,
    apartments: 3697.53,
    anyOther: 0,
    categories: 9,
    completion: '31 August 2033',
    comparable: true,
  },
  {
    name: 'DLF The Arbour',
    filedAs: 'The Sixty Three',
    id: 2076,
    registration: 'GGM/671/403/2023/15',
    acres: 25.087,
    licensedAcres: 25.087,
    farPermissible: 3.15,
    farProposed: 3.14204,
    units: 1155,
    unit: 'acre',
    site: 25.087,
    apartments: 2.68,
    anyOther: 11.06,
    categories: 9,
    completion: '31 March 2030',
    comparable: true,
  },
  {
    name: 'DLF The Aureva',
    id: 4183,
    registration: 'GGM/1092/824/2026/64',
    acres: 4.16875,
    licensedAcres: 4.16875,
    farPermissible: 3.15,
    farProposed: 3.12935,
    units: 176,
    unit: 'sqm',
    site: 16870.295,
    apartments: 1555.447,
    anyOther: 4948.533,
    categories: 9,
    completion: '31 October 2033',
    comparable: true,
  },
  {
    name: 'Sobha Crescent Phase 1',
    id: 3992,
    registration: 'GGM/1054/786/2026/26',
    acres: 4.96,
    licensedAcres: 11.9968,
    farPermissible: 2.62,
    farProposed: 1.27,
    units: 336,
    unit: 'sqm',
    site: 20072.41,
    apartments: 2013.105,
    anyOther: 9198.053,
    categories: 4,
    completion: '31 March 2033',
    comparable: true,
  },
  {
    name: 'M3M Altitude',
    id: 2884,
    registration: 'GGM/821/553/2024/48',
    acres: 2.79,
    licensedAcres: 60.025,
    farPermissible: 1.935,
    farProposed: 1.935,
    units: 342,
    unit: 'acre',
    site: 2.79,
    apartments: 1.003,
    anyOther: 0.004,
    categories: 7,
    completion: '31 July 2031',
    comparable: false,
  },
];

const one = (v) => v.toFixed(1);
const pc = (v) => `${v.toFixed(1)}%`;
const n0 = (v) => Math.round(v).toLocaleString('en-IN');

const measured = FILINGS.map((f) => {
  const k = f.unit === 'sqm' ? SQFT_PER_SQM : SQFT_PER_ACRE;
  const siteSqft = f.site * k;
  const notUnderBlocks = siteSqft - f.apartments * k;
  return {
    ...f,
    share: (100 * notUnderBlocks) / siteSqft,
    perHome: notUnderBlocks / f.units,
    homesPerAcre: f.units / f.acres,
    farUtilisation: (100 * f.farProposed) / f.farPermissible,
    ofLicence: (100 * f.acres) / f.licensedAcres,
    anyOtherShare: (100 * f.anyOther) / f.site,
    url: `https://haryanarera.gov.in/view_project/project_preview_open/${f.id}`,
  };
});
const verano = measured[0];
const comparable = measured.filter((m) => m.comparable);
const shareLow = Math.min(...comparable.map((m) => m.share));
const shareHigh = Math.max(...comparable.map((m) => m.share));
const perLow = Math.min(...comparable.map((m) => m.perHome));
const perHigh = Math.max(...comparable.map((m) => m.perHome));

/* Guard the two claims the whole study rests on. */
if (!(shareHigh - shareLow < 2)) {
  fail(`the share of site not under apartment blocks now spans ${one(shareHigh - shareLow)} points; the study claims percentages cannot discriminate`);
}
if (!(perHigh / perLow > 1.4)) {
  fail(`space per home now spans only ${one((perHigh / perLow - 1) * 100)}%; the study claims per-home figures do discriminate`);
}
const ranked = [...comparable].sort((a, b) => b.perHome - a.perHome);
const veranoRank = ranked.findIndex((m) => m.name === 'Godrej Verano') + 1;
if (veranoRank !== 3) {
  fail(`Godrej Verano now ranks ${veranoRank} of ${comparable.length} on space per home; the pages say third, so the copy needs rewriting`);
}

/* Claims the business has ruled out. A question may contain "on time"; a
   claim may not, so only the claim forms are banned. */
const FORBIDDEN = [
  'low density',
  'all approvals in place',
  'guaranteed',
  'sold out',
  'best project',
  'hands over on time',
  'hand over on time',
  'delivers on time',
  'always on time',
  'never delayed',
  'no delays',
];

const BANNED_SOURCES = [
  'triversehomes',
  'truthestate',
  'reratracker',
  '99acres',
  'mypropertypoint',
  'magicbricks',
  'silverdomerealtors',
  'squareyards',
  'propium',
];

/* Internal competitive material that must never reach a public page or the
   files handed to the agency. */
const INTERNAL_LEAKS = [
  'inner labs',
  'combat',
  'share of voice',
  'head to head',
  'prompt score',
  'sentiment keyword',
  'maaz',
  'ethinos',
];

function visible(doc) {
  return doc
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<head[\s\S]*?<\/head>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&rsquo;/g, "'")
    .replace(/&lsquo;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function checkPage({ route, file, label, minFaqs, ldTypes, links }) {
  const exported = path.join(root, 'out', file);
  if (!fs.existsSync(exported)) {
    fail(`${label}: not exported to out/${file}`);
    return null;
  }
  const html = fs.readFileSync(exported, 'utf8');
  const text = visible(html);
  const canonical = `${SITE}${route}`;

  const canons = [...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  if (canons.length !== 1) fail(`${label}: expected one canonical, found ${canons.length}`);
  else if (canons[0] !== canonical) fail(`${label}: canonical is ${canons[0]}, expected ${canonical}`);

  const h1s = [...html.matchAll(/<h1\b/g)].length;
  if (h1s !== 1) fail(`${label}: expected one h1, found ${h1s}`);

  /* The preview must stay out of the index while the production URL 404s. */
  const robots = [...html.matchAll(/name="robots" content="([^"]+)"/g)].map((m) => m[1]);
  if (robots.length !== 1) fail(`${label}: expected one robots meta, found ${robots.length}`);
  else if (!/noindex/.test(robots[0])) fail(`${label}: preview robots meta is "${robots[0]}", expected noindex`);

  if (/&mdash;|&#8212;|&#x2014;/i.test(html)) fail(`${label}: contains an em dash entity`);
  if (html.includes('—')) fail(`${label}: contains an em dash character`);

  for (const p of FORBIDDEN) {
    if (text.toLowerCase().includes(p)) fail(`${label}: forbidden phrase "${p}" appears`);
  }
  for (const s of BANNED_SOURCES) {
    if (html.toLowerCase().includes(s)) fail(`${label}: cites ${s}, which is a broker or listing site`);
  }
  for (const s of INTERNAL_LEAKS) {
    if (text.toLowerCase().includes(s)) fail(`${label}: internal material "${s}" appears on a public page`);
  }

  const navLinks = [...html.matchAll(/href="#([a-z-]+)"/g)].map((m) => m[1]);
  if (navLinks.length < 6) fail(`${label}: only ${navLinks.length} in-page nav links`);
  for (const id of navLinks) {
    if (!html.includes(`id="${id}"`)) fail(`${label}: nav links to #${id} but no section has that id`);
  }

  if (!/Sources/.test(text)) fail(`${label}: no sources section`);

  /* Every filing cited has to be linked, not just named. */
  for (const m of measured) {
    if (!text.includes(m.name)) fail(`${label}: ${m.name} is not named`);
    if (!html.includes(`href="${m.url}"`)) fail(`${label}: ${m.name} is named but its filing is not linked`);
  }
  if (!html.includes(`href="${REGISTER}"`)) fail(`${label}: does not link the authority's register`);

  /* Real tables, not divs pretending to be tables. */
  const tables = [...html.matchAll(/<table\b/g)].length;
  if (tables < 1) fail(`${label}: has no table`);
  const ths = [...html.matchAll(/<th\b/g)].length;
  if (ths < 8) fail(`${label}: only ${ths} table headers; the tables are not properly headed`);
  const scoped = [...html.matchAll(/<th scope="(row|col)"/g)].length;
  if (scoped !== ths) fail(`${label}: ${ths - scoped} table headers have no scope`);

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (ldBlocks.length !== 1) {
    fail(`${label}: expected one JSON-LD block, found ${ldBlocks.length}`);
    return { html, text };
  }
  let graph = null;
  try {
    graph = JSON.parse(ldBlocks[0].replace(/\\u003c/g, '<').replace(/\\u003e/g, '>').replace(/\\u0026/g, '&'));
  } catch (e) {
    fail(`${label}: JSON-LD does not parse: ${e.message}`);
    return { html, text };
  }
  const nodes = graph['@graph'] || [];
  const types = nodes.map((n) => n['@type']);
  for (const t of ldTypes) if (!types.includes(t)) fail(`${label}: JSON-LD missing a ${t} node`);

  const ids = new Set(nodes.map((n) => n['@id']).filter(Boolean));
  for (const m of JSON.stringify(nodes).matchAll(/\{"@id":"([^"]+)"\}/g)) {
    if (m[1].includes('#') && !ids.has(m[1]) && !m[1].startsWith(HUB)) {
      fail(`${label}: JSON-LD reference ${m[1]} resolves to no node`);
    }
  }
  const page = nodes.find((n) => n['@type'] === 'WebPage');
  if (page?.url !== canonical) fail(`${label}: WebPage url disagrees with the canonical`);
  const article = nodes.find((n) => n['@type'] === 'Article');
  if (article?.url !== canonical) fail(`${label}: Article url disagrees with the canonical`);
  if (article?.mainEntityOfPage?.['@id'] !== `${canonical}#webpage`) {
    fail(`${label}: Article mainEntityOfPage does not point at this page`);
  }
  if (article?.isPartOf?.['@id'] !== `${HUB}#webpage`) {
    fail(`${label}: Article is not declared part of the Project Highlights hub`);
  }
  if (!Array.isArray(article?.citation) || article.citation.length < 5) {
    fail(`${label}: Article carries ${article?.citation?.length ?? 0} citations, expected at least 5`);
  }

  const crumbs = nodes.find((n) => n['@type'] === 'BreadcrumbList')?.itemListElement || [];
  if (crumbs.at(-1)?.item !== canonical) fail(`${label}: last breadcrumb is not this page`);
  if (crumbs[1]?.item !== HUB) fail(`${label}: breadcrumb does not pass through the Project Highlights hub`);
  crumbs.forEach((it, i) => {
    if (it.position !== i + 1) fail(`${label}: breadcrumb position ${it.position} out of sequence`);
  });
  /* The visible breadcrumb has to match the schema one. */
  for (const c of crumbs.slice(0, -1)) {
    if (!html.includes(`href="${c.item}"`)) fail(`${label}: breadcrumb to ${c.item} is in schema but not visible`);
  }

  const qs = nodes.find((n) => n['@type'] === 'FAQPage')?.mainEntity || [];
  if (qs.length < minFaqs) fail(`${label}: only ${qs.length} FAQs, expected at least ${minFaqs}`);
  for (const q of qs) {
    if (!text.includes(visible(q.name))) fail(`${label}: FAQ question not visible: "${q.name.slice(0, 60)}"`);
    if (!text.includes(visible(q.acceptedAnswer?.text || ''))) {
      fail(`${label}: FAQ answer not visible: "${q.name.slice(0, 60)}"`);
    }
  }
  const details = [...html.matchAll(/<details\b/g)].length;
  if (details !== qs.length) fail(`${label}: ${qs.length} FAQs in schema but ${details} accordions`);

  for (const [href, what] of links) {
    if (!html.includes(`href="${href}"`)) fail(`${label}: no link to ${what}`);
  }

  /* The packaged copy: JS free, self contained, and index-ready. */
  const packaged = path.join(PKG_DIR, 'site-root', route.slice(1), 'index.html');
  if (fs.existsSync(packaged)) {
    const pkg = fs.readFileSync(packaged, 'utf8');
    if (/\/_next\//.test(pkg)) fail(`${label} packaged: still references /_next/`);
    if (/<script[^>]*src=/.test(pkg)) fail(`${label} packaged: still loads a script`);
    if (/&mdash;|&#8212;|&#x2014;/i.test(pkg) || pkg.includes('—')) fail(`${label} packaged: contains an em dash`);
    if (/name="robots"/.test(pkg)) fail(`${label} packaged: still carries the preview noindex, which would suppress the live page`);
    if (!pkg.includes(`rel="canonical" href="${canonical}"`)) fail(`${label} packaged: canonical missing or wrong`);
    const prefix = `${route}/assets/`;
    const refs = new Set();
    for (const tag of pkg.match(/<(?:link|img|script|source|iframe|video|audio|embed)\b[^>]*>/gi) || []) {
      for (const m of tag.matchAll(/(?:href|src)="(\/[^"]*)"/g)) refs.add(m[1]);
    }
    for (const m of pkg.matchAll(/url\((['"]?)(\/[^)'"]+)\1\)/g)) refs.add(m[2]);
    for (const ref of refs) {
      if (!ref.startsWith(prefix)) fail(`${label} packaged: ${ref} points outside ${prefix}`);
      else if (!fs.existsSync(path.join(PKG_DIR, 'site-root', ref))) {
        fail(`${label} packaged: ${ref} has no file in the package`);
      }
    }
  } else {
    fail(`${label}: the package is missing ${path.relative(root, packaged)}`);
  }

  return { html, text };
}

/* ------------------------------------------------------------- the study */

const study = checkPage({
  route: STUDY_ROUTE,
  file: 'project-highlights/godrej-verano-gcer-density-and-open-space-study.html',
  label: 'density study',
  minFaqs: 8,
  ldTypes: ['Organization', 'WebSite', 'Article', 'WebPage', 'ItemList', 'FAQPage', 'BreadcrumbList'],
  links: [
    [HUB, 'the Project Highlights hub'],
    [PROJECT, 'the project page'],
    [FB, 'the fact book'],
    [DR, 'the delivery record'],
    [`${SITE}${POSS_ROUTE}`, 'the possession post'],
    [CORRIDOR, 'the corridor page'],
  ],
});

if (study) {
  /* The derived figures on the page have to match a recomputation. */
  const wants = [
    [`${one(shareLow)}`, 'the low end of the share range'],
    [`${one(shareHigh)}`, 'the high end of the share range'],
    [n0(perLow), 'the low end of space per home'],
    [n0(perHigh), 'the high end of space per home'],
    [n0(verano.perHome), "Verano's space per home"],
    [one(verano.homesPerAcre), "Verano's homes per registered acre"],
    [pc(verano.farUtilisation), "Verano's floor area ratio utilisation"],
  ];
  for (const [needle, what] of wants) {
    if (!study.text.includes(needle)) fail(`density study: ${what} (${needle}) is not on the page`);
  }
  for (const m of measured) {
    if (!study.text.includes(m.registration)) {
      fail(`density study: registration ${m.registration} for ${m.name} is missing`);
    }
    if (m.comparable && !study.text.includes(n0(m.perHome))) {
      fail(`density study: ${m.name} space per home (${n0(m.perHome)}) is missing`);
    }
    if (m.anyOther > 0 && !study.text.includes(pc(m.anyOtherShare))) {
      fail(`density study: ${m.name} any-other share (${pc(m.anyOtherShare)}) is missing`);
    }
  }
  /* The honest placement, and the carve-out warning, must both be present. */
  if (!/Godrej Verano places third of the four/.test(study.text)) {
    fail('density study: the plain statement of where Verano places has gone');
  }
  if (!/Not comparable/.test(study.text)) fail('density study: the M3M carve-out is not marked not comparable');
  if (!/not a ranking/.test(study.text)) fail('density study: the method box no longer says this is not a ranking');
  if (!/is one of the five projects in it/.test(study.text)) {
    fail('density study: the publisher disclosure has gone');
  }
  /* The label matters: this is not a measure of garden. */
  if (/open space per home/i.test(study.text)) {
    fail('density study: calls the measure "open space per home"; it is site not under apartment blocks');
  }
}

/* -------------------------------------------------------- the possession post */

const poss = checkPage({
  route: POSS_ROUTE,
  file: 'project-highlights/godrej-verano-possession-date-explained.html',
  label: 'possession post',
  minFaqs: 12,
  ldTypes: ['Organization', 'WebSite', 'ApartmentComplex', 'Article', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  links: [
    [HUB, 'the Project Highlights hub'],
    [PROJECT, 'the project page'],
    [FB, 'the fact book'],
    [DR, 'the delivery record'],
    [DELAY, 'the delay rights page'],
    [`${SITE}${STUDY_ROUTE}`, 'the density study'],
    [CORRIDOR, 'the corridor page'],
  ],
});

if (poss) {
  /* The answer has to be first and it has to be the business-cleared date. */
  const lead = poss.text.slice(poss.text.indexOf('When is possession'), poss.text.indexOf('When is possession') + 320);
  if (!lead.includes('Possession at Godrej Verano is 31 August 2033')) {
    fail('possession post: the date is not stated in the opening lines');
  }
  for (const [needle, what] of [
    ['31 August 2033', 'the declared completion date'],
    ['1 September 2026', 'the declared construction start'],
    ['Part C item 7(ii)', 'the form reference for the date'],
    ['GGM/1081/813/2026/53', 'the registration number'],
    ['Rs 2,935.78 crore', 'the estimated project cost'],
    ['April to June 2033', 'the quarter the filed spend schedule runs out in'],
    ['section 18', 'the statutory delay right'],
    ['The Sixty Three', 'the registered-name trap'],
  ]) {
    if (!poss.text.includes(needle)) fail(`possession post: ${what} (${needle}) is missing`);
  }
  for (const m of measured) {
    if (!poss.text.includes(m.completion)) {
      fail(`possession post: declared completion ${m.completion} for ${m.name} is missing`);
    }
  }
  /* It must not claim a handover record, because none is published. */
  if (!/Committed against actual handover dates are not published/.test(poss.text)) {
    fail('possession post: the disclaimer that handover records are not published has gone');
  }
  /* No uncleared second possession date may appear. "April to June 2033" is
     the filed spend quarter and is correct, so it is taken out before the
     bare-date check runs. */
  const dateProbe = poss.text.split('April to June 2033').join(' ');
  for (const stray of ['2 June 2033', '02/06/2033', 'June 2033', 'March 2031']) {
    if (dateProbe.includes(stray)) {
      fail(`possession post: "${stray}" appears; only the cleared date 31 August 2033 may be published`);
    }
  }
  /* The Hinglish set has to be there, because buyers ask that way. */
  if (!poss.text.includes('Verano mein possession kab milega?')) {
    fail('possession post: the casually worded questions are missing');
  }
}

/* ------------------------------------- the four pages have to stay distinct */

const shingles = (t, k = 8) => {
  const w = t.split(/\s+/).filter(Boolean);
  const out = new Set();
  for (let i = 0; i + k <= w.length; i += 1) out.add(w.slice(i, i + k).join(' '));
  return out;
};

const others = [
  ['fact book', 'gurugram/residential/godrej-verano/fact-book.html'],
  ['delivery record', 'gurugram/residential/godrej-verano/delivery-record.html'],
  ['transparency page', 'transparency/if-we-are-late.html'],
];

const pages = [
  ['density study', study?.text],
  ['possession post', poss?.text],
];
for (const [label, file] of others) {
  const p = path.join(root, 'out', file);
  if (fs.existsSync(p)) pages.push([label, visible(fs.readFileSync(p, 'utf8'))]);
}

const LIMIT = 0.2;
for (let i = 0; i < pages.length; i += 1) {
  for (let j = i + 1; j < pages.length; j += 1) {
    const [an, at] = pages[i];
    const [bn, bt] = pages[j];
    if (!at || !bt) continue;
    const a = shingles(at);
    const b = shingles(bt);
    const small = a.size <= b.size ? a : b;
    const big = a.size <= b.size ? b : a;
    let shared = 0;
    for (const s of small) if (big.has(s)) shared += 1;
    const ratio = small.size === 0 ? 1 : shared / small.size;
    if (ratio > LIMIT) {
      fail(`${an} and ${bn} share ${(ratio * 100).toFixed(1)}% of their 8-word runs (limit ${LIMIT * 100}%)`);
    }
  }
}

/* ------------------------------------------- the files handed to the agency */

if (fs.existsSync(PKG_DIR)) {
  /* An index.html at the hub level would replace the live Project Highlights
     listing on upload. Nothing may ever be written there. */
  const hubIndex = path.join(PKG_DIR, 'site-root', 'project-highlights', 'index.html');
  if (fs.existsSync(hubIndex)) {
    fail('packaged: site-root/project-highlights/index.html exists and would replace the live hub listing');
  }
  for (const doc of ['README.md', 'publishing-note.md', 'release-manifest.json']) {
    if (!fs.existsSync(path.join(PKG_DIR, doc))) fail(`packaged: ${doc} missing`);
  }
  for (const slug of [
    'godrej-verano-gcer-density-and-open-space-study',
    'godrej-verano-possession-date-explained',
  ]) {
    for (const f of [`${slug}.md`, `${slug}-cms-head.html`]) {
      const p = path.join(PKG_DIR, f);
      if (!fs.existsSync(p)) {
        fail(`packaged: ${f} missing`);
        continue;
      }
      const body = fs.readFileSync(p, 'utf8');
      if (body.includes('—')) fail(`packaged ${f}: contains an em dash`);
      for (const s of INTERNAL_LEAKS) {
        if (body.toLowerCase().includes(s)) fail(`packaged ${f}: internal material "${s}" is in a file for the agency`);
      }
      /* No prompt scores or share-of-voice percentages may travel with it. */
      if (/\b\d+ of \d+ prompts\b/i.test(body)) fail(`packaged ${f}: carries prompt scores`);
    }
  }
} else {
  fail(`the package ${path.relative(root, PKG_DIR)} was not built`);
}

if (failures.length > 0) {
  console.error('Verano blog validation failed:');
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}

console.log(
  `Verano blog validation passed. Density study: ${measured.length} filings, each named and linked, ` +
    `site not under apartment blocks ${one(shareLow)}% to ${one(shareHigh)}% and ${n0(perLow)} to ${n0(perHigh)} sq ft ` +
    `per home recomputed from the filings, Verano stated third of ${comparable.length}, M3M marked not comparable. ` +
    `Possession post: 31 August 2033 in the opening lines, all ${measured.length} declared completion dates, ` +
    `no uncleared date, no handover claim. Both: Project Highlights canonical and breadcrumb, Article plus FAQPage ` +
    `with every answer visible, preview noindex and packaged copy clean, scoped table headers, no broker sources, ` +
    `no em dashes, no internal material, and all four Verano pages stay under ${LIMIT * 100}% overlap.`,
);
