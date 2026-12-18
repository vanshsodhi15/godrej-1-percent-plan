import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import { VERANO_CSS, CRUMB_CSS } from '@/data/verano-ui';
import {
  APPROVALS_APPLIED,
  APPROVALS_OBTAINED,
  BOOKING_POLICY,
  BASE_PRICE,
  BUILT_FORM,
  CARPET_RATIO,
  CLUBS,
  CLUB_TOTAL_SQFT,
  CONNECTIVITY,
  CORRIDOR_PAGE,
  DELIVERY_RECORD,
  DISTANCES,
  FACT_BOOK,
  FACT_BOOK_CITATIONS,
  FACT_BOOK_FAQS,
  HEADLINES,
  HOME_TYPES,
  LAND,
  PARKING,
  PAYMENT_PLAN,
  FACT_BOOK_CASUAL_FAQS,
  PRICE_EXTRAS,
  PRICING,
  PROJECT,
  ON_REQUEST,
  POSSESSION_POST,
  PROJECT_PAGE,
  PUBLISHER,
  SALES,
  SITE,
  STUDY_POST,
  UNIT_NOTE,
  UPDATED,
  UPDATED_ISO,
} from '@/data/verano-factbook-content';

const TITLE = 'Godrej Verano fact book: price, possession, floor plans and RERA';
const DESC =
  'Godrej Verano, Sector 63A on Golf Course Extension Road, Gurugram. 3 BHK from Rs 4.80 Cr, possession 31 August 2033, 4 towers, 624 homes and three clubs across 2.08 lakh sq ft. Carpet areas, payment plan, approvals and RERA registration.';

const NAV = [
  ['overview', 'Overview'],
  ['homes', 'Homes and prices'],
  ['clubs', 'Clubs'],
  ['location', 'Location'],
  ['payment', 'Payment plan'],
  ['approvals', 'Approvals'],
  ['possession', 'Possession'],
  ['enquire', 'On request'],
  ['faqs', 'FAQs'],
  ['casual', 'Asked another way'],
];

/** Milestone amounts are worked from the starting price, so they cannot drift
 *  from it. They are estimates: a buyer's own cost sheet will differ. */
/** Decorative only. The club name and area are text right beside them, so
 *  nothing here is the sole carrier of a fact. */
const CLUB_ICONS = [
  'M4 20 20 4 M9 4h11v11',                                   // racquet
  'M3 17c3-2 5 2 8 0s5-2 8 0 M3 12c3-2 5 2 8 0s5-2 8 0',     // water
  'M4 20V9l8-5 8 5v11 M9 20v-6h6v6',                         // building
];

function inr(pct: number): string {
  const n = (BASE_PRICE * pct) / 100;
  return n >= 1e7 ? `Rs ${(n / 1e7).toFixed(2)} Cr` : `Rs ${(n / 1e5).toFixed(0)} lakh`;
}

function ld(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export default function VeranoFactBook() {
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
        '@id': `${PROJECT_PAGE}/#project`,
        name: PROJECT.name,
        url: PROJECT_PAGE,
        numberOfAccommodationUnits: BUILT_FORM.totalUnits,
        address: {
          '@type': 'PostalAddress',
          streetAddress: PROJECT.location,
          addressLocality: 'Gurugram',
          addressRegion: 'Haryana',
          addressCountry: 'IN',
        },
        identifier: [
          { '@type': 'PropertyValue', name: 'HRERA registration', value: PROJECT.reraNumber },
          { '@type': 'PropertyValue', name: 'DTCP licence', value: PROJECT.dtcpLicence },
        ],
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
        about: { '@id': `${PROJECT_PAGE}/#project` },
        breadcrumb: { '@id': `${FACT_BOOK}#breadcrumb` },
        hasPart: { '@id': `${FACT_BOOK}#faqs` },
        dateModified: UPDATED_ISO,
      },
      {
        '@type': 'FAQPage',
        '@id': `${FACT_BOOK}#faqs`,
        mainEntity: [...FACT_BOOK_FAQS, ...FACT_BOOK_CASUAL_FAQS].map((f) => ({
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
      <SEO title={TITLE} description={DESC} canonical={FACT_BOOK} ogImage="" schema={[ld(graph)]} />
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
              <span aria-current="page">Fact book</span>
            </li>
          </ol>
        </nav>

        <header className="vr-hero">
          <p className="eyebrow">{PROJECT.location}</p>
          <h1>Godrej Verano fact book</h1>
          <p className="sub">
            Everything a buyer asks before a site visit: what it costs, when it is handed over, how
            big the homes are, what is inside the clubs and where the project stands on approvals.
          </p>
          <p className="updated">Updated {UPDATED}</p>
          <div className="vr-heads">
            {HEADLINES.map((h) => (
              <div key={h.label}>
                <b>{h.value}</b>
                <span>{h.label}</span>
                <em>{h.note}</em>
              </div>
            ))}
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
          <section className="vr-sec vr-num" id="overview">
            <h2>The project at a glance</h2>
            <p className="lede">
              Godrej Verano is a {BUILT_FORM.towers}-tower residential project in{' '}
              {PROJECT.location}, built by {PUBLISHER.legalName}. The towers run to{' '}
              {BUILT_FORM.floorsPerTower} and hold {BUILT_FORM.totalUnits} homes between them, which
              is {BUILT_FORM.homesPerTower} per tower. Construction starts{' '}
              {BUILT_FORM.constructionStart} and possession is {BUILT_FORM.reraCompletion}.
            </p>
            <div className="vr-grid vr-g3">
              <div className="vr-card">
                <h3>The land</h3>
                <p>
                  {LAND.projectAcres} acres, or {LAND.projectSqm} sq m, registered with Haryana RERA.
                  The wider licence covers {LAND.licensedAcres} acres, with about{' '}
                  {LAND.futurePhaseAcres} acres held back for a future phase.{' '}
                  {LAND.openSpace.charAt(0).toUpperCase() + LAND.openSpace.slice(1)} of the project
                  is open, with amenities across about {LAND.amenityAcres} acres.{' '}
                  {LAND.futurePhaseNote}
                </p>
              </div>
              <div className="vr-card">
                <h3>The towers</h3>
                <p>
                  {BUILT_FORM.towers} residential towers, {BUILT_FORM.towerNames}, of{' '}
                  {BUILT_FORM.floorsPerTower}, alongside {BUILT_FORM.clubBuildings} separate club
                  buildings. {PARKING}
                </p>
              </div>
              <div className="vr-card">
                <h3>The team</h3>
                <p>
                  Architecture by {PROJECT.architects}, with {PROJECT.designPartner} as design
                  partner and {PROJECT.interiors} consulting on interiors.{' '}
                  {PROJECT.projectConsultants} are the project consultants.
                </p>
              </div>
            </div>
          </section>

          <section className="vr-sec vr-num" id="homes">
            <h2>Homes and prices</h2>
            <p className="lede">
              Four plan types. Areas below are carpet areas as filed with Haryana RERA, which is the
              area inside the walls of the home, not a super built-up figure.
            </p>
            <p className="vr-est">
              Prices start at <strong>{PRICING.startingPrice}</strong> for a 3 BHK,{' '}
              {PRICING.basis}. No range is published for any plan, because offers move and the cost
              sheet for the tower and floor you choose carries the final figure. Ask the sales team
              for the current cost sheet on the plan you want.
            </p>
            <div className="vr-grid vr-g2">
              {HOME_TYPES.map((h) => (
                <div className="vr-card" key={h.name}>
                  <h3>{h.name}</h3>
                  {h.price ? (
                    <div className="price">{h.price}</div>
                  ) : (
                    <div className="price onreq">
                      On request{' '}
                      <a href={`tel:${SALES.phoneHref}`}>{SALES.phone}</a>
                    </div>
                  )}
                  <div className="area">
                    {h.carpetSqm} sq m carpet, {h.carpetSqft} sq ft
                  </div>
                  <p>{h.note}</p>
                </div>
              ))}
            </div>
            <div className="vr-note">
              <strong>About the areas.</strong> {UNIT_NOTE}
            </div>

            <h3 id="loading" style={{ fontSize: '1.2rem', margin: '2.4rem 0 .5rem' }}>
              What you are sold, and how much of it is carpet
            </h3>
            <p className="lede" style={{ marginBottom: '1.2rem' }}>
              A home is sold on its saleable area, which is larger than the carpet area inside its
              walls. Here is what that means against the carpet area actually filed with Haryana
              RERA.
            </p>
            <div className="vr-grid vr-g3">
              <div className="vr-card">
                <h3>{CARPET_RATIO.carpetSqft} sq ft</h3>
                <p>
                  Carpet area of a 3 BHK, which is {CARPET_RATIO.carpetSqm} sq m. This is the
                  usable floor inside the walls of the home.
                </p>
              </div>
              <div className="vr-card">
                <h3>{CARPET_RATIO.saleableSqft} sq ft</h3>
                <p>
                  The saleable area a 3 BHK is sold on, approximately. The cost sheet for the tower
                  and floor you choose carries the exact figure.
                </p>
              </div>
              <div className="vr-card">
                <h3>{CARPET_RATIO.carpetShare}</h3>
                <p>
                  Of the saleable area is carpet, so the loading is{' '}
                  {CARPET_RATIO.loading}. What that buys you is set out below.
                </p>
              </div>
            </div>
            <div className="vr-note">
              <strong>Why the loading is what it is.</strong> {CARPET_RATIO.explanation}
            </div>
          </section>

          <section className="vr-sec vr-num" id="clubs">
            <h2>Three clubs, {CLUB_TOTAL_SQFT} sq ft</h2>
            <p className="lede">
              Amenities sit in {BUILT_FORM.clubBuildings} separate buildings rather than one block,
              spread across about {LAND.amenityAcres} acres.
            </p>
            <div className="vr-grid vr-g3">
              {CLUBS.map((c, i) => (
                <div className="vr-club" key={c.name}>
                  <div className="top">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path d={CLUB_ICONS[i] ?? CLUB_ICONS[0]} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <h3>{c.name}</h3>
                    <b>{c.sqft}</b>
                    <em>sq ft</em>
                  </div>
                  <ul>
                    {c.facilities.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="vr-sec vr-num" id="location">
            <h2>Location and connectivity</h2>
            <p className="lede">{CONNECTIVITY}</p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <thead>
                  <tr>
                    <th scope="col">Destination</th>
                    <th scope="col" className="n">Distance</th>
                    <th scope="col" className="n">Drive</th>
                  </tr>
                </thead>
                <tbody>
                  {DISTANCES.map((d) => (
                    <tr key={d.place}>
                      <th scope="row">{d.place}</th>
                      <td className="n">{d.km}</td>
                      <td className="n">{d.mins ?? ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="vr-sec vr-num" id="payment">
            <h2>Payment plan</h2>
            <p className="lede">
              Seven milestones from application to possession. Two of them are tied to construction
              reaching a given floor, so the timing follows the build.
            </p>
            <p className="vr-est">
              Amounts shown are <strong>estimated</strong> on the Rs 4.80 crore starting price, to
              show the shape of the cash flow. Your own cost sheet will carry the exact figures for
              the unit you choose.
            </p>
            <div className="vr-bar" aria-hidden="true">
              {PAYMENT_PLAN.map((p) => (
                <span key={p.stage} style={{ flex: p.percent }}>
                  {p.percent}%
                </span>
              ))}
            </div>
            <ul className="vr-pay">
              {PAYMENT_PLAN.map((p) => (
                <li key={p.stage}>
                  <div className="pc">{p.percent}%</div>
                  <div className="st">
                    {p.stage}
                    <b>{inr(p.percent)}</b>
                  </div>
                </li>
              ))}
            </ul>
            <div className="vr-note">
              <strong>What the price does not include.</strong> {PRICE_EXTRAS} {BOOKING_POLICY}
            </div>
          </section>

          <section className="vr-sec vr-num" id="approvals">
            <h2>Approvals and registration</h2>
            <p className="lede">
              Godrej Verano is registered with Haryana RERA under {PROJECT.reraNumber}, dated{' '}
              {PROJECT.reraDated}, and is built under DTCP licence {PROJECT.dtcpLicence}. Every
              approval below is listed in that registration, with its date.
            </p>
            <div className="vr-grid vr-g2">
              <div>
                <h3 style={{ fontSize: '1rem', margin: '0 0 .6rem' }}>
                  Received <span className="vr-pill vr-done">{APPROVALS_OBTAINED.length} approvals</span>
                </h3>
                <ul className="vr-appr">
                  {APPROVALS_OBTAINED.map((a) => (
                    <li className="vr-tick" key={a.name}>
                      <span>{a.name}</span>
                      <span>{a.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', margin: '0 0 .6rem' }}>
                  Applied for <span className="vr-pill vr-soon">{APPROVALS_APPLIED.length} pending</span>
                </h3>
                <ul className="vr-appr">
                  {APPROVALS_APPLIED.map((a) => (
                    <li className="vr-wait" key={a.name}>
                      <span>{a.name}</span>
                      <span>{a.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="vr-sec vr-num" id="possession">
            <h2>Possession</h2>
            <p className="lede">
              Possession at Godrej Verano is <strong>{BUILT_FORM.reraCompletion}</strong>. That is
              the date Godrej Properties has declared to Haryana RERA as the likely date of
              completing the project, and it is the date the promoter is accountable for.
              Construction starts {BUILT_FORM.constructionStart}.
            </p>
            <div className="vr-note">
              <strong>Godrej&rsquo;s record on handing over.</strong> Whether Godrej Properties
              delivers is a fair question to ask before buying, and it is answered separately on the{' '}
              <a href={DELIVERY_RECORD}>Gurugram delivery record</a>, which lists every Godrej
              project in the city with the possession date published for it.
            </div>
          </section>

          <section className="vr-sec vr-num" id="enquire">
            <h2>Answers the sales team gives you</h2>
            <p className="lede">
              Some of what a buyer wants to know changes week to week, or is issued against a
              specific unit. Rather than publish a figure that would be out of date by the time you
              read it, here is what to ask for and who to ask.
            </p>
            <div className="vr-grid vr-g2">
              {ON_REQUEST.map((o) => (
                <div className="vr-card vr-ask" key={o.q}>
                  <h3>{o.q}</h3>
                  <p>{o.a}</p>
                </div>
              ))}
            </div>
            <div className="vr-ask-bar">
              <div>
                <strong>Godrej Verano sales team</strong>
                <span>For the cost sheet, floor plans and current availability</span>
              </div>
              <div className="links">
                <a className="vr-btn" href={`tel:${SALES.phoneHref}`}>
                  {SALES.phone}
                </a>
                <a href={`mailto:${SALES.email}`}>{SALES.email}</a>
              </div>
            </div>
          </section>

          <section className="vr-sec vr-num" id="faqs">
            <h2>Questions buyers ask</h2>
            <div className="vr-faq">
              {FACT_BOOK_FAQS.map((f, i) => (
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
              {FACT_BOOK_CASUAL_FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p className="ans">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="vr-cta">
            <h2>Planning a visit?</h2>
            <p>
              The sales team can share the current cost sheet, the unit availability and the floor
              plates for the tower you are looking at.
            </p>
            <a className="vr-btn" href={PROJECT_PAGE}>
              Godrej Verano project page
            </a>
            <p style={{ marginTop: '1.2rem', marginBottom: 0, fontSize: '.9rem' }}>
              Or call{' '}
              <a className="plain" href={`tel:${SALES.phoneHref}`}>
                {SALES.phone}
              </a>{' '}
              and write to{' '}
              <a className="plain" href={`mailto:${SALES.email}`}>
                {SALES.email}
              </a>
            </p>
          </div>

          <section className="vr-sec" id="sources">
            <h2 style={{ fontSize: '1.15rem' }}>References</h2>
            <ol className="vr-cites">
              {FACT_BOOK_CITATIONS.map((c) => (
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
              Read next: <a href={STUDY_POST}>how five Golf Course Extension Road projects compare
              on density and open space</a>, a comparison built from the Haryana RERA filings, and{' '}
              <a href={POSSESSION_POST}>when is possession at Godrej Verano</a>, on what a declared
              completion date commits a promoter to.
            </p>
            <p>
              Published by {PUBLISHER.legalName}, the promoter of this project. Figures were correct
              on {UPDATED}. Plans, specifications and prices are subject to change and to the final
              agreement for sale. Nothing on this page is an offer or an allotment.
            </p>
            <p style={{ marginBottom: 0 }}>
              Haryana RERA {PROJECT.reraNumber}. Registered office: {PUBLISHER.address}.
            </p>
          </footer>
        </div>
      </div>
    </Layout>
  );
}
