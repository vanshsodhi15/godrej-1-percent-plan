/**
 * Packages the two Godrej Verano Project Highlights posts for Ethinos.
 *
 *   /project-highlights/godrej-verano-gcer-density-and-open-space-study
 *   /project-highlights/godrej-verano-possession-date-explained
 *
 * Both are NEW children of the Project Highlights hub, which is already live
 * and already lists articles. Nothing here is ever written at the
 * project-highlights/ level: an index.html there would replace the hub
 * listing. The release gate fails the build if one appears.
 *
 * The preview carries <meta name="robots" content="noindex, nofollow"> because
 * the Vercel copy is crawlable while the production URL does not serve yet.
 * This packager strips it, so the copy that goes live is index-ready, and
 * scripts/validate-verano-blogs.mjs asserts both halves of that.
 *
 * Output: Deliverables_Verano_Blogs/
 *   site-root/project-highlights/<slug>/index.html   the page
 *   site-root/project-highlights/<slug>/assets/...   everything it references
 *   <slug>.md                                        exact content, for review
 *   <slug>-cms-head.html                             head tags if the CMS owns the route
 *   README.md                                        what to upload, and what not to touch
 *   how-to-use-the-md.md                             plain English note for the agency
 *   publishing-note.md                               canonical, links, sitemap, indexing
 *   release-manifest.json                            file list with SHA-256 checksums
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const outDir = path.join(root, 'out');
const pkgDir = path.join(root, 'Deliverables_Verano_Blogs');

const SITE = 'https://www.godrejproperties.com';
const HUB_ROUTE = '/project-highlights';
/* Must match REFERENCE_SEGMENT in src/data/verano-factbook-content.ts. */
const REFERENCE_BASE = `${SITE}/gurugram/residential/godrej-verano/resources`;

const PAGES = [
  {
    slug: 'godrej-verano-gcer-density-and-open-space-study',
    label: 'density and open space study',
    summary:
      'A comparison of five Golf Course Extension Road projects built from the Form REP-I each one filed with the Haryana Real Estate Regulatory Authority, Gurugram.',
  },
  {
    slug: 'godrej-verano-possession-date-explained',
    label: 'possession date explained',
    summary:
      'What the declared completion date in a Haryana RERA filing commits a promoter to, what Godrej Verano’s is, and how a buyer can check any Gurugram project.',
  },
].map((p) => ({
  ...p,
  route: `${HUB_ROUTE}/${p.slug}`,
  src: path.join(outDir, 'project-highlights', `${p.slug}.html`),
  cmsHead: `${p.slug}-cms-head.html`,
}));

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

/* ------------------------------------------------ HTML to Markdown, exactly */

const ENT = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&rsquo;': '’',
  '&lsquo;': '‘',
  '&rdquo;': '”',
  '&ldquo;': '“',
  '&nbsp;': ' ',
  '&ndash;': '–',
  '&hellip;': '…',
  '&middot;': '·',
};
function decode(s) {
  let out = s;
  for (const [k, v] of Object.entries(ENT)) out = out.split(k).join(v);
  return out.replace(/&#(\d+);/g, (_m, d) => String.fromCharCode(Number(d)));
}

/** Inline markup only: links, bold, italic. Everything else is dropped. */
function inline(frag) {
  let s = frag
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_m, href, body) => {
      const label = inline(body).trim();
      if (!label) return '';
      return href.startsWith('#') ? label : `[${label}](${href})`;
    })
    .replace(/<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>/g, (_m, b) => `**${inline(b).trim()}**`)
    .replace(/<(?:em|i)\b[^>]*>([\s\S]*?)<\/(?:em|i)>/g, (_m, b) => `*${inline(b).trim()}*`)
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<[^>]+>/g, '');
  return decode(s).replace(/[ \t ]+/g, ' ');
}

function cells(rowHtml) {
  return [...rowHtml.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g)].map((m) =>
    inline(m[1]).trim().replace(/\|/g, '\\|'),
  );
}

function tableToMd(tableHtml) {
  const lines = [];
  const caption = tableHtml.match(/<caption\b[^>]*>([\s\S]*?)<\/caption>/);
  const headRow = tableHtml.match(/<thead\b[^>]*>[\s\S]*?<tr\b[^>]*>([\s\S]*?)<\/tr>/);
  const bodyBlock = tableHtml.match(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/);
  const head = headRow ? cells(headRow[1]) : [];
  const rows = bodyBlock
    ? [...bodyBlock[1].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map((m) => cells(m[1]))
    : [];
  if (caption) lines.push(`*${inline(caption[1]).trim()}*`, '');
  if (head.length) {
    lines.push(`| ${head.join(' | ')} |`);
    lines.push(`|${head.map(() => ' --- ').join('|')}|`);
  }
  for (const r of rows) {
    const padded = [...r];
    while (head.length && padded.length < head.length) padded.push('');
    lines.push(`| ${padded.join(' | ')} |`);
  }
  return lines.join('\n');
}

function listToMd(listHtml, ordered) {
  const items = [...listHtml.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => inline(m[1]).trim());
  return items.map((t, i) => `${ordered ? `${i + 1}.` : '-'} ${t}`).join('\n');
}

/** Walks the article body in document order and emits Markdown. */
function htmlToMarkdown(html, page) {
  const bodyStart = html.indexOf('<div class="vr">');
  const body = bodyStart > -1 ? html.slice(bodyStart) : html;

  const blocks = [];
  const pattern =
    /<h1\b[^>]*>([\s\S]*?)<\/h1>|<h2\b[^>]*>([\s\S]*?)<\/h2>|<h3\b[^>]*>([\s\S]*?)<\/h3>|<table\b[\s\S]*?<\/table>|<div class="vr-heads">[\s\S]*?<\/header>|<ol\b[^>]*>[\s\S]*?<\/ol>|<ul\b[^>]*>[\s\S]*?<\/ul>|<details\b[^>]*>[\s\S]*?<\/details>|<p\b[^>]*>([\s\S]*?)<\/p>/g;

  const seenNav = new Set();
  for (const m of body.matchAll(pattern)) {
    const chunk = m[0];
    if (chunk.startsWith('<h1')) {
      blocks.push(`# ${inline(m[1]).trim()}`);
    } else if (chunk.startsWith('<h2')) {
      blocks.push(`## ${inline(m[2]).trim()}`);
    } else if (chunk.startsWith('<h3')) {
      blocks.push(`### ${inline(m[3]).trim()}`);
    } else if (chunk.startsWith('<table')) {
      blocks.push(tableToMd(chunk));
    } else if (chunk.startsWith('<div class="vr-heads"')) {
      /* The hero stat strip. Four figures the page leads with, so they belong
         in the reviewed copy; emitted as a list because the strip has no
         header words of its own to borrow. */
      const stats = [...chunk.matchAll(
        /<b>([\s\S]*?)<\/b><span>([\s\S]*?)<\/span><em>([\s\S]*?)<\/em>/g,
      )].map(([, value, label, note]) => {
        const l = inline(label).trim().replace(/\.$/, '');
        const n = inline(note).trim().replace(/\.$/, '');
        return `- **${inline(value).trim()}**: ${l}. ${n}.`;
      });
      if (stats.length) blocks.push(stats.join('\n'));
    } else if (chunk.startsWith('<details')) {
      const q = chunk.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/);
      const a = chunk.match(/<p class="ans"[^>]*>([\s\S]*?)<\/p>/);
      if (q && a) blocks.push(`**${inline(q[1]).trim()}**\n\n${inline(a[1]).trim()}`);
    } else if (chunk.startsWith('<ol') || chunk.startsWith('<ul')) {
      /* The in-page nav and the breadcrumb are navigation, not content. */
      const md = listToMd(chunk, chunk.startsWith('<ol'));
      const isNav = /href="#/.test(chunk) && !/<p\b/.test(chunk) && md.split('\n').length > 4;
      if (!isNav && md.trim() && !seenNav.has(md)) {
        seenNav.add(md);
        blocks.push(md);
      }
    } else if (chunk.startsWith('<p')) {
      const t = inline(m[4]).trim();
      if (t) blocks.push(t);
    }
  }

  const canonical = `${SITE}${page.route}`;
  const title = (html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/) || [, ''])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [, ''])[1];

  const front = [
    `<!--`,
    `  Exact public-facing content for review and for the CMS.`,
    `  Page:        ${canonical}`,
    `  Slug:        ${page.slug}`,
    `  Hub:         ${SITE}${HUB_ROUTE}`,
    `  SEO title:   ${decode(title)}`,
    `  Meta description:`,
    `    ${decode(desc)}`,
    ``,
    `  This file is the visible copy only. Head tags and JSON-LD are in`,
    `  ${page.cmsHead}. Every FAQ answer below also appears word for word in`,
    `  the page HTML and in the FAQPage schema; the release gate checks that.`,
    `-->`,
    '',
  ].join('\n');

  return `${front}${blocks.join('\n\n')}\n`;
}

/* ------------------------------------------------------------- pack a page */

function packPage(page) {
  const { route, src, cmsHead, label, slug } = page;
  const assetBase = `${route}/assets`;
  const routeDir = path.join(pkgDir, 'site-root', route.slice(1));
  const assetsDir = path.join(routeDir, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });

  let html = fs.readFileSync(src, 'utf8');

  /* The markdown is taken from the exported page before anything is stripped,
     so the reviewed copy is exactly what the preview shows. */
  const markdown = htmlToMarkdown(html, page);
  fs.writeFileSync(path.join(pkgDir, `${slug}.md`), markdown, 'utf8');

  html = html.replace('</head>', `<style data-inlined="globals.css">${globalsCss}</style>\n</head>`);

  const copied = [];
  const copyAsset = (ref) => {
    const from = path.join(outDir, ref);
    if (!fs.existsSync(from)) {
      console.error(`❌ ${ref} is referenced by the ${label} but is not in out/.`);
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

  /* Strip the Next.js runtime: the uploaded page needs no JavaScript. */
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

  /* Strip the preview noindex. The production URL is meant to be indexed, and
     leaving this in would quietly suppress the page after upload. */
  const before = html;
  html = html.replace(/\s*<meta\b[^>]*\bname="robots"[^>]*>/g, '');
  if (html === before) {
    console.error(`❌ the ${label} carried no preview robots meta to strip. Check the page.`);
    process.exit(1);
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
    `<!--\n  Head tags for ${route}.\n  Merge into the CMS template for this route WITHOUT duplicating tags the\n  template already emits. If it emits its own canonical, description or robots\n  meta, reconcile them: ship exactly one of each. This page must NOT carry a\n  noindex in production.\n-->\n${head}\n`,
    'utf8',
  );

  return { route, assets: copied.length, markdownBytes: Buffer.byteLength(markdown) };
}

const packed = PAGES.map(packPage);

/* ------------------------------------------------------------------ README */

fs.writeFileSync(
  path.join(pkgDir, 'README.md'),
  `# Godrej Verano: two Project Highlights posts for upload

Two posts for the Project Highlights hub. Both are built from filings made with
the Haryana Real Estate Regulatory Authority, Gurugram, and both carry numbered
sources at the foot with a link to every filing cited.

## The two posts

    ${PAGES[0].route}
        ${PAGES[0].summary}

    ${PAGES[1].route}
        ${PAGES[1].summary}

They answer different questions and do not repeat each other, nor do they
repeat the Godrej Verano fact book or delivery record. The build measures the
overlap between all four pages and fails if any pair converges, so please do
not harmonise them by copying sections across.

## Read this before uploading

Both posts are **children of a hub that is already live**. The Project
Highlights listing at \`${HUB_ROUTE}\` serves today. Upload each post into its
own directory and write nothing at the \`project-highlights/\` level:

    site-root/project-highlights/${PAGES[0].slug}/index.html   <- upload
    site-root/project-highlights/${PAGES[0].slug}/assets/...   <- and these
    site-root/project-highlights/${PAGES[1].slug}/index.html   <- upload
    site-root/project-highlights/${PAGES[1].slug}/assets/...   <- and these

An \`index.html\` placed one level up would replace the live hub listing. The
build fails if this package ever contains one.

Serve both routes with no trailing slash and no \`.html\`.

## Indexing

The preview copies on Vercel carry \`<meta name="robots" content="noindex,
nofollow">\`, because the preview is crawlable while these production URLs do
not serve yet. **The copies in this package have that tag removed and must stay
that way.** If the CMS template emits its own robots meta, make sure the live
pages end up with no noindex and no snippet restriction.

## What is in this folder

    site-root/project-highlights/<slug>/index.html   the post
    site-root/project-highlights/<slug>/assets/...   every asset it references
    <slug>.md                                        exact visible copy, for review
    <slug>-cms-head.html                             head tags, if the CMS owns the route
    how-to-use-the-md.md                             plain English note for whoever fills the template
    publishing-note.md                               canonical, links, sitemap, indexing
    release-manifest.json                            every file with its SHA-256

Each \`.md\` is the visible copy only and is what the business reviews. The head
tags and the JSON-LD are in the matching \`-cms-head.html\`. Every FAQ answer in
the schema also appears word for word in the visible HTML; the release gate
checks that and fails the build otherwise.

Nothing in this folder is a public page except the two \`index.html\` files and
their assets. Do not upload this README, the \`.md\` files, the publishing note
or the manifest.
`,
  'utf8',
);

/* --------------------------------------- plain English note for the agency */

fs.writeFileSync(
  path.join(pkgDir, 'how-to-use-the-md.md'),
  `# How to use the .md files

For whoever is filling the blog template. Five things, in plain English.

1. **Paste the copy as it is.** Do not reword, reorder, shorten or add to it.
   Every number in these posts is read from a public RERA filing and is linked
   to it, so an edit that looks harmless can make a sourced sentence wrong.
   Send changes back to us instead of making them in the template.

2. **Keep every link, with the same words linked.** The links are part of the
   content, not decoration. Several of them point at pages that go live at the
   same time as these two, so a link that looks broken today is correct. Use
   the exact URLs in the file and do not shorten, redirect or track them.

3. **The comment block at the top of each file is not body copy.** It holds the
   SEO title, the meta description and the slug. Put those in the template's
   SEO fields and do not publish the block.

4. **Tables stay tables and FAQs stay readable text.** Put the tables in as
   real tables with their header row, not as images or screenshots. The FAQs
   can sit in an accordion, but each answer must be in the page's HTML whether
   or not a reader clicks, not loaded afterwards. The bold line before each
   answer is the question.

5. **Add the head file, and check one thing afterwards.** Each post has a
   matching \`<slug>-cms-head.html\` with its canonical tag and its structured
   data. Add it, and if the template already produces its own FAQ structured
   data, keep only one. Once the page is up, confirm it is not set to noindex.

Anything unclear, ask before publishing rather than after.
`,
  'utf8',
);

/* ------------------------------------------------------- publishing note */

fs.writeFileSync(
  path.join(pkgDir, 'publishing-note.md'),
  `# Publishing note

## Canonicals

Each post is self-canonical to its own absolute URL, no trailing slash:

    ${SITE}${PAGES[0].route}
    ${SITE}${PAGES[1].route}

These are already in the packaged HTML. If the CMS emits its own canonical,
reconcile so exactly one is served, pointing at the URL above.

## Links that need to exist after upload

Crawlable \`<a href>\` links, not click handlers or filters.

1. The Project Highlights hub lists both posts, each with its title, an excerpt
   and a thumbnail.
2. The main site can reach the hub without anyone seeding a post URL.
3. Each post links to the other, and both link to:
   - \`${SITE}/gurugram/residential/godrej-verano\`
   - \`${REFERENCE_BASE}/fact-book\`
   - \`${REFERENCE_BASE}/delivery-record\`
   - \`${SITE}/flats-in-golf-course-extension-road-gurugram\`
   The possession post also links \`${SITE}/transparency/if-we-are-late\`.
4. Reciprocal links already exist in the fact book and delivery record footers.
   They point at the two URLs above and will 404 until these posts are live, so
   please publish these two before or alongside the fact book pages.

## Sitemap

Add both canonical URLs to the registered XML sitemap with a \`lastmod\`
reflecting actual publication. A sitemap entry does not replace the hub listing.

## Schema

Each post carries one JSON-LD block with Organization, WebSite, Article,
WebPage, FAQPage and BreadcrumbList; the study also carries an ItemList of the
five projects compared. \`Article.isPartOf\` points at the hub and
\`mainEntityOfPage\` at the post itself. The visible breadcrumb matches the
BreadcrumbList. Merge with any CMS-generated markup rather than shipping two
FAQPage blocks.

## Indexing

Confirm each URL returns 200 with the approved content, a single canonical, no
noindex and no \`X-Robots-Tag\` restriction, then request indexing. Please send
the indexed URL Inspection result when it is available, and distinguish an
indexing request from confirmed indexing.

## Accuracy and maintenance

Every figure is read from a filing on the date stated on the page, 8 December
2026, and each is linked. Filings get revised and further phases get
registered. If either page is still live in six months it should be re-read
against the filings and its updated date changed, or withdrawn.
`,
  'utf8',
);

/* ------------------------------------------------------------- manifest */

function walk(dir, base = dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, base));
    else out.push(path.relative(base, p).split(path.sep).join('/'));
  }
  return out;
}

const files = walk(pkgDir).sort();
const manifest = {
  generated: new Date().toISOString(),
  note: 'Content approved by the business on 18 December 2026. Confirm the indexing position with the publishing owner before upload.',
  site: SITE,
  hub: `${SITE}${HUB_ROUTE}`,
  pages: PAGES.map((p, i) => ({
    slug: p.slug,
    route: p.route,
    canonical: `${SITE}${p.route}`,
    upload: `site-root${p.route}/index.html`,
    contentReview: `${p.slug}.md`,
    cmsHead: p.cmsHead,
    assets: packed[i].assets,
  })),
  doNotUpload: ['README.md', 'how-to-use-the-md.md', 'publishing-note.md', 'release-manifest.json', ...PAGES.map((p) => `${p.slug}.md`)],
  files: files.map((f) => ({
    file: f,
    bytes: fs.statSync(path.join(pkgDir, f)).size,
    sha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(pkgDir, f))).digest('hex'),
  })),
};
fs.writeFileSync(path.join(pkgDir, 'release-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

console.log(
  `Verano blogs packaged: ${PAGES.length} posts, ${manifest.files.length} files; ` +
    `content approved by business 18 Dec 2026. Markdown: ${PAGES.map((p, i) => `${p.slug}.md (${packed[i].markdownBytes} bytes)`).join(', ')}.`,
);
