import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import { VERANO_CSS, CRUMB_CSS } from '@/data/verano-ui';
import {
  CORRIDOR_PAGE,
  DELAY_RIGHTS_PAGE,
  DELIVERY_CASUAL_FAQS,
  DELIVERY_CITATIONS,
  DELIVERY_FAQS,
  DELIVERY_RECORD,
  FACT_BOOK,
  GURUGRAM_PROJECTS,
  HANDOVER,
  POSSESSION_POST,
  PROJECT,
  PROJECT_PAGE,
  PUBLISHER,
  SITE,
  STUDY_POST,
  UPDATED,
  UPDATED_ISO,
} from '@/data/verano-factbook-content';

const TITLE = 'Godrej Properties delivery record in Gurugram';
const DESC =
  'Every Godrej Properties project in Gurugram with its possession date: seven complete, nine under construction. More than 5,600 homes handed over across all Godrej projects in the last three and a half financial years.';

const NAV = [
  ['record', 'The record'],
  ['complete', 'Complete'],
  ['building', 'Under construction'],
  ['protection', 'If possession is late'],
  ['verify', 'Verify it yourself'],
  ['faqs', 'FAQs'],
  ['casual', 'Asked another way'],
];

function ld(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export default function VeranoDeliveryRecord() {
  const asAt = UPDATED_ISO;
  const done = GURUGRAM_PROJECTS.filter((p) => p.possessionIso && p.possessionIso < asAt);
  const building = GURUGRAM_PROJECTS.filter((p) => p.possessionIso && p.possessionIso >= asAt);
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
        dateModified: UPDATED_ISO,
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
        mainEntity: [...DELIVERY_FAQS, ...DELIVERY_CASUAL_FAQS].map((f) => ({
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

  const table = (rows: typeof GURUGRAM_PROJECTS, pill: 'vr-done' | 'vr-soon' | null, word: string) => (
    <div className="vr-scroll">
      <table className="vr-tbl">
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col">Location</th>
            <th scope="col" className="n">Possession</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.slug}>
              <th scope="row">
                <a href={`${SITE}/gurugram/residential/${p.slug}`}>{p.name}</a>{' '}
                {pill && <span className={`vr-pill ${pill}`}>{word}</span>}
              </th>
              <td>{p.sector}</td>
              <td className="n">{p.possession ?? 'Not published'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <Layout>
      <SEO title={TITLE} description={DESC} canonical={DELIVERY_RECORD} ogImage="" schema={[ld(graph)]} />
      <Head>
        <style dangerouslySetInnerHTML={{ __html: VERANO_CSS + CRUMB_CSS }} />
      </Head>

      <div className="vr">
        <nav className="vr-crumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <a href={`${SITE}/`}>Godrej Properties</a>
            </li>
            <li>
              <a href={CORRIDOR_PAGE}>Golf Course Extension Road, Gurugram</a>
            </li>
            <li>
              <a href={PROJECT_PAGE}>{PROJECT.name}</a>
            </li>
            <li>
              <span aria-current="page">Delivery record</span>
            </li>
          </ol>
        </nav>

        <header className="vr-hero">
          <p className="eyebrow">Gurugram</p>
          <h1>The Godrej Properties delivery record</h1>
          <p className="sub">
            Every Godrej Properties project in Gurugram, and the possession date published for each
            one. Seven are complete, nine are under construction.
          </p>
          <p className="updated">Updated {UPDATED}</p>
          <div className="vr-heads">
            <div>
              <b>5,600+</b>
              <span>homes handed over</span>
              <em>last 3.5 years</em>
            </div>
            <div>
              <b>1,600</b>
              <span>of those in H1 FY27</span>
              <em>recent pace</em>
            </div>
            <div>
              <b>{GURUGRAM_PROJECTS.length}</b>
              <span>projects in Gurugram</span>
              <em>total</em>
            </div>
            <div>
              <b>{done.length}</b>
              <span>past their possession date</span>
              <em>complete</em>
            </div>
          </div>
        </header>

        <nav className="vr-nav" aria-label="On this page">
          <ul>
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="vr-wrap">
          <section className="vr-sec vr-num" id="record">
            <h2>What Godrej has handed over</h2>
            <p className="lede">
              {HANDOVER.homes} have been handed over across {HANDOVER.scope} in{' '}
              {HANDOVER.window}, including {HANDOVER.recent}. In Gurugram specifically, Godrej
              Properties has {GURUGRAM_PROJECTS.length} residential projects. {done.length} of them
              are past the possession date published for them, the earliest being {done[0].name} in{' '}
              {done[0].sector} at {done[0].possession}. {building.length} are under construction and{' '}
              {unstated.length} do not publish a date.
            </p>
          </section>

          <section className="vr-sec vr-num" id="complete">
            <h2>Past their possession date</h2>
            <p className="lede">
              These {done.length} Gurugram projects are past the possession date Godrej Properties
              published for them, running from {done[0].possession} to{' '}
              {done[done.length - 1].possession}.
            </p>
            {table(done, 'vr-done', 'Complete')}
          </section>

          <section className="vr-sec vr-num" id="building">
            <h2>Under construction</h2>
            <p className="lede">
              {building.length} Gurugram projects have possession dates still ahead. Godrej Verano
              carries the date declared to Haryana RERA; the others carry the date published on
              their own project page.
            </p>
            {table(building, 'vr-soon', 'Building')}
            {unstated.length > 0 && (
              <>
                <h3 style={{ fontSize: '1.05rem', margin: '2rem 0 .8rem' }}>
                  No possession date published
                </h3>
                {table(unstated, null, '')}
              </>
            )}
          </section>

          <section className="vr-sec vr-num" id="protection">
            <h2>If possession is late</h2>
            <p className="lede">
              Section 18 of the Real Estate (Regulation and Development) Act, 2016 gives a buyer
              whose home is handed over late two options: withdraw from the project and claim a
              refund with interest, or stay in the project and claim interest for every month of
              delay. Each state sets the rate and the refund window in its own rules.
            </p>
            <div className="vr-note">
              <strong>The position state by state.</strong> Godrej Properties sets out the rule and
              the source for each state it builds in, on{' '}
              <a href={DELAY_RIGHTS_PAGE}>what a buyer is entitled to when possession is delayed</a>.
            </div>
          </section>

          <section className="vr-sec vr-num" id="verify">
            <h2>Verifying any of this yourself</h2>
            <p className="lede">
              Every registered project has a public record with its state regulator carrying the
              promoter, the land area, the approvals, the unit schedule and the declared completion
              date. For Gurugram that is the Haryana Real Estate Regulatory Authority, and each
              project page on godrejproperties.com carries its own registration number.
            </p>
            <div className="vr-note">
              <strong>For Godrej Verano specifically,</strong> the registration, the approvals with
              dates, the carpet areas, the payment plan and the price are all set out in the{' '}
              <a href={FACT_BOOK}>Godrej Verano fact book</a>.
            </div>
          </section>

          <section className="vr-sec vr-num" id="faqs">
            <h2>Questions buyers ask</h2>
            <div className="vr-faq">
              {DELIVERY_FAQS.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p className="ans">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="vr-sec vr-num" id="casual">
            <h2>Asked another way</h2>
            <p className="lede">
              The same answers, in the words buyers actually use when they ask us or search for it.
            </p>
            <div className="vr-faq">
              {DELIVERY_CASUAL_FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p className="ans">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="vr-cta">
            <h2>Looking at a Godrej project in Gurugram?</h2>
            <p>
              Each project page carries its own plans, pricing and registration number, and the
              sales team can confirm current availability.
            </p>
            <a className="vr-btn" href={`${SITE}/flats-in-gurugram`}>
              Godrej Properties in Gurugram
            </a>
          </div>

          <section className="vr-sec" id="sources">
            <h2 style={{ fontSize: '1.15rem' }}>References</h2>
            <ol className="vr-cites">
              {DELIVERY_CITATIONS.map((c) => (
                <li key={c.id}>
                  {c.url ? (
                    <a href={c.url} rel="nofollow noopener">
                      {c.label}
                    </a>
                  ) : (
                    c.label
                  )}
                  . {c.note}
                </li>
              ))}
            </ol>
          </section>

          <footer className="vr-foot">
            <p style={{ marginTop: 0 }}>
              Read next: <a href={POSSESSION_POST}>when is possession at Godrej Verano</a>, on what
              a declared completion date in a RERA filing commits a promoter to and how to check one
              yourself, and <a href={STUDY_POST}>how five Golf Course Extension Road projects
              compare on density and open space</a>.
            </p>
            <p>
              Published by {PUBLISHER.legalName} about its own projects. Possession dates are as
              published on each project page and were correct on {UPDATED}. Dates are subject to
              change and to the final agreement for sale in each case.
            </p>
            <p style={{ marginBottom: 0 }}>Registered office: {PUBLISHER.address}.</p>
          </footer>
        </div>
      </div>
    </Layout>
  );
}
