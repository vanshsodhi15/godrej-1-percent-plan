/** Shared look for the two Godrej Verano reference pages. One copy so they
 *  cannot drift apart visually. */
export const VERANO_CSS = `
.vr { --ink:#1a1a1a; --mute:#6b6660; --line:#e6e1d8; --gold:#b08d57; --sand:#faf8f4; --deep:#1f2a30; }
.vr * { box-sizing:border-box; }

/* hero */
.vr-hero { background:linear-gradient(160deg,#1f2a30 0%,#2d3b42 60%,#3a4a52 100%); color:#fff;
  padding:4.5rem 1.5rem 0; text-align:center; }
.vr-hero .eyebrow { text-transform:uppercase; letter-spacing:.18em; font-size:.72rem; color:var(--gold);
  font-weight:700; margin:0 0 1rem; }
.vr-hero h1 { font-size:clamp(2rem,4.6vw,3.2rem); line-height:1.1; margin:0 auto .9rem; max-width:17ch;
  color:#fff; font-weight:600; }
.vr-hero .sub { max-width:60ch; margin:0 auto; color:#cfd8dc; font-size:1.05rem; line-height:1.6; }
.vr-hero .updated { font-size:.8rem; color:#8fa3ad; margin:1.1rem 0 0; }

/* headline figures, overlapping the hero */
.vr-heads { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--line);
  max-width:1000px; margin:3rem auto -1px; border-radius:10px 10px 0 0; overflow:hidden;
  box-shadow:0 -2px 28px rgba(0,0,0,.18); }
.vr-heads div { background:#fff; padding:1.4rem 1rem; text-align:center; }
.vr-heads b { display:block; font-size:clamp(1.15rem,2.1vw,1.6rem); color:var(--deep); font-weight:650;
  line-height:1.15; letter-spacing:-.01em; }
.vr-heads span { display:block; font-size:.76rem; color:var(--mute); margin-top:.4rem; line-height:1.35; }
.vr-heads em { display:block; font-style:normal; font-size:.68rem; color:var(--gold); text-transform:uppercase;
  letter-spacing:.08em; margin-top:.25rem; font-weight:700; }

/* sticky section nav */
.vr-nav { position:sticky; top:0; z-index:40; background:rgba(255,255,255,.96);
  backdrop-filter:saturate(180%) blur(8px); border-bottom:1px solid var(--line); }
.vr-nav ul { display:flex; gap:0; list-style:none; margin:0 auto; padding:0; max-width:1000px;
  overflow-x:auto; scrollbar-width:none; }
.vr-nav ul::-webkit-scrollbar { display:none; }
.vr-nav a { display:block; padding:.95rem 1rem; font-size:.84rem; color:var(--mute); text-decoration:none;
  white-space:nowrap; border-bottom:2px solid transparent; font-weight:500; }
.vr-nav a:hover { color:var(--deep); border-bottom-color:var(--gold); background:var(--sand); }

/* layout */
.vr-wrap { max-width:1000px; margin:0 auto; padding:0 1.5rem; }
.vr-sec { padding:3.4rem 0 .5rem; scroll-margin-top:60px; }
.vr-sec > h2 { font-size:clamp(1.5rem,2.6vw,2rem); margin:0 0 .5rem; color:var(--deep); font-weight:600;
  letter-spacing:-.01em; }
.vr-sec > .lede { color:var(--mute); font-size:1.02rem; line-height:1.65; max-width:68ch; margin:0 0 1.6rem; }
.vr p { line-height:1.7; }

/* cards */
.vr-grid { display:grid; gap:1rem; }
.vr-g2 { grid-template-columns:repeat(2,1fr); }
.vr-g3 { grid-template-columns:repeat(3,1fr); }
.vr-card { border:1px solid var(--line); border-radius:10px; padding:1.4rem; background:#fff; }
.vr-card h3 { margin:0 0 .3rem; font-size:1.12rem; color:var(--deep); font-weight:600; }
.vr-card .price { font-size:1.3rem; color:var(--gold); font-weight:650; margin:.5rem 0 .2rem; }
.vr-card .area { font-size:.88rem; color:var(--mute); }
.vr-card p { font-size:.92rem; color:var(--mute); margin:.8rem 0 0; line-height:1.6; }
.vr-card .soon { font-size:.88rem; color:var(--mute); font-style:italic; margin:.5rem 0 .2rem; }

/* club cards */
.vr-club { border:1px solid var(--line); border-radius:10px; overflow:hidden; background:#fff; }
.vr-club .top { background:var(--deep); color:#fff; padding:1.1rem 1.3rem; }
.vr-club .top h3 { margin:0; font-size:1.05rem; color:#fff; font-weight:600; }
.vr-club .top b { display:block; color:var(--gold); font-size:1.5rem; margin-top:.2rem; font-weight:650; }
.vr-club .top em { font-style:normal; font-size:.74rem; color:#9fb0b8; text-transform:uppercase;
  letter-spacing:.08em; }
.vr-club ul { margin:0; padding:1.1rem 1.3rem; list-style:none; }
.vr-club li { padding:.42rem 0 .42rem 1.3rem; position:relative; font-size:.92rem; color:#3d3d3d; }
.vr-club li::before { content:""; position:absolute; left:0; top:.95em; width:6px; height:6px;
  border-radius:50%; background:var(--gold); }

/* payment timeline */
.vr-pay { list-style:none; margin:0; padding:0; position:relative; }
.vr-pay::before { content:""; position:absolute; left:34px; top:14px; bottom:14px; width:2px;
  background:var(--line); }
.vr-pay li { display:flex; align-items:center; gap:1.1rem; padding:.55rem 0; position:relative; }
.vr-pay .pc { flex:0 0 70px; height:70px; border-radius:50%; background:var(--sand);
  border:2px solid var(--gold); color:var(--deep); display:flex; align-items:center; justify-content:center;
  font-weight:650; font-size:1.05rem; position:relative; z-index:1; }
.vr-pay .st { font-size:.98rem; color:#3d3d3d; }

/* approvals */
.vr-appr { list-style:none; margin:0; padding:0; }
.vr-appr li { display:flex; justify-content:space-between; gap:1rem; padding:.72rem 0;
  border-bottom:1px solid var(--line); font-size:.95rem; }
.vr-appr li span:last-child { color:var(--mute); white-space:nowrap; font-variant-numeric:tabular-nums; }
.vr-tick span:first-child::before { content:"\\2713"; color:#1f6f43; font-weight:700; margin-right:.6rem; }
.vr-wait span:first-child::before { content:"\\25CB"; color:var(--gold); font-weight:700; margin-right:.6rem; }

/* tables */
.vr-tbl { width:100%; border-collapse:collapse; font-size:.95rem; }
.vr-tbl th, .vr-tbl td { text-align:left; padding:.78rem .8rem; border-bottom:1px solid var(--line); }
.vr-tbl thead th { background:var(--sand); color:var(--deep); font-size:.74rem; text-transform:uppercase;
  letter-spacing:.07em; font-weight:700; }
.vr-tbl tbody th { font-weight:500; color:var(--deep); background:transparent; text-transform:none;
  letter-spacing:normal; font-size:inherit; }
.vr-tbl td.n, .vr-tbl th.n { text-align:right; font-variant-numeric:tabular-nums; white-space:nowrap; }
.vr-tbl tbody tr:hover { background:var(--sand); }
.vr-scroll { overflow-x:auto; border:1px solid var(--line); border-radius:10px; }

/* status pill */
.vr-pill { display:inline-block; font-size:.7rem; font-weight:700; text-transform:uppercase;
  letter-spacing:.06em; padding:.2em .6em; border-radius:20px; }
.vr-done { background:#eef7f1; color:#1f6f43; }
.vr-soon { background:#fdf6e9; color:#8a6d1f; }

/* callout */
.vr-note { border-left:3px solid var(--gold); background:var(--sand); border-radius:0 8px 8px 0;
  padding:1.1rem 1.3rem; margin:1.4rem 0; font-size:.95rem; line-height:1.65; color:#3d3d3d; }
.vr-note strong { color:var(--deep); }

/* faq */
.vr-faq { border:1px solid var(--line); border-radius:10px; overflow:hidden; }
.vr-faq details { border-bottom:1px solid var(--line); background:#fff; }
.vr-faq details:last-child { border-bottom:0; }
.vr-faq summary { cursor:pointer; padding:1.05rem 1.3rem; font-weight:550; color:var(--deep);
  list-style:none; display:flex; justify-content:space-between; gap:1rem; align-items:flex-start;
  font-size:1rem; }
.vr-faq summary::-webkit-details-marker { display:none; }
.vr-faq summary::after { content:"+"; color:var(--gold); font-size:1.4rem; line-height:1; flex:0 0 auto; }
.vr-faq details[open] summary::after { content:"\\2013"; }
.vr-faq summary:hover { background:var(--sand); }
.vr-faq .ans { padding:0 1.3rem 1.2rem; color:#4a4a4a; line-height:1.7; margin:0; font-size:.96rem; }

/* cta */
.vr-cta { background:var(--deep); color:#fff; border-radius:12px; padding:2.2rem; text-align:center;
  margin:3rem 0 0; }
.vr-cta h2 { color:#fff; margin:0 0 .6rem; font-size:1.5rem; font-weight:600; }
.vr-cta p { color:#bcc9cf; margin:0 auto 1.4rem; max-width:52ch; }
.vr-btn { display:inline-block; background:var(--gold); color:#fff; padding:.8rem 1.8rem; border-radius:6px;
  text-decoration:none; font-weight:600; font-size:.95rem; }
.vr-btn:hover { background:#9c7a46; color:#fff; }
.vr-cta a.plain { color:var(--gold); }

/* citations */
.vr-cites { font-size:.88rem; color:var(--mute); line-height:1.65; padding-left:1.2rem; }
.vr-cites li { margin-bottom:.6rem; }
.vr-foot { border-top:1px solid var(--line); margin-top:2.5rem; padding:1.5rem 0 3rem; font-size:.84rem;
  color:var(--mute); line-height:1.65; }

@media (max-width:860px){
  .vr-heads { grid-template-columns:repeat(2,1fr); margin-top:2rem; border-radius:10px; }
  .vr-g3, .vr-g2 { grid-template-columns:1fr; }
  .vr-hero { padding-top:3rem; }
  .vr-pay .pc { flex:0 0 58px; height:58px; font-size:.95rem; }
  .vr-pay::before { left:28px; }
  .vr-tbl th, .vr-tbl td { padding:.6rem .55rem; font-size:.88rem; }
}
`;

/** The on-request treatment: used wherever the business has not settled an
 *  answer yet, so a reader gets a phone number instead of a blank. */
export const VERANO_ASK_CSS = `
.vr-card .price.onreq { font-size:1.05rem; color:var(--deep); font-weight:600; }
.vr-card .price.onreq a { color:var(--gold); font-weight:650; white-space:nowrap; }
.vr-ask { border-left:3px solid var(--gold); }
.vr-ask h3 { font-size:1rem; }
.vr-ask-bar { margin-top:1.4rem; border:1px solid var(--line); border-radius:10px; background:var(--sand);
  padding:1.3rem 1.5rem; display:flex; align-items:center; justify-content:space-between; gap:1.5rem;
  flex-wrap:wrap; }
.vr-ask-bar strong { display:block; color:var(--deep); font-size:1.05rem; }
.vr-ask-bar span { display:block; color:var(--mute); font-size:.9rem; margin-top:.2rem; }
.vr-ask-bar .links { display:flex; align-items:center; gap:1.2rem; flex-wrap:wrap; }
.vr-ask-bar .links a:not(.vr-btn) { color:var(--gold); font-size:.92rem; }
@media (max-width:860px){ .vr-ask-bar { flex-direction:column; align-items:flex-start; } }
`;

/** Estimated figures and the money column on the payment timeline. */
export const VERANO_EST_CSS = `
.vr-est { font-size:.9rem; color:var(--mute); background:var(--sand); border:1px dashed var(--line);
  border-radius:8px; padding:.85rem 1.1rem; margin:0 0 1.2rem; line-height:1.6; }
.vr-est strong { color:var(--gold); text-transform:uppercase; font-size:.8rem; letter-spacing:.05em; }
.vr-pay .st { display:flex; justify-content:space-between; align-items:baseline; gap:1rem; width:100%; }
.vr-pay .st b { color:var(--deep); font-variant-numeric:tabular-nums; white-space:nowrap;
  font-weight:600; font-size:.95rem; }
@media (max-width:860px){
  .vr-pay .st { flex-direction:column; gap:.15rem; }
  .vr-pay .st b { font-size:.9rem; color:var(--gold); }
}
`;
