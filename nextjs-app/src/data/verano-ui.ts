/**
 * The look for the two Godrej Verano reference pages.
 *
 * Design brief: a well made property brochure crossed with a financial fact
 * sheet. Deep ink, warm ivory, brass. The polish is all CSS, deliberately:
 * everything that carries meaning stays as real text in the HTML, icons are
 * decorative and aria-hidden, and nothing is revealed only by script. The
 * packaged copy ships with no JavaScript at all, so a reader with JS off and a
 * crawler that does not execute it see exactly the same page.
 */
export const VERANO_CSS = `
.vr {
  --ink:#16202a; --ink-2:#2b3744; --body:#3f4a54; --mute:#73808c;
  --line:#e7e2d9; --line-2:#f1ede6;
  --brass:#a8822c; --brass-lt:#c9a44f; --brass-bg:#fbf7ec;
  --cream:#faf8f4; --white:#fff;
  --ok:#1d6b45; --ok-bg:#eef7f1;
  --wait:#8a6d1f; --wait-bg:#fdf7e9;
  --display:'GodrejSansDisplay','GodrejSansText',system-ui,sans-serif;
  --shadow-1:0 1px 2px rgba(22,32,42,.04),0 2px 8px rgba(22,32,42,.04);
  --shadow-2:0 2px 4px rgba(22,32,42,.05),0 12px 28px rgba(22,32,42,.08);
  --r:12px;
  color:var(--body);
}
.vr *,.vr *::before,.vr *::after { box-sizing:border-box; }
.vr a { color:var(--brass); text-underline-offset:3px; }
.vr a:hover { color:var(--ink); }

/* ============================================================ hero */
.vr-hero { position:relative; overflow:hidden; text-align:center; color:#fff;
  padding:5rem 1.5rem 0;
  background:
    radial-gradient(900px 420px at 50% -8%, rgba(201,164,79,.26), transparent 62%),
    linear-gradient(168deg,#16202a 0%,#1f2c37 46%,#2b3a46 100%); }
.vr-hero::before { content:""; position:absolute; inset:0; pointer-events:none; opacity:.5;
  background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),
    linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);
  background-size:68px 68px; mask-image:linear-gradient(#000,transparent 72%); }
.vr-hero > * { position:relative; }
.vr-hero .eyebrow { text-transform:uppercase; letter-spacing:.22em; font-size:.7rem; font-weight:700;
  color:var(--brass-lt); margin:0 0 1.15rem; }
.vr-hero h1 { font-family:var(--display); font-weight:400; color:#fff;
  font-size:clamp(2.1rem,5vw,3.5rem); line-height:1.08; letter-spacing:-.015em;
  margin:0 auto .95rem; max-width:17ch; }
.vr-hero .sub { max-width:58ch; margin:0 auto; color:#c3cedb; font-size:1.06rem; line-height:1.68; }
.vr-hero .updated { display:inline-flex; align-items:center; gap:.5rem; font-size:.78rem;
  color:#8fa1b2; margin:1.3rem 0 0; }
.vr-hero .updated::before { content:""; width:5px; height:5px; border-radius:50%;
  background:var(--brass-lt); }

/* headline figures, lifted over the hero edge */
.vr-heads { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--line);
  max-width:1020px; margin:3.2rem auto -1px; border-radius:var(--r) var(--r) 0 0; overflow:hidden;
  box-shadow:0 -4px 40px rgba(0,0,0,.26); }
.vr-heads div { background:var(--white); padding:1.5rem 1rem 1.35rem; text-align:center;
  transition:background .18s ease; }
.vr-heads div:hover { background:var(--cream); }
.vr-heads b { display:block; font-family:var(--display); font-weight:400; color:var(--ink);
  font-size:clamp(1.3rem,2.3vw,1.8rem); line-height:1.1; letter-spacing:-.02em; }
.vr-heads span { display:block; font-size:.78rem; color:var(--mute); margin-top:.5rem; line-height:1.4; }
.vr-heads em { display:block; font-style:normal; font-size:.64rem; color:var(--brass);
  text-transform:uppercase; letter-spacing:.12em; margin-top:.4rem; font-weight:700; }

/* ============================================================ sticky nav */
.vr-nav { position:sticky; top:0; z-index:40; background:rgba(255,255,255,.94);
  backdrop-filter:saturate(180%) blur(10px); border-bottom:1px solid var(--line); }
.vr-nav::after { content:""; display:block; height:2px; background:var(--brass);
  transform-origin:0 50%; transform:scaleX(0);
  animation:vr-prog linear both; animation-timeline:scroll(root block); }
@keyframes vr-prog { to { transform:scaleX(1); } }
.vr-nav ul { display:flex; margin:0 auto; padding:0 1rem; max-width:1020px; list-style:none;
  overflow-x:auto; scrollbar-width:none; }
.vr-nav ul::-webkit-scrollbar { display:none; }
.vr-nav a { display:block; padding:1rem .95rem; font-size:.83rem; color:var(--mute);
  text-decoration:none; white-space:nowrap; font-weight:500; border-bottom:2px solid transparent;
  transition:color .16s ease,border-color .16s ease; }
.vr-nav a:hover { color:var(--ink); border-bottom-color:var(--brass); }

/* ============================================================ layout */
.vr-wrap { max-width:1020px; margin:0 auto; padding:0 1.5rem; counter-reset:vrsec; }
.vr-sec { padding:4rem 0 .5rem; scroll-margin-top:66px; }
.vr-sec > h2 { font-family:var(--display); font-weight:400; color:var(--ink);
  font-size:clamp(1.65rem,3vw,2.3rem); line-height:1.15; letter-spacing:-.015em; margin:0 0 .6rem; }
.vr-num > h2::before { counter-increment:vrsec; content:counter(vrsec,decimal-leading-zero);
  display:block; font-family:'GodrejSansText',system-ui,sans-serif; font-size:.7rem; font-weight:700; color:var(--brass);
  letter-spacing:.18em; margin-bottom:.7rem; }
.vr-sec > .lede { color:var(--mute); font-size:1.03rem; line-height:1.72; max-width:70ch; margin:0 0 1.7rem; }
.vr h3 { color:var(--ink); }
.vr p { line-height:1.72; }
.vr-rule { height:1px; background:linear-gradient(90deg,var(--line),transparent); border:0; margin:0; }

/* ============================================================ cards */
.vr-grid { display:grid; gap:1.1rem; }
.vr-g2 { grid-template-columns:repeat(2,1fr); }
.vr-g3 { grid-template-columns:repeat(3,1fr); }
.vr-card { border:1px solid var(--line); border-radius:var(--r); padding:1.5rem; background:var(--white);
  box-shadow:var(--shadow-1); transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease; }
.vr-card:hover { transform:translateY(-3px); box-shadow:var(--shadow-2); border-color:var(--line-2); }
.vr-card h3 { margin:0 0 .35rem; font-size:1.12rem; font-weight:600; letter-spacing:-.01em; }
.vr-card .price { font-family:var(--display); font-size:1.45rem; color:var(--brass); margin:.55rem 0 .25rem;
  letter-spacing:-.01em; }
.vr-card .price.onreq { font-family:inherit; font-size:1.02rem; color:var(--ink); font-weight:600; }
.vr-card .price.onreq a { color:var(--brass); font-weight:700; white-space:nowrap; }
.vr-card .area { font-size:.87rem; color:var(--mute); font-variant-numeric:tabular-nums; }
.vr-card p { font-size:.93rem; color:var(--mute); margin:.85rem 0 0; line-height:1.65; }
.vr-ask { border-left:3px solid var(--brass); }
.vr-ask h3 { font-size:1rem; }

/* stat card, for a single big derived number */
.vr-stat h3 { font-family:var(--display); font-weight:400; font-size:1.9rem; color:var(--brass);
  letter-spacing:-.02em; margin-bottom:.5rem; }

/* ============================================================ clubs */
.vr-club { border:1px solid var(--line); border-radius:var(--r); overflow:hidden; background:var(--white);
  box-shadow:var(--shadow-1); transition:transform .2s ease,box-shadow .2s ease; }
.vr-club:hover { transform:translateY(-3px); box-shadow:var(--shadow-2); }
.vr-club .top { position:relative; padding:1.35rem 1.4rem 1.2rem; color:#fff;
  background:linear-gradient(150deg,#1d2832,#2d3c48); }
.vr-club .top svg { position:absolute; right:1.1rem; top:1.1rem; width:30px; height:30px;
  stroke:var(--brass-lt); fill:none; stroke-width:1.4; opacity:.9; }
.vr-club .top h3 { margin:0; font-size:1rem; color:#fff; font-weight:600; padding-right:2.4rem;
  min-height:2.6em; display:flex; align-items:flex-start; }
.vr-club .top b { display:block; font-family:var(--display); font-weight:400; color:var(--brass-lt);
  font-size:1.85rem; margin-top:.4rem; letter-spacing:-.02em; }
.vr-club .top em { font-style:normal; font-size:.66rem; color:#8fa1b2; text-transform:uppercase;
  letter-spacing:.14em; }
.vr-club ul { margin:0; padding:1.15rem 1.4rem; list-style:none; }
.vr-club li { padding:.44rem 0 .44rem 1.4rem; position:relative; font-size:.92rem; color:var(--body); }
.vr-club li::before { content:""; position:absolute; left:0; top:.92em; width:5px; height:5px;
  border-radius:50%; background:var(--brass); }

/* ============================================================ payment */
.vr-bar { display:flex; height:46px; border-radius:8px; overflow:hidden; border:1px solid var(--line);
  margin:0 0 1.6rem; box-shadow:var(--shadow-1); }
.vr-bar span { display:flex; align-items:center; justify-content:center; font-size:.76rem;
  overflow:hidden; min-width:0;
  font-weight:700; color:#fff; background:var(--ink-2); border-right:1px solid rgba(255,255,255,.22);
  transition:background .18s ease; letter-spacing:.02em; }
.vr-bar span:last-child { border-right:0; }
.vr-bar span:nth-child(even) { background:#3b4c5a; }
.vr-bar span:hover { background:var(--brass); }

.vr-pay { list-style:none; margin:0; padding:0; position:relative; }
.vr-pay::before { content:""; position:absolute; left:33px; top:22px; bottom:22px; width:2px;
  background:linear-gradient(var(--line),var(--brass),var(--line)); }
.vr-pay li { display:flex; align-items:center; gap:1.2rem; padding:.5rem 0; position:relative; }
.vr-pay .pc { flex:0 0 68px; height:68px; border-radius:50%; background:var(--white);
  border:2px solid var(--brass); color:var(--ink); display:flex; align-items:center;
  justify-content:center; font-weight:700; font-size:1.02rem; position:relative; z-index:1;
  box-shadow:var(--shadow-1); font-variant-numeric:tabular-nums;
  transition:background .18s ease,color .18s ease; }
.vr-pay li:hover .pc { background:var(--brass); color:#fff; }
.vr-pay .st { display:flex; justify-content:space-between; align-items:baseline; gap:1rem;
  width:100%; border-bottom:1px solid var(--line-2); padding-bottom:.6rem; }
.vr-pay .st b { color:var(--ink); font-variant-numeric:tabular-nums; white-space:nowrap;
  font-weight:600; font-size:.96rem; }

.vr-est { font-size:.88rem; color:var(--mute); background:var(--brass-bg);
  border:1px dashed var(--brass-lt); border-radius:10px; padding:.9rem 1.15rem; margin:0 0 1.3rem;
  line-height:1.62; }
.vr-est strong { color:var(--brass); text-transform:uppercase; font-size:.72rem; letter-spacing:.1em;
  font-weight:700; }

/* ============================================================ approvals */
.vr-appr { list-style:none; margin:0; padding:0; }
.vr-appr li { display:flex; justify-content:space-between; gap:1rem; padding:.78rem .2rem;
  border-bottom:1px solid var(--line-2); font-size:.94rem; transition:background .15s ease; }
.vr-appr li:hover { background:var(--cream); }
.vr-appr li span:last-child { color:var(--mute); white-space:nowrap; font-variant-numeric:tabular-nums;
  font-size:.88rem; }
.vr-tick span:first-child::before { content:"\\2713"; color:var(--ok); font-weight:700;
  margin-right:.65rem; }
.vr-wait span:first-child::before { content:"\\25CB"; color:var(--brass); font-weight:700;
  margin-right:.65rem; }

/* ============================================================ tables */
.vr-scroll { overflow-x:auto; border:1px solid var(--line); border-radius:var(--r);
  box-shadow:var(--shadow-1); background:var(--white); }
.vr-tbl { width:100%; border-collapse:collapse; font-size:.94rem; }
.vr-tbl caption { text-align:left; font-size:.84rem; color:var(--mute); padding:1rem 1rem .2rem;
  line-height:1.6; }
.vr-tbl th,.vr-tbl td { text-align:left; padding:.82rem 1rem; border-bottom:1px solid var(--line-2); }
.vr-tbl thead th { background:var(--cream); color:var(--ink); font-size:.7rem; text-transform:uppercase;
  letter-spacing:.11em; font-weight:700; border-bottom:1px solid var(--line); }
.vr-tbl tbody th { font-weight:500; color:var(--ink); background:transparent; text-transform:none;
  letter-spacing:normal; font-size:inherit; }
.vr-tbl tbody tr:last-child th,.vr-tbl tbody tr:last-child td { border-bottom:0; }
.vr-tbl td.n,.vr-tbl th.n { text-align:right; font-variant-numeric:tabular-nums; white-space:nowrap; }
.vr-tbl tbody tr { transition:background .15s ease; }
.vr-tbl tbody tr:hover { background:var(--cream); }

.vr-pill { display:inline-block; font-size:.64rem; font-weight:700; text-transform:uppercase;
  letter-spacing:.1em; padding:.26em .65em; border-radius:20px; vertical-align:middle; }
.vr-done { background:var(--ok-bg); color:var(--ok); }
.vr-soon { background:var(--wait-bg); color:var(--wait); }

/* ============================================================ callout */
.vr-note { position:relative; background:var(--cream); border:1px solid var(--line);
  border-left:3px solid var(--brass); border-radius:0 10px 10px 0; padding:1.2rem 1.4rem;
  margin:1.5rem 0; font-size:.95rem; line-height:1.7; color:var(--body); }
.vr-note strong { color:var(--ink); }

/* ============================================================ enquire bar */
.vr-ask-bar { margin-top:1.5rem; border:1px solid var(--line); border-radius:var(--r);
  background:linear-gradient(135deg,var(--brass-bg),var(--cream)); padding:1.4rem 1.6rem;
  display:flex; align-items:center; justify-content:space-between; gap:1.5rem; flex-wrap:wrap;
  box-shadow:var(--shadow-1); }
.vr-ask-bar strong { display:block; color:var(--ink); font-size:1.06rem; }
.vr-ask-bar span { display:block; color:var(--mute); font-size:.9rem; margin-top:.25rem; }
.vr-ask-bar .links { display:flex; align-items:center; gap:1.3rem; flex-wrap:wrap; }
.vr-ask-bar .links a:not(.vr-btn) { color:var(--brass); font-size:.92rem; }

/* ============================================================ faq */
.vr-faq { border:1px solid var(--line); border-radius:var(--r); overflow:hidden;
  box-shadow:var(--shadow-1); background:var(--white); }
.vr-faq details { border-bottom:1px solid var(--line-2); }
.vr-faq details:last-child { border-bottom:0; }
.vr-faq summary { cursor:pointer; padding:1.1rem 1.4rem; font-weight:550; color:var(--ink);
  list-style:none; display:flex; justify-content:space-between; gap:1rem; align-items:flex-start;
  font-size:1rem; transition:background .15s ease; }
.vr-faq summary::-webkit-details-marker { display:none; }
.vr-faq summary::after { content:"+"; color:var(--brass); font-size:1.45rem; line-height:1;
  flex:0 0 auto; transition:transform .2s ease; }
.vr-faq details[open] summary { background:var(--cream); }
.vr-faq details[open] summary::after { content:"\\2013"; }
.vr-faq summary:hover { background:var(--cream); }
.vr-faq .ans { padding:0 1.4rem 1.3rem; color:var(--body); line-height:1.75; margin:0; font-size:.96rem;
  background:var(--cream); }

/* ============================================================ cta */
.vr-cta { position:relative; overflow:hidden; border-radius:16px; padding:2.8rem 2rem;
  text-align:center; margin:3.4rem 0 0; color:#fff;
  background:
    radial-gradient(640px 260px at 50% 0%, rgba(201,164,79,.22), transparent 66%),
    linear-gradient(150deg,#16202a,#2b3a46); }
.vr-cta h2 { font-family:var(--display); font-weight:400; color:#fff; margin:0 0 .7rem;
  font-size:1.75rem; letter-spacing:-.015em; }
.vr-cta p { color:#bcc9d6; margin:0 auto 1.5rem; max-width:52ch; }
.vr-btn { display:inline-block; background:var(--brass); color:#fff; padding:.85rem 1.9rem;
  border-radius:8px; text-decoration:none; font-weight:600; font-size:.95rem;
  box-shadow:0 2px 14px rgba(168,130,44,.38); transition:transform .18s ease,background .18s ease; }
.vr-btn:hover { background:#916f22; color:#fff; transform:translateY(-2px); }
.vr-cta a.plain { color:var(--brass-lt); }

/* ============================================================ foot */
.vr-cites { font-size:.88rem; color:var(--mute); line-height:1.7; padding-left:1.3rem; }
.vr-cites li { margin-bottom:.7rem; }
.vr-foot { border-top:1px solid var(--line); margin-top:2.8rem; padding:1.7rem 0 3.4rem;
  font-size:.84rem; color:var(--mute); line-height:1.7; }

@media (max-width:900px){
  .vr-g3,.vr-g2 { grid-template-columns:1fr; }
  .vr-heads { grid-template-columns:repeat(2,1fr); margin-top:2.2rem; border-radius:var(--r); }
  .vr-hero { padding-top:3.2rem; }
  .vr-sec { padding-top:3rem; }
  .vr-pay .pc { flex:0 0 56px; height:56px; font-size:.94rem; }
  .vr-pay::before { left:27px; }
  .vr-pay .st { flex-direction:column; gap:.2rem; }
  .vr-pay .st b { color:var(--brass); }
  .vr-tbl th,.vr-tbl td { padding:.62rem .7rem; font-size:.87rem; }
  .vr-bar span { font-size:.64rem; }
  .vr-ask-bar { flex-direction:column; align-items:flex-start; }
  .vr-cta { padding:2.2rem 1.4rem; }
}
@media (prefers-reduced-motion:reduce){
  .vr * { transition:none !important; animation:none !important; }
}
`;

/* Visible breadcrumb for the Verano reference pages.
   Both pages declared a BreadcrumbList in their JSON-LD while rendering no
   breadcrumb at all, which is structured data describing content that is not
   on the page. The names rendered here must stay identical to the names in
   that schema; the release gate fails the build if they drift. */
export const CRUMB_CSS = `
.vr-crumb{max-width:1080px;margin:0 auto;padding:1.4rem 1.5rem 0}
.vr-crumb ol{list-style:none;display:flex;flex-wrap:wrap;gap:.45rem;margin:0;padding:0;font-size:.85rem;opacity:.75}
.vr-crumb li+li::before{content:"/";margin-right:.45rem;opacity:.55}
.vr-crumb a{color:inherit;text-decoration:none;border-bottom:1px solid currentColor}
.vr-crumb a:hover{opacity:.7}
.vr-crumb [aria-current="page"]{font-weight:600;opacity:.9}
`;
