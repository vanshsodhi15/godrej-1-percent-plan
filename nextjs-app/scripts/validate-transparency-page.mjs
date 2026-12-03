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

/** Decode the entity set React emits, then flatten whitespace. */
function norm(s) {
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

const faqs = loadFaqs();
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
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const p = m[1];
    if (p.startsWith('/transparency/if-we-are-late/assets/')) {
      const f = path.join(root, 'Deliverables_Transparency', 'site-root', p);
      if (!fs.existsSync(f)) fail(`packaged: asset reference ${p} has no file in the package`);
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

if (failures.length > 0) {
  console.error('Transparency page validation failed:');
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}

console.log(
  `Transparency page validation passed: canonical, single H1, draft noindex, @graph references, ${faqs.length} FAQs matched to visible HTML, and a JS-free package.`,
);
