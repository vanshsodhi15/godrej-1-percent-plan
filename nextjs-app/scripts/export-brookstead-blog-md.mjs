/* Content review export for the Brookstead drive-times blog.
 * Reads the built page, not the source, so the Markdown is exactly what a
 * reader sees. Run after next build. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const src = path.join(root, 'out', 'project-highlights',
  'brookstead-estate-drive-times-omr-siruseri-kelambakkam.html');
const dest = path.join(root, '..', 'Godrej_Brookstead_Blog_Content_Review.md');

if (!fs.existsSync(src)) { console.error('❌ built page not found. Run next build.'); process.exit(1); }
let h = fs.readFileSync(src, 'utf8');
h = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const main = h.slice(h.indexOf('<div class="vr"'), h.lastIndexOf('</div>'));

const un = (s) => s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  .replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&nbsp;/g,' ')
  .replace(/&#x2019;|&rsquo;/g,'\u2019').replace(/<!--.*?-->/g,'');
const strip = (s) => un(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

const out = [];
const rx = /<(h1|h2|h3|p|caption|summary|li|table)\b[^>]*>([\s\S]*?)<\/\1>/g;
let m, inTable = null;
for (const tm of main.matchAll(/<table[\s\S]*?<\/table>/g)) inTable = inTable || [];

// walk top level blocks in document order
const blocks = [...main.matchAll(/<(h1|h2|h3|table|p|ul|details)\b[^>]*>[\s\S]*?<\/\1>/g)];
for (const b of blocks) {
  const tag = b[1], html = b[0];
  if (tag === 'h1') out.push(`# ${strip(html)}\n`);
  else if (tag === 'h2') out.push(`\n## ${strip(html)}\n`);
  else if (tag === 'h3') out.push(`\n### ${strip(html)}\n`);
  else if (tag === 'p') { const t = strip(html); if (t) out.push(`${t}\n`); }
  else if (tag === 'ul') {
    for (const li of html.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)) out.push(`- ${strip(li[1])}`);
    out.push('');
  } else if (tag === 'details') {
    const q = html.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/);
    const a = html.match(/<p\b[^>]*>([\s\S]*?)<\/p>/);
    if (q) out.push(`\n**${strip(q[1])}**\n`);
    if (a) out.push(`${strip(a[1])}\n`);
  } else if (tag === 'table') {
    const cap = html.match(/<caption\b[^>]*>([\s\S]*?)<\/caption>/);
    if (cap) out.push(`\n*${strip(cap[1])}*\n`);
    const rows = [...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)];
    rows.forEach((r, i) => {
      const cells = [...r[1].matchAll(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((c) => strip(c[2]));
      if (!cells.length) return;
      out.push(`| ${cells.join(' | ')} |`);
      if (i === 0) out.push(`|${cells.map(() => '---').join('|')}|`);
    });
    out.push('');
  }
}
const md = out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
if (/—/.test(md)) { console.error('❌ em dash in the content review'); process.exit(1); }
fs.writeFileSync(dest, md, 'utf8');
console.log(`Brookstead blog content review exported: ${dest} (${md.length} bytes)`);
