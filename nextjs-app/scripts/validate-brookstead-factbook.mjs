#!/usr/bin/env node
/**
 * Release gate for the Brookstead Estate by Godrej Properties fact book.
 *
 * Every figure below is typed in again by hand, from the Tamil Nadu RERA
 * record and the business fact pack, rather than imported from the content
 * module. A gate that imports the thing it is checking only proves the page
 * renders what the file says, which is not the question.
 *
 * What it stops:
 *   - The bank account details in the RERA filing reaching the page.
 *   - The unsupportable "65% open space" figure reaching the page.
 *   - The sales-velocity figure, the competitor price range and the
 *     promotional language reaching the page.
 *   - A stamp duty, registration or GST RATE being stated, which nobody has
 *     supplied and which changes independently of this page.
 *   - The payment schedule drifting off 100%, or its cumulative column
 *     ceasing to be the running total.
 *   - The area table drifting out of agreement with the filing, including
 *     the acre and percentage columns.
 *   - A completion date going missing, which would turn an honest table into
 *     a page that quietly picks one.
 *   - An FAQ answer in the structured data that a reader cannot see.
 *   - The breadcrumb the schema declares not being on the page.
 *   - An index.html appearing at the project-page level of the handoff.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

const failures = [];
const fail = (m) => failures.push(m);

const SITE = 'https://www.godrejproperties.com';
const ROUTE = '/chennai/plotted/brookstead-estate/resources/fact-book';
const FB = SITE + ROUTE;
const PROJECT_PAGE = `${SITE}/chennai/plotted/brookstead-estate`;
const RERA = 'TNRERA/35/LO/4155/2026';

const exported = path.join(root, 'out', 'chennai/plotted/brookstead-estate/fact-book.html');
if (!fs.existsSync(exported)) {
  console.error(`Brookstead validation failed: the export is missing at ${exported}`);
  process.exit(1);
}
const html = fs.readFileSync(exported, 'utf8');

/* Visible text, the way a reader and an extractor see it. React writes
   <!-- --> between adjacent text nodes, so comments go before tags become
   spaces or the gate reads text no reader ever sees. */
const visibleText = html
  .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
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

/* --------------------------------------------------------- the forbidden */

/* Bank details from the RERA filing. Same rule as Santorra: a collection
   account number on a public page is an invitation to fraud. */
const BANK_FORBIDDEN = [
  'Churchgate',
  'CHURCHGATE',
  '4706',
  '4705',
  '4704',
  'Designated Collection Account',
  'Designated Separate Account',
  'Designated Transaction Account',
  'support@hdfc.bank.in',
];
for (const s of BANK_FORBIDDEN) {
  if (flat.includes(s)) fail(`bank detail from the RERA filing reached the page: "${s}"`);
}

/* Figures and language held back from the fact pack. */
const PACK_FORBIDDEN = [
  ['65%', 'the unsupportable open-space percentage'],
  ['65 per cent of the project', 'the unsupportable open-space claim'],
  ['45% sold', 'the sales-velocity figure'],
  ['45 per cent sold', 'the sales-velocity figure'],
  ['3500-3800', 'the competitor price range'],
  ['3,500', 'the competitor price range'],
  ['3,800', 'the competitor price range'],
  ['Casagrand', 'a competitor name'],
  ['Isha Homes', 'a competitor name'],
  ['Isha Avni', 'a competitor name'],
  ['Akshaya', 'a competitor name'],
  ['Adityaram', 'a competitor name'],
  ['Aditya Ram', 'a competitor name'],
  ['godrejsbrooksteadestate.in', 'the domain of unconfirmed ownership'],
  ['best investment opportunit', 'promotional language'],
  ['watch their money appreciate', 'promotional language'],
  ['need not worry', 'promotional language'],
  ['best option', 'promotional language'],
];
for (const [s, why] of PACK_FORBIDDEN) {
  if (flat.toLowerCase().includes(s.toLowerCase())) fail(`${why} reached the page: "${s}"`);
}

/* No statutory rate may be stated. Nobody supplied one and they move. */
const RATE_PATTERNS = [
  /\b\d+(\.\d+)?\s*%\s*(GST|stamp duty|registration)/i,
  /(GST|stamp duty|registration charges?)\s*(of|at|is)?\s*\d+(\.\d+)?\s*(%|per cent)/i,
];
for (const re of RATE_PATTERNS) {
  const m = flat.match(re);
  if (m) fail(`a statutory rate is stated on the page: "${m[0]}"`);
}

/* No em dashes. House style, and the gate reads the built HTML. */
if (html.includes('\u2014')) fail('an em dash reached the built page');

/* ------------------------------------------------------- what must be there */

const MUST_APPEAR = [
  /* identity, typed again from the register */
  [RERA, 'the RERA registration number'],
  ['BROOK STEAD ESTATE', 'the registered name as the register spells it'],
  ['1 December 2026', 'the registration date'],
  ['Illalur', 'the registered village'],
  ['Thiruporur', 'the registered taluk'],
  ['Chengalpattu', 'the registered district'],
  ['603103', 'the pincode on the filing'],
  ['12.744926', 'the latitude on the filing'],
  ['80.171273', 'the longitude on the filing'],

  /* the plot breakdown, typed again from Form A */
  ['777', 'the regular plot count'],
  ['201', 'the EWS plot count'],
  ['988', 'the total site count'],
  ['978', 'the house site count'],

  /* approvals, typed again from Form A */
  ['LP/MLPA(CD-5) NO.302/2026/2026/TCP', 'the planning permission number'],
  ['16 October 2026', 'the planning permission date'],
  ['05/2026-2027', 'the local body approval number'],
  ['24 October 2026', 'the local body approval date'],
  ['Illalur Panchayat', 'the approving local body'],

  /* every completion date in circulation */
  ['10 July 2033', 'the register listing completion date'],
  ['31 October 2031', 'the Form A completion date'],
  ['February 2030', 'the project page possession date'],
  ['2027', 'the internal plot handover target'],

  /* price */
  ['4,100', 'the starting rate per sq ft'],
  ['29.99', 'the published starting price'],
  ['38.99', 'the conflicting page-title price, which the page corrects'],

  /* the honest answer the whole page exists for */
  ['stamp duty', 'stamp duty as a head of charge'],
  ['Corpus fund', 'the corpus fund as a head of charge'],
  ['Advance maintenance', 'advance maintenance as a head of charge'],

  /* cross-reference to the companion post */
  ['/project-highlights/', 'the link to the companion blog post'],
];
for (const [s, why] of MUST_APPEAR) {
  if (!flat.includes(s) && !html.includes(s)) fail(`${why} is missing from the page: "${s}"`);
}

/* ------------------------------------------------------------- arithmetic */

/* The payment schedule, typed again from the fact pack. */
const PLAN = [10, 20, 15, 15, 20, 10, 10];
const planTotal = PLAN.reduce((a, b) => a + b, 0);
if (planTotal !== 100) fail(`the gate's own payment plan does not total 100: ${planTotal}`);
let run = 0;
const cumulative = PLAN.map((s) => (run += s));
for (const c of cumulative) {
  if (!flat.includes(`${c}%`)) fail(`the cumulative payment figure ${c}% is not on the page`);
}
if (!flat.includes('On notice of possession')) fail('the final payment milestone is missing');

/* The area table, typed again from Form A, in square metres. */
const LAYOUT = 186091;
const AREAS = [
  ['Total layout area', 186091, 45.98, 100.0],
  ['Plottable area', 113294.18, 28.0, 60.9],
  ['Road area gifted', 58294.33, 14.4, 31.3],
  ['OSR gifted', 13098.48, 3.24, 7.0],
  ['Public purpose gifted', 1404.49, 0.35, 0.8],
  ['EWS area', 13171, 3.25, 7.1],
];
const SQM_PER_ACRE = 4046.8564224;
for (const [what, sqm, expectAcres, expectPct] of AREAS) {
  const gotAcres = Number((sqm / SQM_PER_ACRE).toFixed(2));
  const gotPct = Number(((100 * sqm) / LAYOUT).toFixed(1));
  if (Math.abs(gotAcres - expectAcres) > 0.01) {
    fail(`${what}: the gate computes ${gotAcres} acres, expected ${expectAcres}`);
  }
  if (Math.abs(gotPct - expectPct) > 0.05) {
    fail(`${what}: the gate computes ${gotPct}%, expected ${expectPct}`);
  }
  if (!flat.includes(String(expectAcres))) {
    fail(`${what}: the acre figure ${expectAcres} is not on the page`);
  }
}
/* The four parts must still make the whole. If the filing is ever re-read and
   a figure is changed, this is what catches a typo. */
const parts = 113294.18 + 58294.33 + 13098.48 + 1404.49;
if (Math.abs(parts - LAYOUT) > 1) {
  fail(`the area parts sum to ${parts.toFixed(2)}, which is not the layout area ${LAYOUT}`);
}

/* The published price and the published rate must still agree. */
const impliedSqft = Math.round(2999000 / 4100);
if (impliedSqft < 605 || impliedSqft > 764) {
  fail(
    `Rs 29.99 Lakh at Rs 4,100 per sq ft is ${impliedSqft} sq ft, which is outside the ` +
      `Cottage band of 605 to 764, so the page's reconciliation no longer holds`,
  );
}
if (!flat.includes(String(impliedSqft))) {
  fail(`the implied plot size of ${impliedSqft} sq ft is not shown on the page`);
}

/* ------------------------------------------------------- structured data */

const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)];
if (blocks.length !== 1) {
  fail(`expected exactly one ld+json block, found ${blocks.length}`);
} else {
  let graph;
  try {
    graph = JSON.parse(blocks[0][1]);
  } catch (e) {
    fail(`the ld+json block does not parse: ${e.message}`);
  }
  if (graph) {
    const nodes = graph['@graph'] || [];
    const byType = (t) => nodes.find((n) => n['@type'] === t);

    for (const t of [
      'Organization',
      'WebSite',
      'GatedResidenceCommunity',
      'WebPage',
      'FAQPage',
      'BreadcrumbList',
    ]) {
      if (!byType(t)) fail(`the schema graph is missing its ${t} node`);
    }

    const page = byType('WebPage');
    if (page) {
      if (page.url !== FB) fail(`the WebPage url is ${page.url}, expected ${FB}`);
      if (!Array.isArray(page.citation) || page.citation.length < 3) {
        fail('the WebPage node does not carry its citations');
      }
    }

    const project = byType('GatedResidenceCommunity');
    if (project) {
      if (project.url !== PROJECT_PAGE) {
        fail(`the project node url is ${project.url}, expected ${PROJECT_PAGE}`);
      }
      const props = project.additionalProperty || [];
      const rera = props.find((p) => String(p.value).includes('TNRERA'));
      if (!rera) fail('the project node does not carry the RERA registration');
    }

    /* Every FAQ answer must be readable on the page. The site carries a
       manual-action history, so schema a reader cannot see is a real risk. */
    const faq = byType('FAQPage');
    if (faq) {
      const qs = faq.mainEntity || [];
      if (qs.length < 10) fail(`only ${qs.length} FAQ entries in the schema`);
      for (const q of qs) {
        const answer = norm(q.acceptedAnswer?.text || '');
        if (!answer) {
          fail(`FAQ "${q.name}" has no answer text`);
          continue;
        }
        if (!flat.includes(answer)) {
          fail(`FAQ answer is in the schema but not visible on the page: "${q.name}"`);
        }
        if (!flat.includes(norm(q.name))) {
          fail(`FAQ question is in the schema but not visible on the page: "${q.name}"`);
        }
      }
    }

    /* The breadcrumb the schema promises has to be on the page. */
    const crumb = byType('BreadcrumbList');
    if (crumb) {
      for (const item of crumb.itemListElement || []) {
        if (!flat.includes(norm(item.name))) {
          fail(`breadcrumb "${item.name}" is in the schema but not visible on the page`);
        }
      }
    }
  }
}

/* --------------------------------------------------------- head and index */

if (!html.includes(`<link rel="canonical" href="${FB}"`)) {
  fail(`the canonical is not ${FB}`);
}
if (!/<meta name="robots" content="noindex, nofollow"/.test(html)) {
  fail('the preview copy is missing its noindex, and the preview host is crawlable');
}
const h1s = [...html.matchAll(/<h1[\s>]/g)].length;
if (h1s !== 1) fail(`expected exactly one h1, found ${h1s}`);

/* Nothing may be written at the project-page level: an index.html there would
   replace a live, heavily cited page on upload. */
const projectLevelIndex = path.join(root, 'out', 'chennai/plotted/brookstead-estate/index.html');
if (fs.existsSync(projectLevelIndex)) {
  fail(
    'an index.html exists at the project-page level of the export, which would replace the ' +
      'live Brookstead project page if it were uploaded',
  );
}

/* ------------------------------------------------------------------ done */

if (failures.length) {
  console.error('\nBrookstead fact book validation FAILED:\n');
  for (const f of failures) console.error(`  - ${f}`);
  console.error('');
  process.exit(1);
}
console.log(
  `Brookstead fact book validation passed: ${MUST_APPEAR.length} required figures, the ` +
    `payment plan at ${planTotal}%, ${AREAS.length} area rows recomputed, and every FAQ ` +
    `answer and breadcrumb visible on the page.`,
);
