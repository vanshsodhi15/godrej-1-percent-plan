import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import {
  AMENITY_FOOTPRINT,
  APPROVALS,
  BUILT_FORM,
  CLUBS,
  CONFLICTS,
  CORRIDOR_PAGE,
  DELAY_RIGHTS_PAGE,
  DESIGN_TEAM,
  DISTANCES,
  EXTERNAL_SERVICES,
  FACT_BOOK,
  FACT_BOOK_FAQS,
  LAND,
  LAND_USE,
  PAYMENT_PLAN,
  PRICING,
  PROJECT,
  PROJECT_PAGE,
  PROVENANCE_LABEL,
  PUBLICATION,
  PUBLISHER,
  PURCHASE_POLICY,
  SITE,
  SOURCES,
  SQM_TO_SQFT,
  UNIT_SCHEDULE,
  type Provenance,
} from '@/data/verano-factbook-content';

const TITLE = 'Godrej Verano fact book: the registered numbers, and where each one comes from';
const DESC =
  'Every published figure for Godrej Verano, Sector 63A Golf Course Extension Road, with its source: land and FAR as filed with Haryana RERA, the 630-unit carpet area schedule, the dated approval status, the payment plan, and the two possession dates explained.';

/** Safe JSON for a <script> block. Escapes the sequences that could close it. */
function ld(obj: unknown): string {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

const nf = (n: number, d = 2) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
const sqft = (sqm: number) => Math.round(sqm * SQM_TO_SQFT).toLocaleString('en-IN');

/** A small label saying where a number came from. Deliberately visible rather
 *  than a footnote: on a page whose job is to settle conflicting figures, the
 *  source is part of the fact, not an annotation to it. */
function Src({ p }: { p: Provenance }) {
  return <span className={`vb-src vb-src-${p}`}>{PROVENANCE_LABEL[p]}</span>;
}

const CSS = `
.vb { --vb-line: #e4e0d8; --vb-ink: #2d2d2d; --vb-mute: #6b6b6b; }
.vb-src { display:inline-block; font-size:.68rem; letter-spacing:.02em; text-transform:uppercase;
  padding:.14em .5em; border-radius:3px; border:1px solid var(--vb-line); color:var(--vb-mute);
  background:#faf9f7; white-space:nowrap; vertical-align:middle; font-weight:600; }
.vb-src-hrera { border-color:#1f6f43; color:#1f6f43; background:#f1f8f4; }
.vb-src-gpl-site { border-color:#8a6d1f; color:#8a6d1f; background:#fdfaf0; }
.vb-src-factbook { border-color:#2f5d8a; color:#2f5d8a; background:#f2f7fc; }
.vb-src-derived { border-color:#6b6b6b; color:#4a4a4a; background:#f7f7f7; }
.vb-src-third-party { border-color:#9a4a1f; color:#9a4a1f; background:#fdf4ef; }
.vb-src-absent { border-color:#8a2f2f; color:#8a2f2f; background:#fdf2f2; }

.vb-key { display:flex; flex-wrap:wrap; gap:.5rem; margin:1rem 0 0; padding:0; list-style:none; }

.vb-tbl { width:100%; border-collapse:collapse; font-size:.95rem; }
.vb-tbl caption { text-align:left; font-size:.85rem; color:var(--vb-mute); padding:0 0 .6rem; }
.vb-tbl th, .vb-tbl td { text-align:left; padding:.6rem .7rem; border-bottom:1px solid var(--vb-line);
  vertical-align:top; }
.vb-tbl thead th { background:#f7f5f1; color:var(--vb-ink); font-size:.78rem; text-transform:uppercase;
  letter-spacing:.04em; }
/* The site stylesheet paints every th dark, which is right for a header row and
   wrong for a row header. Row headers are labels in the first column here, so
   they are reset to read as body text. */
.vb-tbl tbody th { background:transparent; color:var(--vb-ink); font-weight:400; text-transform:none;
  letter-spacing:normal; font-size:inherit; }
.vb-tbl td.n, .vb-tbl th.n { text-align:right; font-variant-numeric:tabular-nums; white-space:nowrap; }
.vb-tbl tbody tr:hover { background:#fcfbf9; }
.vb-tbl tfoot td { font-weight:700; background:#f7f5f1; border-top:2px solid #d8d2c6; }
.vb-zero td { color:var(--vb-mute); }

.vb-conflict { border:1px solid var(--vb-line); border-left:3px solid var(--accent-gold, #b8963e);
  border-radius:4px; padding:1rem 1.1rem; margin:0 0 1rem; background:#fff; }
.vb-conflict h3 { margin:0 0 .5rem; font-size:1.05rem; }
.vb-conflict ul { margin:.4rem 0 .7rem; padding-left:1.1rem; }
.vb-conflict li { margin:.3rem 0; }
.vb-conflict .vb-pos { margin:0; padding:.7rem .8rem; background:#f7f5f1; border-radius:3px; font-size:.95rem; }
.vb-open { border-left-color:#8a2f2f; }

.vb-stat { display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:1rem; margin:1.2rem 0; }
.vb-stat div { border:1px solid var(--vb-line); border-radius:4px; padding:.9rem; background:#fff; }
.vb-stat b { display:block; font-size:1.5rem; line-height:1.15; font-variant-numeric:tabular-nums; }
.vb-stat span { display:block; font-size:.82rem; color:var(--vb-mute); margin:.3rem 0 .5rem; }

.vb-note { font-size:.9rem; color:var(--vb-mute); margin:.6rem 0 0; }
.vb-pill { display:inline-block; font-size:.72rem; font-weight:700; text-transform:uppercase;
  padding:.16em .55em; border-radius:3px; letter-spacing:.03em; }
.vb-ok { background:#f1f8f4; color:#1f6f43; border:1px solid #1f6f43; }
.vb-wait { background:#fdfaf0; color:#8a6d1f; border:1px solid #8a6d1f; }
.vb-no { background:#fdf2f2; color:#8a2f2f; border:1px solid #8a2f2f; }

@media (max-width:640px){
  .vb-tbl { font-size:.86rem; }
  .vb-tbl th, .vb-tbl td { padding:.45rem .4rem; }
}
`;

export default function VeranoFactBook() {
  const isDraft = PUBLICATION.status !== 'approved';

  const landTotal = LAND_USE.reduce((s, r) => s + r.sqm, 0);
  const footprint = LAND_USE.find((r) => r.usage.startsWith('Land used for construction'))!.sqm;
  const unitTotal = UNIT_SCHEDULE.reduce((s, r) => s + r.count, 0);
  const planTotal = PAYMENT_PLAN.reduce((s, r) => s + r.percent, 0);
  const clubTotal = CLUBS.reduce((s, c) => s + c.sqft, 0);
  const obtained = APPROVALS.filter((a) => a.status === 'obtained').length;
  const awaited = APPROVALS.length - obtained;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: PUBLISHER.legalName,
        url: `${SITE}/`,
        identifier: { '@type': 'PropertyValue', name: 'CIN', value: PUBLISHER.cin },
      },
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: PUBLISHER.legalName },
      {
        '@type': 'ApartmentComplex',
        '@id': `${PROJECT_PAGE}#project`,
        name: PROJECT.name,
        url: PROJECT_PAGE,
        numberOfAccommodationUnits: BUILT_FORM.totalUnits,
        address: {
          '@type': 'PostalAddress',
          streetAddress: PROJECT.registeredLocation,
          addressLocality: 'Gurugram',
          addressRegion: 'Haryana',
          addressCountry: 'IN',
        },
        identifier: [
          { '@type': 'PropertyValue', name: 'HRERA registration', value: PROJECT.reraNumber },
          { '@type': 'PropertyValue', name: 'DTCP licence', value: PROJECT.dtcpLicence },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Sales enquiries, Godrej Verano',
          email: PROJECT.projectEmail,
          telephone: PROJECT.projectPhone,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${FACT_BOOK}#webpage`,
        url: FACT_BOOK,
        name: TITLE,
        description: DESC,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: { '@id': `${SITE}/#organization` },
        about: { '@id': `${PROJECT_PAGE}#project` },
        breadcrumb: { '@id': `${FACT_BOOK}#breadcrumb` },
        hasPart: { '@id': `${FACT_BOOK}#faqs` },
        dateModified: PUBLICATION.draftedOn,
        citation: SOURCES.filter((s) => s.url).map((s) => ({
          '@type': 'CreativeWork',
          name: s.label,
          url: s.url,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${FACT_BOOK}#faqs`,
        mainEntity: FACT_BOOK_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${FACT_BOOK}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Godrej Properties', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Golf Course Extension Road, Gurugram', item: CORRIDOR_PAGE },
          { '@type': 'ListItem', position: 3, name: PROJECT.name, item: PROJECT_PAGE },
          { '@type': 'ListItem', position: 4, name: 'Fact book', item: FACT_BOOK },
        ],
      },
    ],
  };

  return (
    <Layout>
      <SEO
        title={`${TITLE} | Godrej Properties`}
        description={DESC}
        canonical={FACT_BOOK}
        ogImage=""
        schema={[ld(graph)]}
      />
      <Head>
        {/* Draft safeguard. Removing this is a publication decision, not a build fix. */}
        {isDraft && <meta name="robots" content="noindex, nofollow" />}
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
      </Head>

      <div className="vb">
        <section className="project-hero">
          <h1 style={{ maxWidth: 900, margin: '0 auto' }}>
            Godrej Verano fact book
          </h1>
          <p style={{ maxWidth: 760, margin: '1rem auto 0' }}>
            Every number Godrej Properties publishes about Godrej Verano, with the document it comes
            from and the date it was read. Where two sources disagree, both are shown.
          </p>
        </section>

        {isDraft && (
          <div
            className="disclaimer"
            style={{
              background: '#fff6e5',
              border: '1px solid var(--accent-gold)',
              margin: '1.5rem auto',
              maxWidth: 'var(--content-max)',
            }}
          >
            <strong>Editorial review draft. Not approved for publication.</strong> This page is
            marked <code>noindex, nofollow</code>. The business has recorded sign-off as still
            pending on {PUBLICATION.signOffsPending.join(', ').toLowerCase()}. Drafted{' '}
            {PUBLICATION.draftedOn}.
          </div>
        )}

        <div className="content-container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href={`${SITE}/`}>Godrej Properties</a> <span aria-hidden="true">/</span>{' '}
            <a href={CORRIDOR_PAGE}>Golf Course Extension Road, Gurugram</a>{' '}
            <span aria-hidden="true">/</span> <a href={PROJECT_PAGE}>Godrej Verano</a>{' '}
            <span aria-hidden="true">/</span> <span>Fact book</span>
          </nav>

          {/* ---------- answer first ---------- */}
          <div className="summary-card">
            <p>
              <strong>The short answer.</strong> Godrej Verano is a 9.65325 acre registered project
              at Village Ullawas, Sector 60 and 63A, Gurugram, on a licence covering 11.35625 acres.
              It is registered with Haryana RERA as {PROJECT.reraNumber}, dated {PROJECT.reraDated}.
              The filing schedules {BUILT_FORM.totalUnits} units in {BUILT_FORM.towers} towers, with
              construction starting {BUILT_FORM.constructionStart} and a filed completion date of{' '}
              {BUILT_FORM.reraCompletion}. The project page publishes a possession of{' '}
              {BUILT_FORM.siteCompletion} and a starting price of {PRICING.startingPrice}.
            </p>
            <ul className="vb-key">
              {(['hrera', 'gpl-site', 'factbook', 'derived', 'third-party'] as Provenance[]).map(
                (p) => (
                  <li key={p}>
                    <Src p={p} />
                  </li>
                ),
              )}
            </ul>
            <p className="vb-note">
              Those five labels appear against every figure below. Anything marked{' '}
              {PROVENANCE_LABEL['third-party'].toLowerCase()} has not been approved by Godrej
              Properties and is shown only because it is already in circulation.
            </p>
          </div>

          <div className="vb-stat">
            <div>
              <b>{nf(LAND.projectAcres, 5)}</b>
              <span>acres registered, of {nf(LAND.licensedAcres, 5)} licensed</span>
              <Src p="hrera" />
            </div>
            <div>
              <b>{BUILT_FORM.totalUnits}</b>
              <span>units scheduled, across {BUILT_FORM.scheduleEntries} filed entries</span>
              <Src p="hrera" />
            </div>
            <div>
              <b>{nf(LAND.proposedFar)}</b>
              <span>FAR proposed, of {nf(LAND.permissibleFar, 4)} permissible</span>
              <Src p="hrera" />
            </div>
            <div>
              <b>{nf((footprint / landTotal) * 100)}%</b>
              <span>of project land under apartment construction</span>
              <Src p="derived" />
            </div>
          </div>

          {/* ---------- conflicts ---------- */}
          <h2 className="section-title">What this page settles</h2>
          <p>
            An AI visibility study run between 19 and 25 November 2026 found three starting prices
            and two possession dates in circulation for this project at the same time. A fact book
            earns its place by retiring those, so each one is set out below with every version that
            is in circulation and where it comes from.
          </p>

          {CONFLICTS.map((c) => (
            <div key={c.id} className={`vb-conflict${c.settled ? '' : ' vb-open'}`}>
              <h3>
                {c.subject}{' '}
                <span className={`vb-pill ${c.settled ? 'vb-ok' : 'vb-wait'}`}>
                  {c.settled ? 'settled' : 'open'}
                </span>
              </h3>
              <ul>
                {c.circulating.map((v, i) => (
                  <li key={i}>
                    <strong>{v.value}</strong> <Src p={v.provenance} />
                    <br />
                    <span className="vb-note">{v.where}</span>
                  </li>
                ))}
              </ul>
              {c.position ? (
                <p className="vb-pos">{c.position}</p>
              ) : (
                <p className="vb-pos">
                  No position is published here yet. This figure sits with{' '}
                  {c.owner ?? 'the business'} and the page will carry it once it is approved.
                </p>
              )}
            </div>
          ))}

          {/* ---------- possession ---------- */}
          <h2 className="section-title">Possession, and why two dates are not a contradiction</h2>
          <p>
            A RERA completion date and a marketed possession date answer different questions. The
            date a promoter files with the Authority is the outer date it commits to, with buffer
            built in, because missing it has statutory consequences. The date on a project page is
            the handover the project is working towards.
          </p>
          <p>
            For Godrej Verano the two are about two months apart. The project page gives{' '}
            <strong>{BUILT_FORM.siteCompletion}</strong> and the filing gives{' '}
            <strong>{BUILT_FORM.reraCompletion}</strong>. The quarterly expenditure schedule inside
            the same filing is the useful cross-check: it shows spend on apartments running at
            roughly Rs 48 crore a quarter through 2032, then Rs 47.6 crore in the first quarter of
            2033 and Rs 1.1 crore in the second, after which it stops. A construction programme that
            spends out by the middle of 2033 is consistent with both dates.
          </p>
          <div className="card card-accent">
            <p style={{ margin: 0 }}>
              <strong>If possession does slip.</strong> Section 18 of the Real Estate (Regulation and
              Development) Act, 2016 gives a buyer two options: withdraw and claim a refund with
              interest, or stay in the project and claim interest for every month of delay. Haryana
              prescribes the rate and the refund window in its own rules. The general position, with
              the rules for each state Godrej Properties builds in, is set out on{' '}
              <a href={DELAY_RIGHTS_PAGE}>
                what a buyer is entitled to when possession is delayed
              </a>
              .
            </p>
          </div>

          {/* ---------- identity ---------- */}
          <h2 className="section-title">Identity and registration</h2>
          <div className="table-wrapper">
            <table className="vb-tbl">
              <caption>
                Registration identity. The HRERA number on this page is the same number printed in
                the disclaimer on the project page, so the two are in sync.
              </caption>
              <tbody>
                <tr>
                  <th scope="row">Promoter</th>
                  <td>
                    {PROJECT.promoter}, CIN {PROJECT.cin} <Src p="hrera" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">HRERA registration</th>
                  <td>
                    {PROJECT.reraNumber}, dated {PROJECT.reraDated} <Src p="hrera" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">HRERA project id</th>
                  <td>
                    {PROJECT.reraTempProjectId} <Src p="hrera" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">DTCP licence</th>
                  <td>
                    {PROJECT.dtcpLicence}, under the {PROJECT.licencePolicy} <Src p="hrera" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">Registered location</th>
                  <td>
                    {PROJECT.registeredLocation} <Src p="gpl-site" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">Marketed as</th>
                  <td>
                    {PROJECT.marketedLocation} <Src p="gpl-site" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">Land acquired from</th>
                  <td>
                    {LAND.sellerName}, by sale deed {LAND.saleDeed} <Src p="gpl-site" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">Layout and building plans</th>
                  <td>
                    Both approved {LAND.buildingPlanApproved} <Src p="hrera" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">Project enquiries</th>
                  <td>
                    <a href={`mailto:${PROJECT.projectEmail}`}>{PROJECT.projectEmail}</a>,{' '}
                    <a href={`tel:${PROJECT.projectPhone}`}>{PROJECT.projectPhoneDisplay}</a>{' '}
                    <Src p="hrera" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ---------- land ---------- */}
          <h2 className="section-title">Land, exactly as filed</h2>
          <p>
            This is the land-use table from Part C of the registration, reproduced row for row
            including the rows that are zero. It is published in full rather than summarised into a
            headline percentage, because a headline is where this project&rsquo;s numbers went wrong
            in the first place.
          </p>
          <div className="table-wrapper">
            <table className="vb-tbl">
              <caption>
                Haryana RERA Form REP-I, Part C item 2. Total project land {nf(LAND.projectSqm)} sq
                m, which is {nf(LAND.projectAcres, 5)} acres.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Land under usage</th>
                  <th scope="col" className="n">
                    Sq m
                  </th>
                  <th scope="col" className="n">
                    Sq ft
                  </th>
                  <th scope="col" className="n">
                    Share
                  </th>
                </tr>
              </thead>
              <tbody>
                {LAND_USE.map((r) => (
                  <tr key={r.usage} className={r.sqm === 0 ? 'vb-zero' : undefined}>
                    <th scope="row">
                      {r.usage}
                    </th>
                    <td className="n">{nf(r.sqm)}</td>
                    <td className="n">{r.sqm === 0 ? '0' : sqft(r.sqm)}</td>
                    <td className="n">{nf((r.sqm / landTotal) * 100)}%</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>Total</td>
                  <td className="n">{nf(landTotal)}</td>
                  <td className="n">{sqft(landTotal)}</td>
                  <td className="n">100.00%</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="vb-note">
            Figures of 81%, 85% and 91% open space are all in circulation for this project. None of
            them is sourced to the filing, and the filing is the only document that breaks the land
            down, so the table above is published instead of a percentage. Read it directly: land
            used for construction of apartments is {nf(footprint)} sq m of {nf(landTotal)} sq m, or{' '}
            {nf((footprint / landTotal) * 100)}%. Softscape alone is{' '}
            {nf((LAND_USE.find((r) => r.usage === 'Softscape')!.sqm / landTotal) * 100)}%.
          </p>
          <p>
            On density, the honest numbers are these. {BUILT_FORM.totalUnits} units on{' '}
            {nf(LAND.projectAcres, 5)} registered acres is{' '}
            {(BUILT_FORM.totalUnits / LAND.projectAcres).toFixed(1)} homes per acre, and{' '}
            {(BUILT_FORM.totalUnits / LAND.licensedAcres).toFixed(1)} per acre across the full
            licensed {nf(LAND.licensedAcres, 5)} acres. The project proposes to use{' '}
            {nf(LAND.proposedFar)} of a permissible {nf(LAND.permissibleFar, 4)} FAR, which is{' '}
            {((LAND.proposedFar / LAND.permissibleFar) * 100).toFixed(1)}% of what the licence
            allows. <Src p="derived" />
          </p>

          {/* ---------- built form ---------- */}
          <h2 className="section-title">Towers, and the unit schedule</h2>
          <div className="table-wrapper">
            <table className="vb-tbl">
              <caption>
                Haryana RERA Form REP-I, Part C item 7(iv), aggregated by carpet area across the{' '}
                {BUILT_FORM.scheduleEntries} filed entries. The filing does not record which entries
                are apartments and which are shops or other buildings, so none is labelled here.
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="n">
                    Carpet area, sq m
                  </th>
                  <th scope="col" className="n">
                    Carpet area, sq ft
                  </th>
                  <th scope="col" className="n">
                    Units
                  </th>
                </tr>
              </thead>
              <tbody>
                {UNIT_SCHEDULE.map((u) => (
                  <tr key={u.carpetSqm}>
                    <td className="n">{nf(u.carpetSqm, 2)}</td>
                    <td className="n">{sqft(u.carpetSqm)}</td>
                    <td className="n">{u.count}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={2}>Total units scheduled</td>
                  <td className="n">{unitTotal}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="vb-note">
            The project page describes {BUILT_FORM.towers} towers and {BUILT_FORM.clubBuildings}{' '}
            clubs, and publishes configurations as 3, 4 and 5 BHK. Floor counts of{' '}
            {BUILT_FORM.floorsPerTower} come from the plan titles on the filing rather than from a
            stated figure, so they carry the supplied label. <Src p="factbook" />
          </p>
          <p className="vb-note">
            Two things buyers ask that this page cannot answer yet: how many homes sit on each floor,
            and how many lifts serve each tower. Neither is published in the filing or on the
            project page. <Src p="absent" />
          </p>

          {/* ---------- approvals ---------- */}
          <h2 className="section-title">Approvals, with dates</h2>
          <p>
            {obtained} approvals are recorded as obtained and {awaited} are awaited. Both are listed,
            because the pending ones are already being discussed in AI answers about this project and
            a dated status is more useful to a buyer than silence.
          </p>
          <div className="table-wrapper">
            <table className="vb-tbl">
              <caption>
                From the registration filing and its 3 August 2026 hearing record. This list is a
                status, not a completeness claim.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Approval</th>
                  <th scope="col">Status</th>
                  <th scope="col">Date</th>
                </tr>
              </thead>
              <tbody>
                {APPROVALS.map((a) => (
                  <tr key={a.name}>
                    <th scope="row">
                      {a.name}
                    </th>
                    <td>
                      <span
                        className={`vb-pill ${
                          a.status === 'obtained' ? 'vb-ok' : a.status === 'applied' ? 'vb-wait' : 'vb-no'
                        }`}
                      >
                        {a.status === 'obtained'
                          ? 'obtained'
                          : a.status === 'applied'
                            ? 'applied, awaited'
                            : 'pending'}
                      </span>
                    </td>
                    <td>{a.date ?? 'Not recorded'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-wrapper">
            <table className="vb-tbl">
              <caption>
                External connecting services, Part C item 3 of the filing: who provides each, and
                whether approval had been taken at the time of filing.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Agency</th>
                  <th scope="col">Approval taken</th>
                </tr>
              </thead>
              <tbody>
                {EXTERNAL_SERVICES.map((s) => (
                  <tr key={s.facility}>
                    <th scope="row">
                      {s.facility}
                    </th>
                    <td>{s.agency}</td>
                    <td>{s.approved}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ---------- money ---------- */}
          <h2 className="section-title">Price and payment</h2>
          <p>
            The project page publishes <strong>{PRICING.startingPrice}</strong>, and the business has
            confirmed the same figure for a 3 BHK, so those two agree. <Src p="gpl-site" />
          </p>
          <div className="card card-accent">
            <p style={{ marginTop: 0 }}>
              <strong>Not yet signed off.</strong> The per-configuration ranges below were supplied
              by the business but sit inside the pricing approval that is still open, so they are
              shown here as unapproved and must not be quoted elsewhere until {PRICING.owner} releases
              them.
            </p>
            <ul style={{ marginBottom: 0 }}>
              {PRICING.ranges.map((r) => (
                <li key={r.type}>
                  {r.type}: {r.range} <Src p="factbook" />
                </li>
              ))}
              <li>
                {PRICING.averageRate} <Src p="factbook" />
              </li>
            </ul>
          </div>
          <p>
            What the price includes and excludes: the quoted figure is {PRICING.included.toLowerCase()}.{' '}
            {PRICING.excluded.join(', ')} are additional. {PRICING.costSheetNote}
          </p>
          <div className="table-wrapper">
            <table className="vb-tbl">
              <caption>
                Payment milestones as supplied by the business. Percentages are of the base price;
                taxes and other charges are additional.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Milestone</th>
                  <th scope="col" className="n">
                    Share of base price
                  </th>
                </tr>
              </thead>
              <tbody>
                {PAYMENT_PLAN.map((m) => (
                  <tr key={m.milestone}>
                    <th scope="row">
                      {m.milestone}
                    </th>
                    <td className="n">{m.percent}%</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>Total</td>
                  <td className="n">{planTotal}%</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="vb-note">
            {PURCHASE_POLICY.maxHomesPerBuyer} <Src p="factbook" />
          </p>

          {/* ---------- clubs ---------- */}
          <h2 className="section-title">Clubs and amenity area</h2>
          <div className="table-wrapper">
            <table className="vb-tbl">
              <caption>
                Club areas as supplied by the business. The filing separately records{' '}
                {nf(AMENITY_FOOTPRINT.clubHouseLandSqm)} sq m of project land under club house, which
                is ground footprint and measures something different.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Club</th>
                  <th scope="col" className="n">
                    Area, sq ft
                  </th>
                </tr>
              </thead>
              <tbody>
                {CLUBS.map((c) => (
                  <tr key={c.name}>
                    <th scope="row">
                      {c.name}
                      <br />
                      <span className="vb-note">{c.note}</span>
                    </th>
                    <td className="n">{c.sqft.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>Total across {CLUBS.length} clubs</td>
                  <td className="n">{clubTotal.toLocaleString('en-IN')}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="vb-note">{AMENITY_FOOTPRINT.note} <Src p="factbook" /></p>
          <p>
            Design team: {DESIGN_TEAM.map((d) => `${d.name} (${d.role.toLowerCase()})`).join(', ')}.{' '}
            <Src p="factbook" />
          </p>

          {/* ---------- location ---------- */}
          <h2 className="section-title">Distances the project page publishes</h2>
          <div className="table-wrapper">
            <table className="vb-tbl">
              <caption>
                From the project page, which attributes them to Google Maps. Only these four are
                published by Godrej Properties; drive times to the airport, Cyber City and the
                Sector 65 offices circulate on broker pages but have no approved figure behind them
                yet.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Place</th>
                  <th scope="col" className="n">
                    Distance
                  </th>
                  <th scope="col" className="n">
                    Drive
                  </th>
                </tr>
              </thead>
              <tbody>
                {DISTANCES.map((d) => (
                  <tr key={d.place}>
                    <th scope="row">
                      {d.place}
                    </th>
                    <td className="n">{d.distance}</td>
                    <td className="n">{d.drive ?? 'Not published'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ---------- faqs ---------- */}
          <h2 className="section-title">Questions buyers ask</h2>
          <div className="faq-section">
            {FACT_BOOK_FAQS.map((f, i) => (
              <details className="faq-item" key={f.q} open={i === 0}>
                <summary>
                  <h3 style={{ display: 'inline', fontSize: '1rem' }}>{f.q}</h3>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>

          {/* ---------- sources ---------- */}
          <h2 className="section-title">Sources</h2>
          <ol>
            {SOURCES.map((s) => (
              <li key={s.id} style={{ marginBottom: '.8rem' }}>
                {s.url ? (
                  <a href={s.url} rel="nofollow noopener">
                    {s.label}
                  </a>
                ) : (
                  <strong>{s.label}</strong>
                )}
                . Read {s.readOn}. {s.note}
              </li>
            ))}
          </ol>

          <div className="disclaimer" style={{ marginTop: '2rem' }}>
            <p style={{ marginTop: 0 }}>
              <strong>About this page.</strong> It is published by {PUBLISHER.legalName}, the
              promoter of this project, and is a reference sheet rather than an independent review.
              Figures are reproduced from the sources named against each one and were correct on the
              dates shown. Plans, approvals and specifications are subject to change and to the
              final agreement for sale. Nothing here is an offer or an allotment.
            </p>
            <p style={{ marginBottom: 0 }}>
              Registered office: {PUBLISHER.address}. Project enquiries:{' '}
              <a href={`mailto:${PROJECT.projectEmail}`}>{PROJECT.projectEmail}</a>. Full project
              details, the current price and the registration certificate are on the{' '}
              <a href={PROJECT_PAGE}>Godrej Verano project page</a>, and other developments on this
              corridor are listed under{' '}
              <a href={CORRIDOR_PAGE}>Golf Course Extension Road, Gurugram</a>.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
