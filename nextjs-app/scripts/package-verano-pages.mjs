/**
 * Packages /gurugram/residential/godrej-verano/fact-book into a folder Ethinos
 * can upload, in the same shape as the transparency package.
 *
 * The one thing to be careful about here, and the reason this is not a copy of
 * that script: the fact book is a CHILD of a live page. The project page at
 * /gurugram/residential/godrej-verano is cited in hundreds of AI answers and
 * is already serving. So the page packages into fact-book/index.html and
 * nothing is ever written at the godrej-verano/ level. An index.html there
 * would replace the project page on upload. The release gate fails the build
 * if one appears.
 *
 * Output: Deliverables_Verano/
 *   site-root/gurugram/residential/godrej-verano/fact-book/index.html
 *   site-root/gurugram/residential/godrej-verano/fact-book/assets/...
 *   README.md                   what to upload, and what not to touch
 *   publishing-guidelines.md    sitemap, canonicals, cross-links, indexing
 *   cms-head.html               head tags if the CMS owns the route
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

const ROUTE = '/gurugram/residential/godrej-verano/fact-book';
const PROJECT_ROUTE = '/gurugram/residential/godrej-verano';
const ASSET_BASE = `${ROUTE}/assets`;
const SITE = 'https://www.godrejproperties.com';
const SRC_HTML = path.join(outDir, 'gurugram', 'residential', 'godrej-verano', 'fact-book.html');

if (!fs.existsSync(SRC_HTML)) {
  console.error(`❌ ${path.relative(root, SRC_HTML)} not found. Did next build run?`);
  process.exit(1);
}

fs.rmSync(pkgDir, { recursive: true, force: true });
const routeDir = path.join(pkgDir, 'site-root', ROUTE.slice(1));
const assetsDir = path.join(routeDir, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

let html = fs.readFileSync(SRC_HTML, 'utf8');

// --- 1. Inline globals.css, before asset collection -------------------------
// Comments are stripped: globals.css carries em dashes in its own comments and
// this file is what gets uploaded. Only comments go, so no rule changes. This
// runs first because the @font-face it brings in is the only reference to the
// webfont, and the collector below has to be able to see it.
const globalsCss = fs
  .readFileSync(path.join(root, 'src', 'styles', 'globals.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\n{3,}/g, '\n\n');
html = html.replace('</head>', `<style data-inlined="globals.css">${globalsCss}</style>\n</head>`);

// --- 2. Collect and rewrite assets ------------------------------------------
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
const copied = [];
function copyAsset(ref) {
  const src = path.join(outDir, ref);
  if (!fs.existsSync(src)) {
    console.error(`❌ ${ref} is referenced by the page but is not in out/. Refusing to ship an incomplete folder.`);
    process.exit(1);
  }
  const fileName = path.basename(src);
  fs.copyFileSync(src, path.join(assetsDir, fileName));
  if (!copied.includes(fileName)) copied.push(fileName);
}
function rewriteRefs(text, refs) {
  let out = text;
  for (const ref of refs) {
    const esc = ref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(`(["'(])${esc}`, 'g'), (_m, d) => `${d}${ASSET_BASE}/${path.basename(ref)}`);
  }
  return out;
}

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
  html = html.split('href="/favicon.ico"').join(`href="${ASSET_BASE}/favicon.ico"`);
}

// --- 3. Strip the Next.js runtime -------------------------------------------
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

// --- 4. cms-head.html --------------------------------------------------------
const headMatch = html.match(/<head>([\s\S]*?)<\/head>/);
const cmsHead = (headMatch ? headMatch[1] : '')
  .replace(/<style data-inlined="globals\.css">[\s\S]*?<\/style>/g, '')
  .replace(/<link[^>]+rel="stylesheet"[^>]*\/?>/g, '')
  .replace(/<meta charSet[^>]*\/?>/gi, '')
  .trim();
fs.writeFileSync(
  path.join(pkgDir, 'cms-head.html'),
  `<!--\n  Head tags for ${ROUTE}.\n  Merge into the CMS template for this route WITHOUT duplicating tags the\n  template already emits. If it emits its own canonical or robots meta,\n  reconcile them: ship exactly one of each.\n-->\n${cmsHead}\n`,
  'utf8',
);

// --- 5. README ---------------------------------------------------------------
fs.writeFileSync(
  path.join(pkgDir, 'README.md'),
  `# Deployment package for ${ROUTE}

**Status: review-only, not approved for production.** The page is marked
\`noindex, nofollow\` and carries a visible editorial-review banner. Both come
from \`PUBLICATION.status = 'draft'\`. The business has recorded sign-off as still
pending on project figures, on pricing and legal answers, and on the buyer Q&A.
Do not strip the banner or the robots tag by hand to pass a launch checklist.

## Read this before uploading

This page is a **child of a page that is already live**. The project page at
\`${PROJECT_ROUTE}\` serves today and is one of the most cited Godrej URLs in AI
answers. Upload the fact book into its own \`fact-book/\` directory and write
nothing at the \`godrej-verano/\` level:

    site-root/gurugram/residential/godrej-verano/fact-book/index.html   <- upload this
    site-root/gurugram/residential/godrej-verano/fact-book/assets/...   <- and these

An \`index.html\` placed one level up would replace the live project page. The
build fails if this package ever contains one.

Serve \`${ROUTE}\` with no trailing slash and no \`.html\`.

## What is in this folder

    site-root/.../fact-book/index.html    the page
    site-root/.../fact-book/assets/...    every asset it references
    cms-head.html                         head tags, if the CMS owns the route
    publishing-guidelines.md              sitemap, canonical, cross-links, indexing
    release-manifest.json                 file list with SHA-256 checksums
    README.md                             this file

The folder is self-contained. The release gate fails if any reference in the
page or its stylesheet has no matching file here, or points outside it.

## Why the asset paths are absolute

Every reference is root-absolute and route-scoped, for example
\`${ASSET_BASE}/godrej_properties_logo.svg\`. The canonical has no trailing slash,
so relative paths would resolve against \`${PROJECT_ROUTE}/\` and 404. Do not
rewrite them.

**Opening \`index.html\` by double-clicking shows no logo and a fallback font.**
That is the expected consequence of root-absolute paths over \`file://\`. To see
it as it will serve, run a static server from inside \`site-root/\`:

    cd site-root && python3 -m http.server 8080

## No JavaScript required

The Next.js runtime has been removed. The eight FAQs are native
\`<details>\`/\`<summary>\` elements and every answer is in the raw HTML whether or
not it is expanded. The page is a reference table; it needs no script. Verify
with JavaScript disabled.

## Before it goes live

- [ ] Godrej sign-off on project figures and sources
- [ ] Sales and Finance sign-off on the per-configuration price ranges, which are
      currently marked unapproved on the page
- [ ] Legal sign-off on the possession wording and on the approval status list
- [ ] Confirm \`${ROUTE}\` is the approved final URL
- [ ] Decide the open-space position, which the page currently leaves open
- [ ] Flip \`PUBLICATION.status\` to \`approved\`, record approver and date, rebuild
- [ ] Then follow \`publishing-guidelines.md\` in order

Publishing the page does not guarantee indexing, rich results or AI citations.
`,
  'utf8',
);

// --- 6. publishing-guidelines.md --------------------------------------------
fs.writeFileSync(
  path.join(pkgDir, 'publishing-guidelines.md'),
  `# Publishing guidelines for ${ROUTE}

For Ethinos. In order. Steps 1 and 2 come before the upload, and the reason is
in step 1.

## 1. Correct the parent before adding the child

The project page and the Haryana RERA filing are both read heavily by AI
assistants, and they currently give possession dates two months apart:
\`${PROJECT_ROUTE}\` publishes **June 2033**, and the RERA filing gives **31 August
2033** as the likely date of completing the project.

Publishing a third page while those two disagree adds a voice rather than
settling anything. Either align the project page with the filing, or keep both
and let this fact book carry the explanation, which is what it is written to do.
Confirm which, with the Projects team, before upload.

## 2. Keep one canonical per page

- This page is self-canonical to \`${SITE}${ROUTE}\`. It is a distinct document
  with its own purpose, not a duplicate of the project page, so do **not**
  canonicalise it to the parent to pass authority upward. That would remove it
  from results entirely.
- The parent keeps its own self-canonical at \`${SITE}${PROJECT_ROUTE}\`.
- Ship exactly one canonical and one robots meta. If the CMS template emits its
  own, reconcile rather than adding a second. \`cms-head.html\` is the merge
  source, not an additional block.
- While the page is a draft it emits \`noindex, nofollow\`. A \`noindex\` page must
  stay crawlable: do not also disallow the path in robots.txt, or the directive
  will never be read.

## 3. Cross-reference it both ways

A sitemap entry is not navigation, and a child linking up does not stop the
child being orphaned. Both directions are needed:

- **From the project page to the fact book.** A real, crawlable \`<a href>\` in
  the body, not a script-built tab. Suggested anchor: "Godrej Verano fact book:
  registered figures and sources". Place it near the compliances section, where
  a buyer looking for registration detail already is.
- **From the corridor page**, \`${SITE}/flats-in-golf-course-extension-road-gurugram\`,
  if that page lists project resources.
- **Already in the page**, outbound: the project page, the corridor page, the
  Haryana RERA filing, and \`${SITE}/transparency/if-we-are-late\` for the
  statutory position on delayed possession. Leave those in place; they are what
  makes the page usable as reference rather than marketing.

## 4. Sitemap

- Add \`${SITE}${ROUTE}\` to the XML sitemap **only once the draft is approved and
  the \`noindex\` is gone.** Listing a \`noindex\` URL asks Google to fetch a page
  it is then told to drop.
- Use a truthful \`lastmod\`, the date the content actually changed. Not the build
  timestamp, and not a bulk date applied across the file.
- Confirm the public \`/sitemap.xml\` actually serves the new entry after cache
  invalidation. A CMS screenshot is not evidence; fetch the URL.

## 5. Structured data

The page ships one JSON-LD block containing \`Organization\`, \`WebSite\`,
\`ApartmentComplex\`, \`WebPage\`, \`FAQPage\` and \`BreadcrumbList\`, generated from the
same data that renders the visible page, so the two cannot drift.

- Do not add a second FAQ block from the CMS. Two \`FAQPage\` nodes on one URL is
  a defect.
- The \`ApartmentComplex\` node carries the HRERA registration and the DTCP licence
  as \`identifier\` entries. Keep them; they are the strongest verification signal
  on the page.
- Validate with the Schema.org Validator and the Rich Results Test after upload.
  Both should be clean. FAQ markup describes the content; it does not entitle the
  page to a rich result.

## 6. Indexing, after approval only

1. Verify the live URL returns 200 with the approved content, and that the
   \`noindex\` is gone.
2. In Search Console, use URL Inspection on the exact canonical, run a live
   test, then request indexing.
3. Submit or resubmit the sitemap.
4. Record what the indexed report, the Google-selected canonical and the last
   crawl actually say. A green live test is not an indexed page.
5. Bing Webmaster Tools and IndexNow where available. IndexNow acceptance is not
   indexing, and neither is a Google submission.

Do not use the Indexing API for this page; it is not an eligible content type.
Repeated requests do not speed anything up.

## 7. Then the portal corrections

Once the fact book is live and approved, the four most-cited third-party pages
carry figures this page supersedes. Each gets a correction request pointing at
the fact book URL, with the specific figure to change:

- the possession date, where it still reads 2031 or a bare 2033
- the starting price, where it reads anything other than Rs 4.80 Cr onwards
- the land area, where the licensed 11.36 acres is quoted as the project area
- the unit count and tower count

Send the fact book URL as the citation. That is the point of having one.

## 8. What not to do

- Do not add a phone number or a sales pitch to the FAQ answers. They are written
  to be quoted, and a CTA inside an answer is what stops that.
- Do not replace the land-use table with a headline open-space percentage. Three
  different percentages are already in circulation and the table is the only
  sourced version.
- Do not strip the provenance labels. They are the reason an assistant can treat
  the page as a reference.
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
      route: ROUTE,
      canonical: `${SITE}${ROUTE}`,
      parentPage: `${SITE}${PROJECT_ROUTE}`,
      status: 'review-only-not-for-production',
      generatedBy: 'scripts/package-verano-pages.mjs',
      files,
    },
    null,
    2,
  )}\n`,
  'utf8',
);

console.log(`Verano fact book packaged: ${files.length + 1} files; review-only-not-for-production.`);
