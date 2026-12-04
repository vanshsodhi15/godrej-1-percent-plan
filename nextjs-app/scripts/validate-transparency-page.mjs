/**
 * Release gate for /transparency/if-we-are-late.
 *
 * Checks the EXPORTED HTML and the packaged deliverable, not the source, so a
 * defect introduced by the packager is caught too. Exits non-zero on failure,
 * which fails the build.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

const ROUTE = '/transparency/if-we-are-late';
const CANONICAL = `https://www.godrejproperties.com${ROUTE}`;
const EXPORTED = path.join(root, 'out', 'transparency', 'if-we-are-late.html');
const PACKAGED = path.join(
  root,
  'Deliverables_Transparency',
  'site-root',
  'transparency',
  'if-we-are-late',
  'index.html',
);

const failures = [];
const fail = (m) => failures.push(m);

/** Load the FAQ source of truth straight from the TS module by parsing it. */
function loadFaqs() {
  const src = fs.readFileSync(
    path.join(root, 'src', 'data', 'transparency-delay-content.ts'),
    'utf8',
  );
  const block = src.match(/export const FAQS: Faq\[\] = \[([\s\S]*?)\n\];/);
  if (!block) throw new Error('Could not locate FAQS in transparency-delay-content.ts');
  const faqs = [];
  const entry = /\{\s*q:\s*('(?:\\.|[^'\\])*')\s*,\s*a:\s*('(?:\\.|[^'\\])*')\s*,?\s*\}/g;
  for (const m of block[1].matchAll(entry)) {
    // eslint-disable-next-line no-eval
    faqs.push({ q: eval(m[1]), a: eval(m[2]) });
  }
  return faqs;
}

/**
 * The verbatim statute and model-agreement quotes. These are the only places an
 * em dash may legitimately appear on the page: Section 18(1) of the Act itself
 * reads "apartment, plot or building,\u2014", and a quote is quoted as written.
 */
function loadQuotes() {
  const src = fs.readFileSync(
    path.join(root, 'src', 'data', 'transparency-delay-content.ts'),
    'utf8',
  );
  const block = src.match(/export const QUOTES = \{([\s\S]*?)\n\};/);
  if (!block) throw new Error('Could not locate QUOTES in transparency-delay-content.ts');
  const values = [];
  for (const m of block[1].matchAll(/:\s*('(?:\\.|[^'\\])*')/g)) {
    // eslint-disable-next-line no-eval
    values.push(eval(m[1]));
  }
  return values;
}

/** Decode the entity set React emits, then flatten whitespace. */
function norm(s) {
  if (s == null) return '';
  return s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&lsquo;|&rsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&mdash;/g, '\u2014')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}


/** Normalised text with every verbatim quote removed, so only our own prose is left. */
function dashResidue(flatText) {
  let residue = flatText;
  for (const q of quotes) {
    const n = norm(q);
    if (n) residue = residue.split(n).join(' ');
  }
  return residue;
}

/** A readable window around the first offending dash, for the failure message. */
function dashContext(flatText) {
  const residue = dashResidue(flatText);
  const i = residue.indexOf('\u2014');
  if (i < 0) return '';
  return `...${residue.slice(Math.max(0, i - 60), i + 60)}...`;
}

/**
 * Parse STATE_RULES out of the content module by scanning balanced braces.
 * Regex alone is too brittle for multi-line string fields.
 */
function loadStateRules() {
  const src = fs.readFileSync(
    path.join(root, 'src', 'data', 'transparency-delay-content.ts'),
    'utf8',
  );
  const startIdx = src.indexOf('export const STATE_RULES: StateRule[] = [');
  if (startIdx < 0) throw new Error('Could not locate STATE_RULES');
  // Skip the '[' in the `StateRule[]` type annotation and take the one after '='.
  const arrStart = src.indexOf('[', src.indexOf('=', startIdx));
  let depth = 0;
  let arrEnd = -1;
  for (let i = arrStart; i < src.length; i++) {
    if (src[i] === '[') depth++;
    else if (src[i] === ']') {
      depth--;
      if (depth === 0) {
        arrEnd = i;
        break;
      }
    }
  }
  const body = src.slice(arrStart + 1, arrEnd);

  // Split into top-level { ... } chunks.
  const chunks = [];
  let d = 0;
  let start = -1;
  for (let i = 0; i < body.length; i++) {
    if (body[i] === '{') {
      if (d === 0) start = i;
      d++;
    } else if (body[i] === '}') {
      d--;
      if (d === 0) chunks.push(body.slice(start, i + 1));
    }
  }

  const field = (chunk, name) => {
    const m = chunk.match(new RegExp(`\\b${name}:\\s*(null|'(?:\\\\.|[^'\\\\])*')`, 's'));
    if (!m) return undefined;
    if (m[1] === 'null') return null;
    // eslint-disable-next-line no-eval
    return eval(m[1]);
  };

  return chunks.map((c) => ({
    state: field(c, 'state'),
    cities: field(c, 'cities'),
    portal: field(c, 'portal'),
    verified: /\bverified:\s*true\b/.test(c),
    rateNotPrescribed: /\brateNotPrescribed:\s*true\b/.test(c),
    rateRule: field(c, 'rateRule'),
    rate: field(c, 'rate'),
    refundRule: field(c, 'refundRule'),
    refund: field(c, 'refund'),
    sourceLabel: field(c, 'sourceLabel'),
    sourceUrl: field(c, 'sourceUrl'),
    extraSourceLabel: field(c, 'extraSourceLabel'),
    extraSourceUrl: field(c, 'extraSourceUrl'),
    note: field(c, 'note'),
  }));
}

const faqs = loadFaqs();
const states = loadStateRules();
const quotes = loadQuotes();
if (states.length < 8) fail(`Parsed only ${states.length} state rows; expected at least 8`);

// Data-integrity rules for the state table.
for (const r of states) {
  if (!r.state) { fail('A state row has no state name'); continue; }
  if (!/^https:\/\//.test(r.portal || '')) fail(`${r.state}: portal is not an https URL`);
  // The source must be a real document URL. http is allowed only here, because some
  // state legislation departments publish the gazette text over http and a cited
  // document is not worth downgrading to a second-hand copy that happens to be https.
  if (!/^https?:\/\//.test(r.sourceUrl || '')) fail(`${r.state}: sourceUrl is not a URL`);
  if (!r.sourceLabel) fail(`${r.state}: no sourceLabel`);
  if (r.verified && r.rateNotPrescribed) {
    fail(`${r.state}: cannot be both verified and marked as prescribing no rate`);
  }
  if (r.verified) {
    if (!r.rateRule || !r.rate) fail(`${r.state}: marked verified but states no rate rule or rate`);
    if (!r.refundRule || !r.refund) fail(`${r.state}: marked verified but states no refund timeline`);
    if (!/\.pdf$/i.test(r.sourceUrl || '')) {
      fail(`${r.state}: verified rows must cite the rules document itself, not a portal homepage`);
    }
  } else if (r.rateNotPrescribed) {
    // A rate that is verifiably absent is a finding, not a gap: it needs the
    // document it was read in, and a note saying what the text says instead.
    if (r.rate) fail(`${r.state}: marked as prescribing no rate, yet states one`);
    if (!r.note) fail(`${r.state}: marked as prescribing no rate, so it must carry a note`);
    if (!/\.pdf$/i.test(r.sourceUrl || '')) {
      fail(`${r.state}: a finding that no rate is prescribed must cite the document it was read in`);
    }
  } else {
    if (r.rate) fail(`${r.state}: not verified, so it must not state a rate`);
    if (!r.note) fail(`${r.state}: not verified, so it must carry a note explaining why`);
    // A note that asserts a rate is still a claim, so it needs a document behind it.
    if (/MCLR|Marginal Cost|lending rate|\+\s*\d\s*%|\d\s*per cent/i.test(r.note || '')) {
      const docs = [r.sourceUrl, r.extraSourceUrl].filter(Boolean);
      if (!docs.some((u) => /\.pdf$/i.test(u))) {
        fail(
          `${r.state}: the note states a rate but the row cites no official document (PDF) to support it`,
        );
      }
    }
  }
}

if (faqs.length === 0) fail('Parsed zero FAQs from the content module');

for (const [label, file] of [
  ['exported', EXPORTED],
  ['packaged', PACKAGED],
]) {
  if (!fs.existsSync(file)) {
    fail(`${label}: missing ${path.relative(root, file)}`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const flat = norm(html);

  // --- head integrity ---
  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) fail(`${label}: expected exactly 1 <h1>, found ${h1s.length}`);

  const canon = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canon) fail(`${label}: no canonical link`);
  else if (canon[1] !== CANONICAL) fail(`${label}: canonical is "${canon[1]}", expected "${CANONICAL}"`);
  if ((html.match(/rel="canonical"/g) || []).length > 1) fail(`${label}: more than one canonical`);

  const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/);
  if (!ogUrl) fail(`${label}: no og:url`);
  else if (ogUrl[1] !== CANONICAL) fail(`${label}: og:url "${ogUrl[1]}" disagrees with canonical`);

  // og:image must either be absent or point at a real raster image. The GPL
  // wordmark SVG 404s on the production host and is not a usable social image.
  const og = html.match(/<meta property="og:image" content="([^"]*)"/);
  if (og) {
    if (!og[1]) fail(`${label}: og:image is present but empty`);
    else if (!/\.(jpg|jpeg|png|webp)$/i.test(og[1])) {
      fail(`${label}: og:image "${og[1]}" is not a raster image`);
    }
  }

  // --- draft safeguard ---
  const statusSrc = fs.readFileSync(
    path.join(root, 'src', 'data', 'transparency-delay-content.ts'),
    'utf8',
  );
  const isDraft = /status:\s*'draft'/.test(statusSrc);
  const hasNoindex = /<meta name="robots" content="noindex, nofollow"/.test(html);
  if (isDraft && !hasNoindex) {
    fail(`${label}: page is a draft but does not emit noindex,nofollow`);
  }
  if (isDraft && !/Editorial review draft/.test(html)) {
    fail(`${label}: draft is missing its visible editorial-review marker`);
  }
  if (!isDraft) {
    if (hasNoindex) fail(`${label}: page is approved but still emits noindex`);
    if (!/approvedOn:\s*'\d{4}-\d{2}-\d{2}'/.test(statusSrc)) {
      fail('content module: status is approved but approvedOn is not a date');
    }
    if (!/approvedBy:\s*'[^']+'/.test(statusSrc)) {
      fail('content module: status is approved but approvedBy is not recorded');
    }
  }

  // --- JSON-LD ---
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (blocks.length !== 1) fail(`${label}: expected 1 JSON-LD block, found ${blocks.length}`);
  for (const b of blocks) {
    let data;
    try {
      data = JSON.parse(b[1]);
    } catch (e) {
      fail(`${label}: JSON-LD does not parse — ${e.message}`);
      continue;
    }
    const graph = data['@graph'];
    if (!Array.isArray(graph)) {
      fail(`${label}: JSON-LD has no @graph array`);
      continue;
    }
    const byType = Object.fromEntries(graph.map((n) => [n['@type'], n]));
    for (const t of ['Organization', 'WebPage', 'WebSite', 'FAQPage', 'BreadcrumbList']) {
      if (!byType[t]) fail(`${label}: @graph is missing a ${t} node`);
    }

    // every @id referenced must exist in the graph
    const ids = new Set(graph.map((n) => n['@id']).filter(Boolean));
    const refs = [];
    JSON.stringify(graph, (k, v) => {
      if (v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 1 && v['@id']) {
        refs.push(v['@id']);
      }
      return v;
    });
    for (const r of refs) {
      if (!ids.has(r)) fail(`${label}: @graph references unknown @id "${r}"`);
    }

    const wp = byType.WebPage;
    if (wp && wp.url !== CANONICAL) fail(`${label}: WebPage.url disagrees with canonical`);
    if (wp && isDraft && wp.datePublished) {
      fail(`${label}: draft must not claim a datePublished`);
    }

    const bc = byType.BreadcrumbList;
    if (bc) {
      const items = bc.itemListElement || [];
      items.forEach((it, i) => {
        if (it.position !== i + 1) fail(`${label}: breadcrumb position ${it.position} out of order`);
        if (!/^https:\/\//.test(it.item || '')) fail(`${label}: breadcrumb item is not absolute`);
      });
      const last = items[items.length - 1];
      if (!last || last.item !== CANONICAL) {
        fail(`${label}: final breadcrumb is not the canonical`);
      }
    }

    // FAQ schema must match the source of truth AND the visible HTML
    const fp = byType.FAQPage;
    if (fp) {
      const qs = fp.mainEntity || [];
      if (qs.length !== faqs.length) {
        fail(`${label}: FAQPage has ${qs.length} questions, content module has ${faqs.length}`);
      }
      qs.forEach((q, i) => {
        const want = faqs[i];
        if (!want) return;
        if (norm(q.name) !== norm(want.q)) {
          fail(`${label}: FAQ ${i + 1} question text differs from the content module`);
        }
        const ans = q.acceptedAnswer && q.acceptedAnswer.text;
        if (norm(ans || '') !== norm(want.a)) {
          fail(`${label}: FAQ ${i + 1} answer text differs from the content module`);
        }
      });
    }
  }

  // --- visible content must contain every FAQ answer (JS off) ---
  faqs.forEach((f, i) => {
    if (!flat.includes(norm(f.a))) {
      fail(`${label}: FAQ ${i + 1} answer is not present in the rendered HTML`);
    }
    if (!flat.includes(norm(f.q))) {
      fail(`${label}: FAQ ${i + 1} question is not present in the rendered HTML`);
    }
  });

  // --- the state table must render every row, with its quoted rule text ---
  for (const r of states) {
    if (!flat.includes(r.state)) fail(`${label}: state "${r.state}" is missing from the page`);
    if (r.verified) {
      if (!r.rate || !flat.includes(norm(r.rate))) {
        fail(`${label}: ${r.state} rate text is not rendered on the page`);
      }
      if (!r.refund || !flat.includes(norm(r.refund))) {
        fail(`${label}: ${r.state} refund text is not rendered on the page`);
      }
    }
    if (!html.includes(r.sourceUrl)) {
      fail(`${label}: ${r.state} source URL is not linked on the page`);
    }
    if (r.extraSourceUrl && !html.includes(r.extraSourceUrl)) {
      fail(`${label}: ${r.state} secondary source URL is not linked on the page`);
    }
    if (r.note && !flat.includes(norm(r.note))) {
      fail(`${label}: ${r.state} note is not rendered on the page`);
    }
  }

  // --- a verifiably absent rate must not read like an unread one ---
  if (states.some((r) => r.rateNotPrescribed) && !flat.includes('Not stated in these rules')) {
    fail(`${label}: a state prescribing no rate is not distinguished from one not yet read`);
  }

  // --- claims that must not appear without GPL legal approval ---
  const forbidden = [
    'guaranteed possession',
    'guarantee possession',
    'we promise',
    'penalty of ₹',
    'assured compensation',
    'no delay',
  ];
  for (const phrase of forbidden) {
    if (flat.toLowerCase().includes(phrase.toLowerCase())) {
      fail(`${label}: found unapproved claim phrase "${phrase}"`);
    }
  }

  // --- house style: no em dashes outside a verbatim quote ---
  // They read as machine-written, and the brand voice does not use them. The check
  // covers the WHOLE document, not just the visible prose: the meta description,
  // the og:* values and the JSON-LD are what search and social surfaces quote.
  // Verbatim statute quotes are exempt, because a quote is quoted as written.
  if (/&mdash;|&#8212;|&#x2014;/i.test(html)) {
    fail(`${label}: contains an em dash entity; rewrite the sentence instead`);
  }
  if (dashResidue(flat).includes('\u2014')) {
    fail(`${label}: em dash outside a verbatim quote, near "${dashContext(flat)}"`);
  }

  // --- sources must be cited ---
  for (const must of [
    'Real Estate (Regulation and Development) Act, 2016',
    'Section 18',
    'Rule 18',
    'Rule 19',
  ]) {
    if (!flat.includes(must)) fail(`${label}: missing required citation "${must}"`);
  }
}

// --- package-only checks ------------------------------------------------------
if (fs.existsSync(PACKAGED)) {
  const html = fs.readFileSync(PACKAGED, 'utf8');
  if (/\/_next\//.test(html)) fail('packaged: still references /_next/ paths');
  if (/(?:href|src)="\.\//.test(html)) {
    fail('packaged: uses relative "./" asset paths, which break at a canonical with no trailing slash');
  }
  // Every reference the browser will actually request has to resolve inside the
  // folder, or the page is not shareable as one unit. Two shapes are collected,
  // not one: HTML attributes, and url() inside CSS. The webfont lives only in
  // the second, and a missing woff2 falls back to a system font without any
  // error, so attribute-only checking passes a folder that is quietly broken.
  const SITE_ROOT = path.join(root, 'Deliverables_Transparency', 'site-root');
  const ASSET_PREFIX = `${ROUTE}/assets/`;

  // Only things the browser fetches. An <a href> is navigation, not an asset:
  // a link to a future /transparency hub must not read as a missing file.
  const RESOURCE_TAGS = /<(?:link|img|script|source|iframe|video|audio|embed)\b[^>]*>/gi;
  function resourceRefs(text) {
    const out = new Set();
    for (const tag of text.match(RESOURCE_TAGS) || []) {
      for (const m of tag.matchAll(/(?:href|src)="(\/[^"]*)"/g)) out.add(m[1]);
      for (const m of tag.matchAll(/srcset="([^"]*)"/g)) {
        for (const part of m[1].split(',')) {
          const url = part.trim().split(/\s+/)[0];
          if (url.startsWith('/')) out.add(url);
        }
      }
    }
    for (const m of text.matchAll(/url\((['"]?)(\/[^)'"]+)\1\)/g)) out.add(m[2]);
    return out;
  }

  function checkRefs(label, text) {
    for (const ref of resourceRefs(text)) {
      if (ref.startsWith('//')) {
        fail(`${label}: protocol-relative reference ${ref}; write the scheme`);
        continue;
      }
      if (!ref.startsWith(ASSET_PREFIX)) {
        fail(`${label}: reference ${ref} points outside ${ASSET_PREFIX}, so the folder is not self-contained`);
        continue;
      }
      if (!fs.existsSync(path.join(SITE_ROOT, ref))) {
        fail(`${label}: asset reference ${ref} has no file in the package`);
      }
    }
  }

  checkRefs('packaged', html);
  const packagedAssets = path.join(SITE_ROOT, ROUTE.slice(1), 'assets');
  if (fs.existsSync(packagedAssets)) {
    for (const f of fs.readdirSync(packagedAssets)) {
      if (!f.endsWith('.css')) continue;
      checkRefs(`packaged ${f}`, fs.readFileSync(path.join(packagedAssets, f), 'utf8'));
    }
  }

  // The sourcing travels with the page, so whoever receives the folder can
  // check a sentence on the page without access to the repository.
  for (const doc of ['sources-and-citations.md', 'editorial-review-and-handoff.md']) {
    if (!fs.existsSync(path.join(root, 'Deliverables_Transparency', doc))) {
      fail(`packaged: ${doc} missing; the folder must ship its own sourcing`);
    }
  }
  if (/<script[^>]*src=/.test(html)) fail('packaged: still loads a script; the page must work with JS off');

  const manifest = path.join(root, 'Deliverables_Transparency', 'release-manifest.json');
  if (!fs.existsSync(manifest)) fail('packaged: release-manifest.json missing');
  else {
    const m = JSON.parse(fs.readFileSync(manifest, 'utf8'));
    if (m.canonical !== CANONICAL) fail('packaged: manifest canonical disagrees');
    if (!Array.isArray(m.files) || m.files.length === 0) fail('packaged: manifest lists no files');
    for (const f of m.files || []) {
      if (!/^[0-9a-f]{64}$/.test(f.sha256)) fail(`packaged: bad checksum for ${f.path}`);
    }
  }
}

// --- cms-head.html becomes page source once the CMS pastes it in ----------------
const CMS_HEAD = path.join(root, 'Deliverables_Transparency', 'cms-head.html');
if (fs.existsSync(CMS_HEAD)) {
  const head = fs.readFileSync(CMS_HEAD, 'utf8');
  if (/&mdash;|&#8212;|&#x2014;/i.test(head)) {
    fail('cms-head: contains an em dash entity');
  }
  const flatHead = norm(head);
  if (dashResidue(flatHead).includes('\u2014')) {
    fail(`cms-head: em dash outside a verbatim quote, near "${dashContext(flatHead)}"`);
  }
}

if (failures.length > 0) {
  console.error('Transparency page validation failed:');
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}

const verifiedCount = states.filter((r) => r.verified).length;
const noRateCount = states.filter((r) => r.rateNotPrescribed).length;
const unreadCount = states.length - verifiedCount - noRateCount;
console.log(
  `Transparency page validation passed: canonical, single H1, draft noindex, @graph references, ` +
    `${faqs.length} FAQs matched to visible HTML, ${verifiedCount}/${states.length} state rules sourced to a rules PDF ` +
    `(${noRateCount} prescribing no rate, ${unreadCount} not read), ` +
    `no em dashes outside the verbatim quotes, and a JS-free, self-contained package.`,
);
