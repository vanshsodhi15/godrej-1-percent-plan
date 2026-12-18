/**
 * Packages the two Godrej Verano fact book pages into one folder Ethinos can
 * upload:
 *
 *   <project>/<reference segment>/fact-book         what Verano is
 *   <project>/<reference segment>/delivery-record   whether Godrej delivers
 *
 * There are two pages because they answer two different questions, and the
 * combat strategy asks for both. They deliberately do not repeat each other:
 * the release gate measures the overlap between them and fails the build if
 * they converge.
 *
 * The one thing to be careful about, and the reason this is not a copy of the
 * transparency packager: both pages are CHILDREN of a page that is already
 * live. The project page at /gurugram/residential/godrej-verano is cited
 * heavily in AI answers and is serving today. So each page packages into its
 * own directory and nothing is ever written at the godrej-verano/ level. An
 * index.html there would replace the project page on upload. The release gate
 * fails the build if one appears.
 *
 * Output: Deliverables_Verano/
 *   site-root/<project>/<reference segment>/fact-book/index.html
 *   site-root/<project>/<reference segment>/fact-book/assets/...
 *   site-root/<project>/<reference segment>/delivery-record/index.html
 *   site-root/<project>/<reference segment>/delivery-record/assets/...
 *   README.md                   what to upload, and what not to touch
 *   publishing-guidelines.md    sitemap, canonicals, cross-links, indexing
 *   cms-head-fact-book.html     head tags if the CMS owns the route
 *   cms-head-delivery-record.html
 *   release-manifest.json       file list with SHA-256 checksums
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const outDir = path.join(root, 'out');
const pkgDir = path.join(root, 'Deliverables_Verano');

const SITE = 'https://www.godrejproperties.com';
const PROJECT_ROUTE = '/gurugram/residential/godrej-verano';
/* Must match REFERENCE_SEGMENT in src/data/verano-factbook-content.ts. The
   pages are exported by Next at PROJECT_ROUTE/<name>.html and published one
   level deeper, behind the proxy. */
const REFERENCE_SEGMENT = 'resources';
const FACT_BOOK_ROUTE = `${PROJECT_ROUTE}/${REFERENCE_SEGMENT}/fact-book`;
const DELIVERY_ROUTE = `${PROJECT_ROUTE}/${REFERENCE_SEGMENT}/delivery-record`;

const PAGES = [
  {
    route: FACT_BOOK_ROUTE,
    src: path.join(outDir, 'gurugram', 'residential', 'godrej-verano', 'fact-book.html'),
    cmsHead: 'cms-head-fact-book.html',
    label: 'fact book',
  },
  {
    route: DELIVERY_ROUTE,
    src: path.join(outDir, 'gurugram', 'residential', 'godrej-verano', 'delivery-record.html'),
    cmsHead: 'cms-head-delivery-record.html',
    label: 'delivery record',
  },
];

for (const p of PAGES) {
  if (!fs.existsSync(p.src)) {
    console.error(`❌ ${path.relative(root, p.src)} not found. Did next build run?`);
    process.exit(1);
  }
}

fs.rmSync(pkgDir, { recursive: true, force: true });

// globals.css, read once. Comments are stripped because globals.css carries em
// dashes in its own comments and the inlined copy is what gets uploaded. Only
// comments go, so no rule changes.
const globalsCss = fs
  .readFileSync(path.join(root, 'src', 'styles', 'globals.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\n{3,}/g, '\n\n');

// Both reference shapes, because the webfont is reachable only from inside CSS
// and a missing woff2 degrades silently in a browser.
const ASSET_DIRS = '(?:_next/static|assets|assets_one_percent|assets_freedom)';
const refRegex = new RegExp(
  `(?:href|src)="(/${ASSET_DIRS}/[^"?]+)` + `|url\\((['"]?)(/${ASSET_DIRS}/[^)'"?]+)`,
  'g',
);
function refsIn(text) {
  const out = new Set();
  for (const m of text.matchAll(refRegex)) out.add(m[1] || m[3]);
  return [...out].sort((a, b) => b.length - a.length);
}

function packPage({ route, src, cmsHead, label }) {
  const assetBase = `${route}/assets`;
  const routeDir = path.join(pkgDir, 'site-root', route.slice(1));
  const assetsDir = path.join(routeDir, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });

  let html = fs.readFileSync(src, 'utf8');

  // --- 1. Inline globals.css, before asset collection -----------------------
  // This runs first because the @font-face it brings in is the only reference
  // to the webfont, and the collector below has to be able to see it.
  html = html.replace('</head>', `<style data-inlined="globals.css">${globalsCss}</style>\n</head>`);

  // --- 2. Collect and rewrite assets ---------------------------------------
  const copied = [];
  const copyAsset = (ref) => {
    const from = path.join(outDir, ref);
    if (!fs.existsSync(from)) {
      console.error(
        `❌ ${ref} is referenced by the ${label} but is not in out/. Refusing to ship an incomplete folder.`,
      );
      process.exit(1);
    }
    const fileName = path.basename(from);
    fs.copyFileSync(from, path.join(assetsDir, fileName));
    if (!copied.includes(fileName)) copied.push(fileName);
  };
  const rewriteRefs = (text, refs) => {
    let out = text;
    for (const ref of refs) {
      const esc = ref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp(`(["'(])${esc}`, 'g'), (_m, d) => `${d}${assetBase}/${path.basename(ref)}`);
    }
    return out;
  };

  const htmlRefs = refsIn(html);
  for (const ref of htmlRefs) copyAsset(ref);
  html = rewriteRefs(html, htmlRefs);

  for (const f of fs.readdirSync(assetsDir)) {
    if (!f.endsWith('.css')) continue;
    const cssPath = path.join(assetsDir, f);
    const css = fs.readFileSync(cssPath, 'utf8');
    const cssRefs = refsIn(css);
    for (const ref of cssRefs) copyAsset(ref);
    fs.writeFileSync(cssPath, rewriteRefs(css, cssRefs), 'utf8');
  }

  const favicon = path.join(outDir, 'favicon.ico');
  if (fs.existsSync(favicon)) {
    fs.copyFileSync(favicon, path.join(assetsDir, 'favicon.ico'));
    copied.push('favicon.ico');
    html = html.split('href="/favicon.ico"').join(`href="${assetBase}/favicon.ico"`);
  }

  // --- 3. Strip the Next.js runtime ----------------------------------------
  html = html.replace(/<script id="__NEXT_DATA__" type="application\/json">[\s\S]*?<\/script>/g, '');
  html = html.replace(/<script[^>]+src="[^"]*\/assets\/[^"]*\.js"[^>]*><\/script>/g, '');
  html = html.replace(/<link rel="preload"[^>]*as="script"[^>]*\/?>/g, '');
  for (const f of fs.readdirSync(assetsDir)) {
    if (f.endsWith('.js')) {
      fs.rmSync(path.join(assetsDir, f));
      const i = copied.indexOf(f);
      if (i >= 0) copied.splice(i, 1);
    }
  }

  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');

  // --- 4. cms-head ----------------------------------------------------------
  const headMatch = html.match(/<head>([\s\S]*?)<\/head>/);
  const head = (headMatch ? headMatch[1] : '')
    .replace(/<style data-inlined="globals\.css">[\s\S]*?<\/style>/g, '')
    .replace(/<link[^>]+rel="stylesheet"[^>]*\/?>/g, '')
    .replace(/<meta charSet[^>]*\/?>/gi, '')
    .trim();
  fs.writeFileSync(
    path.join(pkgDir, cmsHead),
    `<!--\n  Head tags for ${route}.\n  Merge into the CMS template for this route WITHOUT duplicating tags the\n  template already emits. If it emits its own canonical or robots meta,\n  reconcile them: ship exactly one of each.\n-->\n${head}\n`,
    'utf8',
  );

  return { route, assets: copied.length };
}

const packed = PAGES.map(packPage);

// --- 5. README ---------------------------------------------------------------
fs.writeFileSync(
  path.join(pkgDir, 'README.md'),
  `# Godrej Verano: two pages for upload

Two reference pages, built from the figures the business supplied in the Verano
factbook. Where a row was left open, the figure comes from Godrej's own
published pages or from the Haryana RERA registration, and each page carries
numbered references at the foot.

## The two pages

    ${FACT_BOOK_ROUTE}
        Godrej Verano fact book. Price, possession, carpet areas by plan type,
        the three clubs, location and distances, the payment plan, approvals
        with dates and the RERA registration.

    ${DELIVERY_ROUTE}
        The Godrej Properties delivery record in Gurugram. All 18 projects with
        the possession date published for each.

They answer different questions and do not repeat each other. The build
measures their overlap and fails if they converge, so please do not harmonise
them by copying sections across.

## Read this before uploading

Both pages are **children of a page that is already live**. The project page at
\`${PROJECT_ROUTE}\` serves today and is one of the most cited Godrej URLs in AI
answers. Upload each page into its own directory and write nothing at the
\`godrej-verano/\` level:

    site-root${FACT_BOOK_ROUTE}/index.html        <- upload
    site-root${FACT_BOOK_ROUTE}/assets/...        <- and these
    site-root${DELIVERY_ROUTE}/index.html  <- upload
    site-root${DELIVERY_ROUTE}/assets/...  <- and these

An \`index.html\` placed one level up would replace the live project page. The
build fails if this package ever contains one.

Serve both routes with no trailing slash and no \`.html\`.

## What is in this folder

    site-root/.../fact-book/index.html        the fact book
    site-root/.../delivery-record/index.html  the delivery record
    site-root/.../*/assets/...                every asset each page references
    cms-head-fact-book.html                   head tags, if the CMS owns the route
    cms-head-delivery-record.html             the same, for the delivery record
    publishing-guidelines.md                  sitemap, canonical, cross-links, indexing
    release-manifest.json                     file list with SHA-256 checksums
    README.md                                 this file

Each page's assets sit under its own route rather than in a shared directory,
so either page can be uploaded, moved or rolled back on its own.

## Why the asset paths are absolute

Every reference is root-absolute and route-scoped, for example
\`${FACT_BOOK_ROUTE}/assets/godrej_properties_logo.svg\`. The canonicals have no
trailing slash, so relative paths would resolve against \`${PROJECT_ROUTE}/\` and
404. Do not rewrite them.

**Opening \`index.html\` by double-clicking shows no logo and a fallback font.**
That is the expected consequence of root-absolute paths over \`file://\`. To see
either page as it will serve, run a static server from inside \`site-root/\`:

    cd site-root && python3 -m http.server 8080

Then open \`http://localhost:8080${FACT_BOOK_ROUTE}/\`.

## No JavaScript required

The Next.js runtime has been removed. The FAQs are native
\`<details>\`/\`<summary>\` elements and every answer is in the raw HTML whether
or not it is expanded. The section navigation is plain anchor links. Verify
with JavaScript disabled.

## Two things to settle before upload

- The project page still publishes **June 2033** for possession. The business
  has settled on **31 August 2033**, which is what both new pages carry. Align
  the project page.
- The 4 BHK and 5 BHK price ranges are not on the pages yet, because the
  business has not released them. The cards say price on request. Send the
  ranges and they go in.

Publishing these pages does not guarantee indexing, rich results or AI citations.
`,
  'utf8',
);

// --- 6. publishing-guidelines.md --------------------------------------------
fs.writeFileSync(
  path.join(pkgDir, 'publishing-guidelines.md'),
  `# Publishing guidelines

For Ethinos. Covers both pages:

- \`${FACT_BOOK_ROUTE}\`
- \`${DELIVERY_ROUTE}\`

In order. Steps 1 and 2 come before the upload, and the reason is in step 1.

## 1. Correct the parent before adding the children

The project page and the Haryana RERA filing are both read heavily by AI
assistants, and they currently give possession dates two months apart:
\`${PROJECT_ROUTE}\` publishes **June 2033**, and the RERA filing gives **31 August
2033** as the likely date of completing the project.

The business has settled this: **31 August 2033 is the answer**, and both new
pages state it. Align the project page to the filed date before or with this
upload. Publishing two more pages while the parent still says something else
adds voices rather than settling anything.

## 2. Keep one canonical per page

- Each page is self-canonical: \`${SITE}${FACT_BOOK_ROUTE}\` and
  \`${SITE}${DELIVERY_ROUTE}\`. Each is a distinct document with its own purpose,
  not a duplicate of the project page or of each other, so do **not**
  canonicalise either to the parent to pass authority upward. That removes it
  from results entirely.
- Do not canonicalise the delivery record to the fact book. They answer
  different questions and both should be retrievable.
- The parent keeps its own self-canonical at \`${SITE}${PROJECT_ROUTE}\`.
- Ship exactly one canonical and one robots meta per page. If the CMS template
  emits its own, reconcile rather than adding a second. The \`cms-head-*.html\`
  files are merge sources, not additional blocks.
- Do not disallow either path in robots.txt. A page that is blocked from
  crawling cannot be indexed, however good its markup is.

## 3. Cross-reference them

A sitemap entry is not navigation, and a child linking up does not stop the
child being orphaned. All of these are needed:

- **From the project page to both children.** Real, crawlable \`<a href>\` links
  in the body, not script-built tabs. Suggested anchors: "Godrej Verano fact
  book: registered figures and sources" and "Godrej delivery record in
  Gurugram". Place them near the compliances section, where a buyer looking for
  registration detail already is.
- **Between the two children.** Already in place in both directions: the fact
  book links to the delivery record where it declines to answer the delivery
  question, and the delivery record links to the fact book for Verano's
  registered detail. Keep both links.
- **From the corridor page**, \`${SITE}/flats-in-golf-course-extension-road-gurugram\`,
  if that page lists project resources.
- **Already in the pages**, outbound: the project page, the corridor page, the
  Haryana RERA filing, and \`${SITE}/transparency/if-we-are-late\` for the
  statutory position on delayed possession. Leave those in place; they are what
  makes these pages usable as reference rather than marketing.

## 4. Sitemap

- Add both URLs to the XML sitemap as part of this release.
- Use a truthful \`lastmod\` per URL, the date that page's content actually
  changed. Not the build timestamp, and not a bulk date applied across the file.
  The delivery record will change more often than the fact book, because it
  tracks 18 projects; give it its own real \`lastmod\` each time.
- Confirm the public \`/sitemap.xml\` actually serves both new entries after cache
  invalidation. A CMS screenshot is not evidence; fetch the URL.

## 5. Structured data

Each page ships one JSON-LD block, generated from the same data that renders the
visible page, so the two cannot drift.

- The fact book carries \`Organization\`, \`WebSite\`, \`ApartmentComplex\`,
  \`WebPage\`, \`FAQPage\` and \`BreadcrumbList\`.
- The delivery record carries \`Organization\`, \`WebSite\`, \`WebPage\`, \`ItemList\`
  of the 18 Gurugram projects, \`FAQPage\` and \`BreadcrumbList\`.
- Do not add a second FAQ block from the CMS. Two \`FAQPage\` nodes on one URL is
  a defect.
- The \`ApartmentComplex\` node carries the HRERA registration and the DTCP licence
  as \`identifier\` entries. Keep them; they are the strongest verification signal
  on the fact book.
- Validate each URL with the Schema.org Validator and the Rich Results Test after
  upload. Both should be clean. FAQ markup describes the content; it does not
  entitle a page to a rich result.

## 6. Indexing

Per page, in this order:

1. Verify the live URL returns 200 with the right content.
2. In Search Console, use URL Inspection on the exact canonical, run a live
   test, then request indexing.
3. Submit or resubmit the sitemap.
4. Record what the indexed report, the Google-selected canonical and the last
   crawl actually say. A green live test is not an indexed page.
5. Bing Webmaster Tools and IndexNow where available. IndexNow acceptance is not
   indexing, and neither is a Google submission.

Do the fact book first and the delivery record second.

Do not use the Indexing API for these pages; they are not an eligible content
type. Repeated requests do not speed anything up.

## 7. Then the portal corrections

Once the fact book is live and approved, the most-cited third-party pages carry
figures it supersedes. Each gets a correction request pointing at the fact book
URL, with the specific figure to change:

- the possession date, where it still reads 2031 or a bare 2033
- the starting price, where it reads anything other than Rs 4.80 Cr onwards
- the land area, where the licensed 11.36 acres is quoted as the project area
- the unit count (630) and tower count (4)

Send the fact book URL as the citation. That is the point of having one.

## 8. What not to do

- Do not merge the two pages, and do not copy sections between them. The build
  measures their overlap and fails above a chrome allowance. They are separate
  because a buyer asking "what is this project" and a buyer asking "does this
  developer deliver" are two different people.
- Do not add a phone number or a sales pitch to the FAQ answers. They are written
  to be quoted, and a CTA inside an answer is what stops that.
- Do not call Godrej Verano a low density project, and do not publish any
  statement that all approvals are in place. Both are explicit instructions from
  the business in the Verano factbook, and the build fails if either appears.
- Do not add figures from broker or listing sites. The build fails if one is
  cited. If a number is missing, ask the business for it.
- Do not remove the references at the foot of either page. They are what lets an
  assistant treat these pages as sources.
- Do not reuse this package at the domain root, or at \`${PROJECT_ROUTE}\`.
`,
  'utf8',
);

// --- 7. Manifest with checksums ---------------------------------------------
function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}
const files = walk(pkgDir)
  .map((p) => {
    const rel = path.relative(pkgDir, p).split(path.sep).join('/');
    const buf = fs.readFileSync(p);
    return { path: rel, bytes: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex') };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

fs.writeFileSync(
  path.join(pkgDir, 'release-manifest.json'),
  `${JSON.stringify(
    {
      pages: packed.map((p) => ({ route: p.route, canonical: `${SITE}${p.route}`, assets: p.assets })),
      parentPage: `${SITE}${PROJECT_ROUTE}`,
      status: 'content-approved-by-business-2026-12-18',
      generatedBy: 'scripts/package-verano-pages.mjs',
      files,
    },
    null,
    2,
  )}\n`,
  'utf8',
);

console.log(
  `Verano pages packaged: ${PAGES.length} pages, ${files.length + 1} files; content approved by business 18 Dec 2026.`,
);
