import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import {
  BUILT_FORM,
  CORRIDOR_PAGE,
  DELAY_RIGHTS_PAGE,
  DELIVERY_FAQS,
  DELIVERY_GAPS,
  DELIVERY_RECORD,
  DELIVERY_SCOPE,
  FACT_BOOK,
  GURUGRAM_PROJECTS,
  HANDOVER_AGGREGATE,
  PROJECT,
  PROJECT_PAGE,
  PROVENANCE_LABEL,
  PUBLICATION,
  PUBLISHER,
  SITE,
  type Provenance,
} from '@/data/verano-factbook-content';

const TITLE = 'Godrej Properties in Gurugram: the delivery record';
const VERANO_COMPLETION = BUILT_FORM.reraCompletion;
const DESC =
  'Every Godrej Properties project in Gurugram with the possession date published for it, which of them are past that date, and what Godrej has not yet published about actual handover. Updated 4 December 2026.';

function ld(obj: unknown): string {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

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
.vb-src-absent { border-color:#8a2f2f; color:#8a2f2f; background:#fdf2f2; }

.vb-tbl { width:100%; border-collapse:collapse; font-size:.95rem; }
.vb-tbl caption { text-align:left; font-size:.85rem; color:var(--vb-mute); padding:0 0 .6rem; }
.vb-tbl th, .vb-tbl td { text-align:left; padding:.6rem .7rem; border-bottom:1px solid var(--vb-line);
  vertical-align:top; }
.vb-tbl thead th { background:#f7f5f1; color:var(--vb-ink); font-size:.78rem; text-transform:uppercase;
  letter-spacing:.04em; }
.vb-tbl tbody th { background:transparent; color:var(--vb-ink); font-weight:400; text-transform:none;
  letter-spacing:normal; font-size:inherit; }
.vb-tbl td.n, .vb-tbl th.n { text-align:right; font-variant-numeric:tabular-nums; white-space:nowrap; }
.vb-tbl tbody tr:hover { background:#fcfbf9; }

.vb-stat { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:1rem; margin:1.2rem 0; }
.vb-stat div { border:1px solid var(--vb-line); border-radius:4px; padding:.9rem; background:#fff; }
.vb-stat b { display:block; font-size:1.6rem; line-height:1.15; font-variant-numeric:tabular-nums; }
.vb-stat span { display:block; font-size:.82rem; color:var(--vb-mute); margin:.3rem 0 .5rem; }

.vb-pill { display:inline-block; font-size:.72rem; font-weight:700; text-transform:uppercase;
  padding:.16em .55em; border-radius:3px; letter-spacing:.03em; white-space:nowrap; }
.vb-ok { background:#f1f8f4; color:#1f6f43; border:1px solid #1f6f43; }
.vb-wait { background:#fdfaf0; color:#8a6d1f; border:1px solid #8a6d1f; }
.vb-no { background:#fdf2f2; color:#8a2f2f; border:1px solid #8a2f2f; }

.vb-note { font-size:.9rem; color:var(--vb-mute); margin:.6rem 0 0; }
.vb-gap { border:1px solid #e8d6d6; border-left:3px solid #8a2f2f; border-radius:4px;
  padding:1rem 1.1rem; background:#fffbfb; margin:1rem 0; }
.vb-gap h3 { margin:0 0 .5rem; font-size:1.05rem; }

@media (max-width:640px){
  .vb-tbl { font-size:.86rem; }
  .vb-tbl th, .vb-tbl td { padding:.45rem .4rem; }
}
`;

export default function VeranoDeliveryRecord() {
  const isDraft = PUBLICATION.status !== 'approved';
  const asAt = DELIVERY_SCOPE.asAt;

  const past = GURUGRAM_PROJECTS.filter((p) => p.possessionIso && p.possessionIso < asAt);
  const ahead = GURUGRAM_PROJECTS.filter((p) => p.possessionIso && p.possessionIso >= asAt);
  const unstated = GURUGRAM_PROJECTS.filter((p) => !p.possessionIso);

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
        '@type': 'WebPage',
        '@id': `${DELIVERY_RECORD}#webpage`,
        url: DELIVERY_RECORD,
        name: TITLE,
        description: DESC,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: { '@id': `${SITE}/#organization` },
        about: { '@id': `${SITE}/#organization` },
        breadcrumb: { '@id': `${DELIVERY_RECORD}#breadcrumb` },
        hasPart: { '@id': `${DELIVERY_RECORD}#faqs` },
        dateModified: asAt,
      },
      {
        '@type': 'ItemList',
        '@id': `${DELIVERY_RECORD}#projects`,
        name: 'Godrej Properties residential projects in Gurugram',
        numberOfItems: GURUGRAM_PROJECTS.length,
        itemListElement: GURUGRAM_PROJECTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.name,
          url: `${SITE}/gurugram/residential/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${DELIVERY_RECORD}#faqs`,
        mainEntity: DELIVERY_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${DELIVERY_RECORD}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Godrej Properties', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Golf Course Extension Road, Gurugram', item: CORRIDOR_PAGE },
          { '@type': 'ListItem', position: 3, name: PROJECT.name, item: PROJECT_PAGE },
          { '@type': 'ListItem', position: 4, name: 'Delivery record', item: DELIVERY_RECORD },
        ],
      },
    ],
  };

  const row = (p: (typeof GURUGRAM_PROJECTS)[number]) => (
    <tr key={p.slug}>
      <th scope="row">
        <a href={`${SITE}/gurugram/residential/${p.slug}`}>{p.name}</a>
      </th>
      <td>{p.sector}</td>
      <td className="n">{p.possession ?? 'Not published'}</td>
    </tr>
  );

  return (
    <Layout>
      <SEO
        title={`${TITLE} | Godrej Properties`}
        description={DESC}
        canonical={DELIVERY_RECORD}
        ogImage=""
        schema={[ld(graph)]}
      />
      <Head>
        {isDraft && <meta name="robots" content="noindex, nofollow" />}
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
      </Head>

      <div className="vb">
        <section className="project-hero">
          <h1 style={{ maxWidth: 900, margin: '0 auto' }}>
            Godrej Properties in Gurugram: the delivery record
          </h1>
          <p style={{ maxWidth: 780, margin: '1rem auto 0' }}>
            Every Gurugram project Godrej Properties lists, the possession date published for each,
            and an honest account of what this page cannot yet tell you.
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
            marked <code>noindex, nofollow</code>. Drafted {PUBLICATION.draftedOn}.
          </div>
        )}

        <div className="content-container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href={`${SITE}/`}>Godrej Properties</a> <span aria-hidden="true">/</span>{' '}
            <a href={CORRIDOR_PAGE}>Golf Course Extension Road, Gurugram</a>{' '}
            <span aria-hidden="true">/</span> <a href={PROJECT_PAGE}>Godrej Verano</a>{' '}
            <span aria-hidden="true">/</span> <span>Delivery record</span>
          </nav>

          <div className="summary-card">
            <p>
              <strong>The short answer.</strong> {HANDOVER_AGGREGATE.homes} have been handed over
              across {HANDOVER_AGGREGATE.scope} in {HANDOVER_AGGREGATE.window}, including{' '}
              {HANDOVER_AGGREGATE.recent}. In Gurugram specifically, Godrej Properties lists{' '}
              {GURUGRAM_PROJECTS.length} residential projects. {past.length} of them carry a
              possession date that has already passed, the earliest being {past[0].name} in{' '}
              {past[0].sector} at {past[0].possession}. {ahead.length} have possession dates still
              ahead, and {unstated.length} publish none.
            </p>
            <p className="vb-note">
              One thing this page is careful not to claim: a possession date in the past is the date
              Godrej <em>published</em> for that project, not a record of the day it was actually
              handed over. The difference matters, and the section on what is missing says exactly
              what is still owed.
            </p>
          </div>

          <div className="vb-stat">
            <div>
              <b>5,600+</b>
              <span>homes handed over in {HANDOVER_AGGREGATE.window}, company wide</span>
              <Src p="factbook" />
            </div>
            <div>
              <b>1,600</b>
              <span>of those in the first half of FY27</span>
              <Src p="factbook" />
            </div>
            <div>
              <b>{GURUGRAM_PROJECTS.length}</b>
              <span>Gurugram projects listed by Godrej Properties</span>
              <Src p="gpl-site" />
            </div>
            <div>
              <b>{past.length}</b>
              <span>of those past their published possession date</span>
              <Src p="derived" />
            </div>
          </div>

          <h2 className="section-title">Past their published possession date</h2>
          <div className="table-wrapper">
            <table className="vb-tbl">
              <caption>
                Possession dates as published on each project page at godrejproperties.com, read{' '}
                {asAt}. These are published possession dates, not recorded handover dates.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">Location</th>
                  <th scope="col" className="n">
                    Possession published
                  </th>
                </tr>
              </thead>
              <tbody>{past.map(row)}</tbody>
            </table>
          </div>

          <h2 className="section-title">Still under construction</h2>
          <div className="table-wrapper">
            <table className="vb-tbl">
              <caption>
                Possession dates still ahead as at {asAt}. Godrej Verano carries the date filed with
                Haryana RERA; the others carry the date published on the project page.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">Location</th>
                  <th scope="col" className="n">
                    Possession published
                  </th>
                </tr>
              </thead>
              <tbody>{ahead.map(row)}</tbody>
            </table>
          </div>

          {unstated.length > 0 && (
            <>
              <h2 className="section-title">No possession date published</h2>
              <div className="table-wrapper">
                <table className="vb-tbl">
                  <caption>
                    These project pages carry no possession date as at {asAt}. Each project&rsquo;s
                    registration record with the state regulator remains the place to verify its
                    filed completion date.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Project</th>
                      <th scope="col">Location</th>
                      <th scope="col" className="n">
                        Possession published
                      </th>
                    </tr>
                  </thead>
                  <tbody>{unstated.map(row)}</tbody>
                </table>
              </div>
            </>
          )}

          <h2 className="section-title">What this page does not yet tell you</h2>
          <p>
            A delivery record is only worth reading if it is candid about its own gaps. These are
            the datasets that would complete it. Each has been requested, and each will be published
            here when it is supplied rather than estimated in the meantime.
          </p>
          <div className="vb-gap">
            <h3>
              Requested, not yet available <Src p="absent" />
            </h3>
            <div className="table-wrapper">
              <table className="vb-tbl">
                <thead>
                  <tr>
                    <th scope="col">Dataset</th>
                    <th scope="col">Sits with</th>
                  </tr>
                </thead>
                <tbody>
                  {DELIVERY_GAPS.map((g) => (
                    <tr key={g.item}>
                      <th scope="row">{g.item}</th>
                      <td>{g.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="vb-note" style={{ marginBottom: 0 }}>
              Until the first two of those arrive, no statement on this page should be read as a
              claim that any project was handed over on the date originally committed.
            </p>
          </div>

          <h2 className="section-title">What a buyer is protected by</h2>
          <div className="card card-accent">
            <p style={{ margin: 0 }}>
              Section 18 of the Real Estate (Regulation and Development) Act, 2016 gives a buyer
              whose home is handed over late two options: withdraw and claim a refund with interest,
              or stay in the project and claim interest for every month of delay. Each state sets
              the rate and the refund window in its own rules. Godrej Properties sets out the
              position state by state, with the rule and the source for each, on{' '}
              <a href={DELAY_RIGHTS_PAGE}>
                what a buyer is entitled to when possession is delayed
              </a>
              .
            </p>
          </div>

          <h2 className="section-title">Verifying any of this independently</h2>
          <p>
            Every registered project has a public record with its state regulator carrying the
            promoter, the land area, the approvals, the unit schedule and the filed completion date.
            For Gurugram that is the Haryana Real Estate Regulatory Authority. Each project page on
            godrejproperties.com carries its own registration number in the disclaimer at the foot
            of the page.
          </p>
          <p>
            For Godrej Verano specifically, every registered figure and its source is set out in the{' '}
            <a href={FACT_BOOK}>Godrej Verano fact book</a>.
          </p>
          <p className="vb-note">{DELIVERY_SCOPE.note}</p>

          <h2 className="section-title">Questions buyers ask</h2>
          <div className="faq-section">
            {DELIVERY_FAQS.map((f, i) => (
              <details className="faq-item" key={f.q} open={i === 0}>
                <summary>
                  <h3 style={{ display: 'inline', fontSize: '1rem' }}>{f.q}</h3>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>

          <h2 className="section-title">Sources</h2>
          <ol>
            <li style={{ marginBottom: '.8rem' }}>
              Project pages at{' '}
              <a href={`${SITE}/flats-in-gurugram`}>godrejproperties.com, Gurugram</a>. Read {asAt}.
              The possession date, location and project list on this page come from these pages and
              from nowhere else.
            </li>
            <li style={{ marginBottom: '.8rem' }}>
              <strong>Godrej Properties, handover figures supplied to this page.</strong> Read{' '}
              {asAt}. The source of the two aggregate numbers above: homes handed over in{' '}
              {HANDOVER_AGGREGATE.window}, and the first-half FY27 figure. Company wide, not
              Gurugram alone.
            </li>
            <li style={{ marginBottom: '.8rem' }}>
              <strong>Haryana Real Estate Regulatory Authority, registration records.</strong> The
              source for Godrej Verano&rsquo;s filed completion date of {VERANO_COMPLETION}, and the
              place to verify the filed date for any other registered project listed here. Each
              project page on godrejproperties.com carries its own registration number.
            </li>
          </ol>

          <div className="disclaimer" style={{ marginTop: '2rem' }}>
            <p style={{ marginTop: 0 }}>
              <strong>About this page.</strong> It is published by {PUBLISHER.legalName} about its
              own projects, and is a reference sheet rather than an independent assessment. Dates
              are reproduced from the sources named and were correct on {asAt}. Possession dates are
              subject to change and to the final agreement for sale in each case.
            </p>
            <p style={{ marginBottom: 0 }}>
              Registered office: {PUBLISHER.address}. Enquiries:{' '}
              <a href={`mailto:${PUBLISHER.enquiryEmail}`}>{PUBLISHER.enquiryEmail}</a>.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
