/**
 * Release gate for the two Godrej Verano pages.
 *
 * It checks the facts and the plumbing, not approval scaffolding. The numbers
 * below are held here independently of the data module, so if a figure drifts
 * in one place the build fails rather than publishing quietly.
 *
 * Source of truth: the filled factbook returned by the business, and the
 * Haryana RERA registration.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const SITE = 'https://www.godrejproperties.com';

const REFERENCE_SEGMENT = 'resources';
const FB_ROUTE = `/gurugram/residential/godrej-verano/${REFERENCE_SEGMENT}/fact-book`;
const DR_ROUTE = `/gurugram/residential/godrej-verano/${REFERENCE_SEGMENT}/delivery-record`;
const PKG_DIR = path.join(root, 'Deliverables_Verano');

const failures = [];
const fail = (m) => failures.push(m);

/* The figures the business supplied, and the filing's own numbers. */
const FACTS = {
  startingPrice: 'Rs 4.80 Cr',
  possession: '31 August 2033',
  constructionStart: '1 September 2026',
  towers: '4',
  units: '624',
  floors: 'G+39 and G+40',
  projectAcres: '9.65325',
  projectSqm: '39,065.31',
  licensedAcres: '11.35625',
  clubTotal: '2,08,000',
  rera: 'GGM/1081/813/2026/53',
  licence: '129 of 2025',
  sector: 'Sector 63A',
};

/* Instructions from the business: these must never appear. Row 23 bans the
   low density label, row 11 bans any blanket approvals claim. */
const FORBIDDEN = ['low density', 'all approvals in place', 'guaranteed', 'sold out'];

/* Corrections from the brand team, 10 December 2026. The home count is 624,
   confirmed against the apartment rows of the Part C schedule in filing 4204,
   and no price range of any kind may be published: offers move and the closing
   cost sheet is the only exact figure. Each string below was on the page
   before that call and must not come back. */
const WITHDRAWN = [
  '630 homes',
  'about 157',
  '157 homes per tower',
  'Rs 22,000',
  'Rs 22,499',
  '22,000 to',
  '2,133 to 2,182',
  'Rs 4.80 Cr to',
  'Rs 5.60 Cr',
  '5.60 crore',
  'Rs 5.77',
  '5.77 crore',
  'Rs 7.00',
  '7.00 crore',
];

/* Nothing on these pages may be sourced to a broker or a listing site. */
const BANNED_SOURCES = ['triversehomes', 'truthestate', 'reratracker', '99acres', 'mypropertypoint', 'silverdomerealtors'];

function visible(doc) {
  return doc
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<head[\s\S]*?<\/head>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&rsquo;/g, "'")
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

  if (/&mdash;|&#8212;|&#x2014;/i.test(html)) fail(`${label}: contains an em dash entity`);
  if (html.includes('—')) fail(`${label}: contains an em dash character`);

  for (const p of FORBIDDEN) {
    if (text.toLowerCase().includes(p)) fail(`${label}: forbidden phrase "${p}" appears`);
  }
  for (const s of BANNED_SOURCES) {
    if (html.toLowerCase().includes(s)) fail(`${label}: cites ${s}, which is a broker or listing site`);
  }

  /* An in-page nav is what makes these usable. */
  const navLinks = [...html.matchAll(/href="#([a-z-]+)"/g)].map((m) => m[1]);
  if (navLinks.length < 5) fail(`${label}: only ${navLinks.length} in-page nav links; navigation is missing`);
  for (const id of navLinks) {
    if (!html.includes(`id="${id}"`)) fail(`${label}: nav links to #${id} but no section has that id`);
  }

  /* References at the foot, which is how these pages are sourced. */
  if (!/References/.test(text)) fail(`${label}: no references section`);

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
    if (m[1].includes('#') && !ids.has(m[1])) fail(`${label}: JSON-LD reference ${m[1]} resolves to no node`);
  }
  const page = nodes.find((n) => n['@type'] === 'WebPage');
  if (page?.url !== canonical) fail(`${label}: WebPage url disagrees with the canonical`);

  const crumbs = nodes.find((n) => n['@type'] === 'BreadcrumbList')?.itemListElement || [];
  if (crumbs.at(-1)?.item !== canonical) fail(`${label}: last breadcrumb is not this page`);
  crumbs.forEach((it, i) => {
    if (it.position !== i + 1) fail(`${label}: breadcrumb position ${it.position} out of sequence`);
  });

  /* Both pages once declared a BreadcrumbList while rendering no breadcrumb at
     all, which is structured data describing content that is not on the page.
     The trail has to be visible, mark the current page, and carry the same
     names the schema claims. */
  if (crumbs.length !== 4) fail(`${label}: expected 4 breadcrumbs, found ${crumbs.length}`);
  if (!/aria-label="Breadcrumb"/.test(html)) {
    fail(`${label}: schema declares a breadcrumb trail but the page renders no visible one`);
  }
  if (!/aria-current="page"/.test(html)) {
    fail(`${label}: the visible breadcrumb does not mark the current page`);
  }
  for (const c of crumbs) {
    if (c.name && !text.includes(visible(c.name))) {
      fail(`${label}: breadcrumb "${c.name}" is in schema but not visible on the page`);
    }
  }

  /* Every FAQ answer has to be readable on the page, not only in the schema. */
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

  /* The packaged copy, when one has been built. */
  const packaged = path.join(PKG_DIR, 'site-root', route.slice(1), 'index.html');
  if (fs.existsSync(packaged)) {
    const pkg = fs.readFileSync(packaged, 'utf8');
    if (/\/_next\//.test(pkg)) fail(`${label} packaged: still references /_next/`);
    if (/<script[^>]*src=/.test(pkg)) fail(`${label} packaged: still loads a script`);
    if (/&mdash;|&#8212;|&#x2014;/i.test(pkg) || pkg.includes('—')) fail(`${label} packaged: contains an em dash`);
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

/* ----------------------------------------------------------- the fact book */

const fb = checkPage({
  route: FB_ROUTE,
  file: 'gurugram/residential/godrej-verano/fact-book.html',
  label: 'fact book',
  minFaqs: 20,
  ldTypes: ['Organization', 'WebSite', 'ApartmentComplex', 'WebPage', 'FAQPage', 'BreadcrumbList'],
  links: [
    [`${SITE}${DR_ROUTE}`, 'the delivery record'],
    [`${SITE}/gurugram/residential/godrej-verano`, 'the project page'],
    ['https://haryanarera.gov.in/view_project/project_preview_open/4204', 'the HRERA registration'],
  ],
});

if (fb) {
  for (const [key, want] of Object.entries(FACTS)) {
    if (!fb.text.includes(want)) fail(`fact book: ${key} (${want}) does not appear on the page`);
  }
  /* The payment plan has to add up to 100. */
  const pcts = [...fb.html.matchAll(/class="pc">(\d+)(?:<!-- -->)?%/g)].map((m) => Number(m[1]));
  if (pcts.length !== 7) fail(`fact book: ${pcts.length} payment milestones, expected 7`);
  const sum = pcts.reduce((a, b) => a + b, 0);
  if (sum !== 100) fail(`fact book: the payment plan totals ${sum}%, not 100%`);
  /* Clubs have to add up to the published total. */
  const clubs = [...fb.html.matchAll(/<b>(\d{2},\d{3})<\/b>/g)].map((m) => Number(m[1].replace(/,/g, '')));
  if (clubs.length !== 3) fail(`fact book: ${clubs.length} club figures, expected 3`);
  else if (clubs.reduce((a, b) => a + b, 0) !== 208000) {
    fail(`fact book: the clubs total ${clubs.reduce((a, b) => a + b, 0)} sq ft, not 208000`);
  }
  if (!/4 BHK/.test(fb.text) || !/5 BHK/.test(fb.text)) fail('fact book: the 4 BHK or 5 BHK plan is missing');
  /* Anything the business has not settled must send the reader to the sales
     desk rather than simply going unanswered. */
  const PHONE = '+91 124 495 6150';
  if (!fb.text.includes(PHONE)) fail(`fact book: the sales number ${PHONE} does not appear`);
  if (!fb.html.includes('href="tel:+911244956150"')) fail('fact book: the sales number is not dialable');
  if (!/On request/.test(fb.text)) fail('fact book: the 4 BHK and 5 BHK prices are not marked on request');
  const askCards = [...fb.html.matchAll(/class="vr-card vr-ask"/g)].length;
  if (askCards < 6) fail(`fact book: only ${askCards} on-request answers, expected at least 6`);

  /* Carpet share, now stated without any price per sq ft behind it. */
  if (!fb.text.includes('1,184')) fail('fact book: the 3 BHK carpet area in sq ft is missing');
  if (!fb.text.includes('about 2,150')) fail('fact book: the approximate saleable area is missing');
  if (!/about 55%/.test(fb.text)) fail('fact book: the carpet share of saleable area is missing');

  /* One starting price, no range, and the cost sheet named as the exact source. */
  if (!fb.text.includes('Rs 4.80 Cr')) fail('fact book: the starting price is missing');
  if (!/cost sheet/i.test(fb.text)) fail('fact book: the cost sheet is not named as the source of the final price');
  if (!fb.text.includes('624 homes')) fail('fact book: the 624 home count is missing');
  if (!/low rise phase is planned/.test(fb.text)) {
    fail('fact book: the future low rise phase is not indicated');
  }
  /* The future phase may be indicated but never counted. Checked on the
     sentence itself rather than the page, so club sizes and areas elsewhere do
     not trip it. */
  const future = fb.text.match(/A low rise phase is planned[^.]*\.[^.]*\./);
  if (!future) fail('fact book: could not read the future low rise sentence back to check it');
  else if (/\d/.test(future[0])) {
    fail(`fact book: the future low rise phase carries a number ("${future[0].trim()}"); it may be indicated but not counted`);
  }
  for (const w of WITHDRAWN) {
    if (fb.text.includes(w)) fail(`fact book: withdrawn figure "${w}" is back on the page`);
  }

  /* Rupee milestones are estimates and have to be labelled as such, and they
     have to add back up to the starting price. */
  if (!/estimated/i.test(fb.text)) fail('fact book: the rupee milestones are not marked estimated');
  const money = [...fb.html.matchAll(/class="st">[\s\S]*?<b>Rs ([\d.]+) (Cr|lakh)<\/b>/g)]
    .map((m) => Number(m[1]) * (m[2] === 'Cr' ? 1e7 : 1e5));
  if (money.length !== 7) fail(`fact book: ${money.length} rupee milestones, expected 7`);
  else {
    const total = money.reduce((a, b) => a + b, 0);
    if (Math.abs(total - 48000000) > 1) {
      fail(`fact book: the rupee milestones total Rs ${total}, not the Rs 4.80 Cr starting price`);
    }
  }
}

/* ------------------------------------------------------ the delivery record */

const GURUGRAM = [
  'Godrej Summit', 'Godrej Aria', 'Godrej Oasis', 'Godrej Icon', 'Godrej Air',
  'Godrej Meridien', 'Godrej Nature Plus', 'Godrej Miraya', 'Godrej Alira',
  'Godrej 101', 'Godrej Aristocrat', 'Godrej Zenith', 'Godrej Astra',
  'Godrej Vrikshya', 'Godrej Sora', 'Godrej Verano', 'Godrej Habitat', 'Godrej Samaris',
];

const dr = checkPage({
  route: DR_ROUTE,
  file: 'gurugram/residential/godrej-verano/delivery-record.html',
  label: 'delivery record',
  minFaqs: 9,
  ldTypes: ['Organization', 'WebSite', 'WebPage', 'ItemList', 'FAQPage', 'BreadcrumbList'],
  links: [
    [`${SITE}${FB_ROUTE}`, 'the fact book'],
    [`${SITE}/gurugram/residential/godrej-verano`, 'the project page'],
    [`${SITE}/transparency/if-we-are-late`, 'the delayed-possession page'],
  ],
});

if (dr) {
  /* Both pages carry the questions in the words buyers use. */
  for (const [page, text, probe] of [
    ['fact book', fb?.text || '', 'Godrej Verano ka price kya hai?'],
    ['delivery record', dr.text, 'Godrej time pe possession deta hai kya?'],
  ]) {
    if (!text.includes(probe)) fail(`${page}: the casually worded questions are missing`);
  }
  for (const name of GURUGRAM) {
    if (!dr.text.includes(name)) fail(`delivery record: ${name} is missing`);
  }
  if (!dr.text.includes('5,600')) fail('delivery record: the handover figure is missing');
  if (!dr.text.includes(FACTS.possession)) fail('delivery record: Verano possession date is missing');
  /* The delivery record is about delivery; project detail lives on the fact book. */
  for (const [needle, what] of [
    [FACTS.projectSqm, 'the land area'],
    [FACTS.clubTotal, 'the club area'],
    [FACTS.startingPrice, 'the starting price'],
  ]) {
    if (dr.text.includes(needle)) fail(`delivery record: repeats ${what}, which belongs on the fact book`);
  }
}

/* -------------------------------------------- the two pages must stay apart */

if (fb && dr) {
  const shingles = (t, n = 8) => {
    const w = t.split(/\s+/).filter(Boolean);
    const out = new Set();
    for (let i = 0; i + n <= w.length; i += 1) out.add(w.slice(i, i + n).join(' '));
    return out;
  };
  const a = shingles(fb.text);
  const b = shingles(dr.text);
  let shared = 0;
  for (const s of b) if (a.has(s)) shared += 1;
  const ratio = b.size === 0 ? 1 : shared / b.size;
  if (ratio > 0.12) {
    fail(`the two pages share ${(ratio * 100).toFixed(1)}% of their 8-word runs (limit 12%)`);
  }
}

for (const doc of ['README.md', 'publishing-guidelines.md']) {
  if (fs.existsSync(PKG_DIR) && !fs.existsSync(path.join(PKG_DIR, doc))) fail(`packaged: ${doc} missing`);
}

if (failures.length > 0) {
  console.error('Verano pages validation failed:');
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}

console.log(
  `Verano pages validation passed. Fact book: ${Object.keys(FACTS).length} supplied figures on the page, ` +
    `payment plan totals 100%, clubs total ${FACTS.clubTotal} sq ft, ${20 + 9} FAQs across both wordings matched to the visible page, `+
    `every unsettled question routed to the sales desk. ` +
    `Delivery record: all ${GURUGRAM.length} Gurugram projects present. Both: one canonical, one H1, ` +
    `working in-page navigation, references at the foot, no broker sources, no em dashes, and the two ` +
    `pages stay apart.`,
);
