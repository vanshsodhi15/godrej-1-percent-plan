/**
 * Packages the Santorra at Godrej MSR City fact book into one folder Ethinos can upload:
 *
 *   <project>/<reference segment>/fact-book
 *
 * Same shape as the Verano pack, and the same hazard: this page is a CHILD of
 * a page that is already live and heavily cited. The project page at
 * /hyderabad/residential/godrej-epoque is serving today, so the page packages
 * into its own directory and nothing is ever written at the santorra-at-godrej-msr-city/
 * level. An index.html there would replace the project page on upload, and the
 * release gate fails the build if one appears.
 *
 * The exported page carries a preview noindex, because the production URL does
 * not serve yet and the Vercel preview is crawlable. The packaged copy is the
 * production copy, so the noindex is stripped here and the gate fails if it
 * survives into the handoff or if it is missing from the preview.
 *
 * Emits:
 *   site-root/<route>/index.html   the page, JS free, assets inlined or local
 *   site-root/<route>/assets/...   its CSS, fonts and images
 *   cms-head-fact-book.html        head tags if the CMS owns the route
 *   README.md                      what to upload, and what not to touch
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const outDir = path.join(root, 'out');
const pkgDir = path.join(root, 'Deliverables_Santorra');

const SITE = 'https://www.godrejproperties.com';
const PROJECT_ROUTE = '/bengaluru/residential/santorra-at-godrej-msr-city';
/* One segment, same as Verano, behind the reverse proxy. Agreed with Ethinos on
   31 December 2026: every fact book uses `/resources/fact-book`. */
const REFERENCE_SEGMENT = 'resources';
const FACT_BOOK_ROUTE = `${PROJECT_ROUTE}/${REFERENCE_SEGMENT}/fact-book`;

const PAGES = [
  {
    route: FACT_BOOK_ROUTE,
    src: path.join(outDir, 'bengaluru/residential/santorra-at-godrej-msr-city/factbook.html'),
    cmsHead: 'cms-head-fact-book.html',
    label: 'fact book',
  },
];

for (const p of PAGES) {
  if (!fs.existsSync(p.src)) {
    console.error(`❌ ${path.relative(root, p.src)} not found. Did next build run?`);
    process.exit(1);
  }
}

fs.rmSync(pkgDir, { recursive: true, force: true });

const globalsCss = fs
  .readFileSync(path.join(root, 'src', 'styles', 'globals.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\n{3,}/g, '\n\n');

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

  // The preview noindex must be present in the export and absent from the pack.
  if (!/name="robots"[^>]*content="noindex/.test(html)) {
    console.error(`❌ the exported ${label} carries no preview noindex. Refusing to package.`);
    process.exit(1);
  }
  html = html.replace(/<meta name="robots"[^>]*>/g, '');

  html = html.replace('</head>', `<style data-inlined="globals.css">${globalsCss}</style>\n</head>`);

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
      out = out.replace(
        new RegExp(`(["'(])${esc}`, 'g'),
        (_m, d) => `${d}${assetBase}/${path.basename(ref)}`,
      );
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

  html = html.replace(
    /<script id="__NEXT_DATA__" type="application\/json">[\s\S]*?<\/script>/g,
    '',
  );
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

fs.writeFileSync(
  path.join(pkgDir, 'README.md'),
  `# Santorra at Godrej MSR City fact book: upload instructions

One page, to be served at:

    ${FACT_BOOK_ROUTE}

## The one thing to be careful about

\`${PROJECT_ROUTE}\` serves today and is a live, cited Godrej URL. Nothing in this
folder belongs at that level. Upload the directory below it and leave the
project page alone.

    site-root${FACT_BOOK_ROUTE}/index.html        <- upload
    site-root${FACT_BOOK_ROUTE}/assets/...        <- and these

There is no \`index.html\` anywhere else in \`site-root\`. If you find one at the
\`santorra-at-godrej-msr-city/\` level, stop: it is not from this folder.

## What is in here

    site-root/                                this is the upload tree
    cms-head-fact-book.html                   head tags, if the CMS owns the route
    README.md                                 this file

## Notes

The page is static HTML. There is no JavaScript: every answer, table and FAQ is
in the markup, which is the point of the page. Do not add a script to make the
FAQs expand. They are \`<details>\` elements and already work without one.

Asset paths are absolute from the site root, for example
\`${FACT_BOOK_ROUTE}/assets/godrej_properties_logo.svg\`. The canonical has no
trailing slash, so relative paths would resolve against \`${PROJECT_ROUTE}/\` and
break. Keep the paths as they are.

The canonical is \`${SITE}${FACT_BOOK_ROUTE}\`. Ship exactly one canonical and no
robots meta: this copy is the production copy and is meant to be indexed.

To check it locally before uploading:

    cd site-root && python3 -m http.server 8080

Then open \`http://localhost:8080${FACT_BOOK_ROUTE}/\`.

Prepared from the build on ${new Date().toISOString().slice(0, 10)}.
`,
  'utf8',
);

const total = packed.reduce((n, p) => n + p.assets, 0);
console.log(
  `Santorra pages packaged: ${packed.length} page, ${total} assets; production copy, noindex stripped.`,
);
