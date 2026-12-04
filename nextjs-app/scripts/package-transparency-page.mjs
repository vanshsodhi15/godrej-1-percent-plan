/**
 * Packages /transparency/if-we-are-late into a standalone folder Ethinos can
 * upload to the production host, in the same spirit as the Diwali packager.
 *
 * Differences from the legacy campaign packagers, deliberately:
 *   - Asset paths are ROOT-ABSOLUTE and route-scoped
 *     (/transparency/if-we-are-late/assets/...), not relative "./imgs/...".
 *     The canonical has no trailing slash, so a relative path would resolve
 *     against /transparency/ and 404.
 *   - globals.css is inlined, so the page renders even before the asset folder
 *     is wired up, and the stylesheet link is kept as a progressive extra.
 *   - The Next.js runtime is removed. The page needs no JavaScript: the FAQ
 *     accordion is native <details>/<summary>.
 *
 * Output: Deliverables_Transparency/
 *   site-root/transparency/if-we-are-late/index.html
 *   site-root/transparency/if-we-are-late/assets/...
 *   README.md              deployment instructions
 *   cms-head.html          head tags for a CMS that owns the route template
 *   release-manifest.json  file list with SHA-256 checksums
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const outDir = path.join(root, 'out');
const pkgDir = path.join(root, 'Deliverables_Transparency');

const ROUTE = '/transparency/if-we-are-late';
const ASSET_BASE = `${ROUTE}/assets`;
const SRC_HTML = path.join(outDir, 'transparency', 'if-we-are-late.html');

if (!fs.existsSync(SRC_HTML)) {
  console.error(`❌ ${path.relative(root, SRC_HTML)} not found. Did next build run?`);
  process.exit(1);
}

fs.rmSync(pkgDir, { recursive: true, force: true });
const routeDir = path.join(pkgDir, 'site-root', 'transparency', 'if-we-are-late');
const assetsDir = path.join(routeDir, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

let html = fs.readFileSync(SRC_HTML, 'utf8');

// --- 1. Copy referenced assets, rewrite to route-scoped absolute paths ------
const copied = [];
const assetRefs = new Set();
const assetRegex = /(?:href|src)="(\/(?:_next\/static|assets|assets_one_percent|assets_freedom)\/[^"?]+)/g;
for (const m of html.matchAll(assetRegex)) assetRefs.add(m[1]);

for (const ref of assetRefs) {
  const src = path.join(outDir, ref);
  if (!fs.existsSync(src)) continue;
  const fileName = path.basename(src);
  fs.copyFileSync(src, path.join(assetsDir, fileName));
  copied.push(fileName);
  // Replace every occurrence of this reference, query string or not.
  html = html.split(ref).join(`${ASSET_BASE}/${fileName}`);
}

// Favicon lives at the export root.
const favicon = path.join(outDir, 'favicon.ico');
if (fs.existsSync(favicon)) {
  fs.copyFileSync(favicon, path.join(assetsDir, 'favicon.ico'));
  copied.push('favicon.ico');
  html = html.split('href="/favicon.ico"').join(`href="${ASSET_BASE}/favicon.ico"`);
}

// --- 2. Inline globals.css so the page is readable standalone ---------------
// Comments are stripped: globals.css carries em dashes in its own comments, and
// this file is the page Ethinos uploads, so the page source should not contain them.
// Only comments are removed, so no rule and no rendered output can change.
const globalsCss = fs
  .readFileSync(path.join(root, 'src', 'styles', 'globals.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\n{3,}/g, '\n\n');
html = html.replace('</head>', `<style data-inlined="globals.css">${globalsCss}</style>\n</head>`);

// --- 3. Strip the Next.js runtime -------------------------------------------
html = html.replace(/<script id="__NEXT_DATA__" type="application\/json">[\s\S]*?<\/script>/g, '');
html = html.replace(/<script[^>]+src="[^"]*\/assets\/[^"]*\.js"[^>]*><\/script>/g, '');
html = html.replace(/<link rel="preload"[^>]*as="script"[^>]*\/?>/g, '');
// Remove any now-dangling .js assets from the package.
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
const headInner = headMatch ? headMatch[1] : '';
const cmsHead = headInner
  .replace(/<style data-inlined="globals\.css">[\s\S]*?<\/style>/g, '')
  .replace(/<link[^>]+rel="stylesheet"[^>]*\/?>/g, '')
  .replace(/<meta charSet[^>]*\/?>/gi, '')
  .trim();
fs.writeFileSync(
  path.join(pkgDir, 'cms-head.html'),
  `<!--\n  Head tags for ${ROUTE}.\n  Merge these into the CMS template for this route WITHOUT duplicating tags\n  the template already emits (title, description, canonical, og:*, JSON-LD).\n  If the template already emits a canonical or a robots meta, reconcile them.\n  Do not ship two.\n-->\n${cmsHead}\n`,
  'utf8',
);

// --- 5. README ---------------------------------------------------------------
const readme = `# Deployment package — ${ROUTE}

**Status: review-only, not approved for production.** The page is marked
\`noindex, nofollow\` and carries a visible editorial-review banner. Both come
from \`PUBLICATION.status = 'draft'\` in
\`nextjs-app/src/data/transparency-delay-content.ts\`. Do not strip either by
hand to pass a launch checklist — flip the status, supply the approval fields
and rebuild.

## What this is

A standalone static page restating a buyer's rights when possession is delayed,
built from the Real Estate (Regulation and Development) Act, 2016 and the
MahaRERA model Agreement for Sale, plus a per-state table of the prescribed
interest rate and refund deadline drawn from each state's own RERA rules.
Seven of the eight states are verified against the rules document itself
(Maharashtra, Tamil Nadu, Telangana, Haryana, West Bengal, Karnataka and
Delhi), each checked against that state's later amendment notifications. The
eighth, Uttar Pradesh, is shown as prescribing no rate, which is a finding from
reading the document rather than a gap. Every source is listed on the page
itself with the date it was read.

It has **not** been reviewed by Godrej Properties' legal team.

## What to upload

Upload the contents of \`site-root/\` to the matching path on the production
host, preserving the directory structure:

    site-root/transparency/if-we-are-late/index.html
    site-root/transparency/if-we-are-late/assets/...

Serve \`${ROUTE}\` (no trailing slash, no \`.html\`) from that \`index.html\`.

## Why the asset paths are absolute

Every asset reference in \`index.html\` is root-absolute and route-scoped, e.g.
\`${ASSET_BASE}/godrej_properties_logo.svg\`. The canonical URL has no trailing
slash, so relative paths would resolve against \`/transparency/\` and 404. Do not
rewrite them to relative paths.

The stylesheet is also inlined into the page, so it renders correctly even
before the asset folder is in place.

## No JavaScript required

The Next.js runtime has been removed. The FAQ accordion is a native
\`<details>\`/\`<summary>\` element, and every answer is present in the raw HTML
whether or not it is expanded. Verify with JavaScript disabled.

## If the CMS owns this route

Use \`cms-head.html\` and integrate the body content into the existing template,
retaining the site's own analytics, consent and navigation modules. The
standalone page deliberately does not include those. Reconcile canonical and
robots tags so the page emits exactly one of each.

## Before it goes live

- [ ] GPL legal review of every legal restatement on the page
- [ ] Confirm \`${ROUTE}\` is the approved final URL, and whether a
      \`/transparency\` hub will exist (it currently 404s, so the page's
      breadcrumb deliberately goes Home → this page)
- [ ] Re-verify each cited source URL and its "read on" date
- [ ] Re-check each state's rules for amendments notified after the dates on the page
- [ ] Legal sign-off specifically on the Uttar Pradesh note, which states that the
      English rules text published by UP-RERA prescribes no rate
- [ ] Confirm the grievance routing described in "How to raise a delay claim"
- [ ] Flip \`PUBLICATION.status\` to \`approved\`, record approver and date, rebuild
- [ ] Add the canonical to the sitemap with a truthful lastmod
- [ ] Link to it from a real navigation entry — a sitemap entry is not navigation

Publishing the page does not guarantee indexing, rich results or AI citations.
`;
fs.writeFileSync(path.join(pkgDir, 'README.md'), readme, 'utf8');

// --- 6. Manifest with checksums ---------------------------------------------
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
    return {
      path: rel,
      bytes: buf.length,
      sha256: crypto.createHash('sha256').update(buf).digest('hex'),
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

fs.writeFileSync(
  path.join(pkgDir, 'release-manifest.json'),
  `${JSON.stringify(
    {
      route: ROUTE,
      canonical: `https://www.godrejproperties.com${ROUTE}`,
      status: 'review-only-not-for-production',
      generatedBy: 'scripts/package-transparency-page.mjs',
      files,
    },
    null,
    2,
  )}\n`,
  'utf8',
);

console.log(
  `Transparency page packaged: ${files.length + 1} files; review-only-not-for-production.`,
);
