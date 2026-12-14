import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import { VERANO_CSS } from '@/data/verano-ui';
import {
  ACRES,
  AREA_DEFINITIONS,
  BUILT_FORM,
  CASUAL_FAQS,
  COMMUTES,
  CARPET_PCT_HIGH,
  CARPET_PCT_LOW,
  COMMUTE_NOTE,
  DENSITY_NOTE,
  FLOORS_NOTE,
  DISCLAIMER,
  EMPLOYERS,
  EMPLOYER_NOTE,
  EPOQUE_BLOG,
  FACT_BOOK,
  FAQS,
  HEADLINES,
  HYDERABAD_LISTING,
  INTERCHANGE,
  MAINTENANCE,
  MAINTENANCE_NOTE,
  METRO,
  MULTIGEN,
  NEIGHBOURHOOD,
  NEIGHBOURHOOD_NOTE,
  PAYMENT_NOTE,
  PAYMENT_PLANS,
  POLICIES,
  PRICE_EXCLUDES,
  PRICE_INCLUDES,
  PRICE_NOTE,
  PRICING,
  PROJECT,
  PROJECT_PAGE,
  PUBLISHER,
  SALES,
  SITE,
  SIZE_NOTE,
  SOURCES,
  UNIT_PLANS,
  VARIANTS,
  VASTU,
  carpetPct,
  TELANGANA,
  TRACK_RECORD_ANSWER,
  TRACK_RECORD_CAVEAT,
  UNITS,
  UNITS_PER_ACRE,
  UNITS_PER_TOWER,
  UNIT_SPLIT_NOTE,
  UPDATED,
  UPDATED_ISO,
} from '@/data/epoque-factbook-content';

const TITLE =
  'Godrej Epoque fact book: price, possession, sizes and the Financial District commute';
const DESC =
  'Godrej Epoque, Neopolis Kokapet. 3 BHK from Rs 2.99 Cr and 4 BHK from Rs 4.35 Cr, all ' +
  'inclusive. Possession August 2031. 4.8 km and about 11 minutes from the Financial District. ' +
  '1,018 homes in 2 towers of 57 floors. Price inclusions, maintenance, homes per acre, the ' +
  'Godrej Telangana record and RERA registration P02400011291.';

const NAV: [string, string][] = [
  ['overview', 'Project facts'],
  ['homes', 'Homes and sizes'],
  ['cost', 'Total cost'],
  ['around', 'Getting around'],
  ['neighbourhood', 'The neighbourhood'],
  ['density', 'Building density'],
  ['record', 'Godrej in Telangana'],
  ['approvals', 'Approvals'],
  ['faqs', 'FAQs'],
  ['sources', 'Sources'],
];

/* The styles this page adds on top of the shared stylesheet: the breadcrumb
   trail the schema promises, and proper rules for the definition list and the
   source list. Both were borrowing `vr-pay`, which is styled for a `ul` and
   rendered them as a cramped two column grid. */
const PAGE_CSS = `
.vr-crumb{max-width:1080px;margin:0 auto;padding:1.4rem 1.5rem 0}
.vr-crumb ol{list-style:none;display:flex;flex-wrap:wrap;gap:.45rem;margin:0;padding:0;font-size:.85rem;opacity:.75}
.vr-crumb li+li::before{content:"/";margin-right:.45rem;opacity:.55}
.vr-crumb a{color:inherit;text-decoration:none;border-bottom:1px solid currentColor}
.vr-crumb a:hover{opacity:.7}
.vr-crumb [aria-current="page"]{font-weight:600;opacity:.9}
.vr-dl{margin:0}
.vr-dl>div{padding:1rem 0;border-top:1px solid rgba(17,17,17,.1)}
.vr-dl>div:first-child{border-top:0}
.vr-dl dt{margin:0 0 .4rem;font-size:1rem}
.vr-dl dd{margin:0;opacity:.85;line-height:1.65}
.vr-src{margin:0;padding-left:1.4rem}
.vr-src li{margin:0 0 1rem;line-height:1.65}
.vr-src li::marker{opacity:.5}
`;

const ld = (o: unknown) => JSON.stringify(o);

export default function EpoqueFactBook() {
  const allFaqs = [...FAQS, ...CASUAL_FAQS];

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: PUBLISHER.legalName,
        url: SITE,
        identifier: { '@type': 'PropertyValue', name: 'CIN', value: PUBLISHER.cin },
      },
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: PUBLISHER.legalName },
      {
        '@type': 'ApartmentComplex',
        '@id': `${PROJECT_PAGE}/#project`,
        name: PROJECT.name,
        url: PROJECT_PAGE,
        numberOfAccommodationUnits: UNITS,
        address: {
          '@type': 'PostalAddress',
          streetAddress: PROJECT.survey.value,
          addressLocality: PROJECT.addressLocality,
          addressRegion: PROJECT.addressRegion,
          postalCode: PROJECT.postalCode,
          addressCountry: 'IN',
        },
        additionalProperty: [
          {
            '@type': 'PropertyValue',
            name: 'Telangana RERA registration',
            value: PROJECT.reraNumber.value,
          },
          { '@type': 'PropertyValue', name: 'HMDA permit', value: PROJECT.hmdaPermit.value },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${FACT_BOOK}#webpage`,
        url: FACT_BOOK,
        name: TITLE,
        description: DESC,
        datePublished: UPDATED_ISO,
        dateModified: UPDATED_ISO,
        publisher: { '@id': `${SITE}/#organization` },
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': `${PROJECT_PAGE}/#project` },
        breadcrumb: { '@id': `${FACT_BOOK}#breadcrumb` },
        hasPart: { '@id': `${FACT_BOOK}#faqs` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${FACT_BOOK}#faqs`,
        mainEntity: allFaqs.map((f) => ({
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
          { '@type': 'ListItem', position: 2, name: 'Hyderabad', item: HYDERABAD_LISTING },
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
        {/* The production URL does not serve yet and the preview is crawlable,
            so the preview copy stays out of the index. The packager strips this
            and the release gate fails if it survives into the handoff. */}
        <meta name="robots" content="noindex, nofollow" key="robots" />
        <style dangerouslySetInnerHTML={{ __html: VERANO_CSS + PAGE_CSS }} />
      </Head>

      <div className="vr">
        <nav className="vr-crumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <a href={`${SITE}/`}>Godrej Properties</a>
            </li>
            <li>
              <a href={HYDERABAD_LISTING}>Hyderabad</a>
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
          <h1>Godrej Epoque fact book</h1>
          <p className="sub">
            What a buyer asks before a site visit: what it costs and what that price already
            covers, when it is handed over, how big the homes are, how long the drive to work
            actually takes, and what Godrej Properties has and has not delivered in Telangana.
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
              Godrej Epoque is a {BUILT_FORM.towers.value}-tower residential project in{' '}
              {PROJECT.location}, built by {PUBLISHER.legalName}. The towers run to{' '}
              {BUILT_FORM.floors.value} floors and hold {BUILT_FORM.totalUnits.value} homes between
              them, on {BUILT_FORM.landAcres.value} acres. It was launched in{' '}
              {PROJECT.launch.value} and the registered possession date is{' '}
              {PROJECT.possession.value}.
            </p>
            <div className="vr-grid vr-g3">
              <div className="vr-card">
                <h3>The land and the towers</h3>
                <p>
                  {BUILT_FORM.landAcres.value} acres at {PROJECT.survey.value}. Two towers of{' '}
                  {BUILT_FORM.floors.value} floors, holding {BUILT_FORM.totalUnits.value} homes,
                  which is about {UNITS_PER_TOWER} per tower.
                </p>
              </div>
              <div className="vr-card">
                <h3>Lifts and basements</h3>
                <p>
                  Tower 1 has {BUILT_FORM.liftsTower1.value}. Tower 2 has{' '}
                  {BUILT_FORM.liftsTower2.value}. Parking sits across{' '}
                  {BUILT_FORM.basements.value}.
                </p>
              </div>
              <div className="vr-card">
                <h3>The clubhouse</h3>
                <p>
                  {BUILT_FORM.clubSqft.value} sq ft. The amenity plan and the architecture are
                  covered in{' '}
                  <a href={EPOQUE_BLOG}>Godrej Epoque: a lifestyle built to last</a>, which is the
                  companion article to this page.
                </p>
              </div>
            </div>
            <div className="vr-note">
              <strong>Where this page sits.</strong> The project overview, the gallery and the
              enquiry form are on the{' '}
              <a href={PROJECT_PAGE}>Godrej Epoque project page</a>. This page is the commercial
              detail behind it, in one place, so you do not have to assemble it from listings.
            </div>
          </section>

          <section className="vr-sec vr-num" id="homes">
            <h2>Homes, and what the area figures actually mean</h2>
            <p className="lede">
              Twelve distinct plans across five variants: {VARIANTS.join(', ')}. Every plan is
              published with four separate area figures, and the one a home is priced on is the
              largest of them. Both the carpet and the saleable area are below, for all twelve.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Every published unit plan at Godrej Epoque, with its four area figures in sq ft
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Variant</th>
                    <th scope="col" className="n">
                      RERA carpet
                    </th>
                    <th scope="col" className="n">
                      Balcony
                    </th>
                    <th scope="col" className="n">
                      Utility
                    </th>
                    <th scope="col" className="n">
                      Saleable
                    </th>
                    <th scope="col" className="n">
                      Carpet as % of saleable
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {UNIT_PLANS.map((u) => (
                    <tr key={`${u.type}-${u.saleable}`}>
                      <th scope="row">{u.type}</th>
                      <td className="n">{u.carpet.toLocaleString('en-IN')}</td>
                      <td className="n">{u.balcony.toLocaleString('en-IN')}</td>
                      <td className="n">{u.utility.toLocaleString('en-IN')}</td>
                      <td className="n">{u.saleable.toLocaleString('en-IN')}</td>
                      <td className="n">{carpetPct(u).toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>
                Carpet is {CARPET_PCT_LOW} to {CARPET_PCT_HIGH} per cent of saleable.
              </strong>{' '}
              {SIZE_NOTE}
            </div>
            <h3 style={{ fontSize: '1.2rem', margin: '2.4rem 0 .5rem' }}>
              What each of the four figures means
            </h3>
            <dl className="vr-dl">
              {AREA_DEFINITIONS.map((d) => (
                <div key={d.term}>
                  <dt>
                    <strong>{d.term}</strong>
                  </dt>
                  <dd>{d.meaning}</dd>
                </div>
              ))}
            </dl>
            <div className="vr-note">
              <strong>Floors.</strong> {FLOORS_NOTE}
            </div>
            <div className="vr-note">
              <strong>The variant split.</strong> {UNIT_SPLIT_NOTE}
            </div>
          </section>

          <section className="vr-sec vr-num" id="cost">
            <h2>What it costs, and what the price already covers</h2>
            <p className="lede">
              A 3 BHK starts at <strong>{PRICING.startingPrice}</strong> and a 4 BHK at{' '}
              <strong>{PRICING.fourBhkPrice}</strong>, both {PRICING.basis}. Godrej Epoque is
              quoted as one all inclusive figure rather than a base price with charges stacked on
              top, so the list below is the whole of it.
            </p>
            <div className="vr-grid vr-g2">
              <div className="vr-card">
                <h3>Included in the price</h3>
                <ul className="vr-appr">
                  {PRICE_INCLUDES.map((i) => (
                    <li className="vr-tick" key={i}>
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="vr-card">
                <h3>Payable on top</h3>
                <ul className="vr-appr">
                  {PRICE_EXCLUDES.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>Maintenance and one time charges at Godrej Epoque</caption>
                <thead>
                  <tr>
                    <th scope="col">Charge</th>
                    <th scope="col">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Monthly maintenance</th>
                    <td>{MAINTENANCE.monthly.value}</td>
                  </tr>
                  <tr>
                    <th scope="row">Sinking fund</th>
                    <td>{MAINTENANCE.sinkingFund.value}</td>
                  </tr>
                  <tr>
                    <th scope="row">Advance maintenance</th>
                    <td>{MAINTENANCE.advance.value}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>On the price.</strong> {PRICE_NOTE}
            </div>
            <div className="vr-note">
              <strong>On the per sq ft charges.</strong> {MAINTENANCE_NOTE}
            </div>
            <h3 style={{ fontSize: '1.2rem', margin: '2.4rem 0 .5rem' }}>Payment plans</h3>
            <div className="vr-grid vr-g3">
              {PAYMENT_PLANS.map((p) => (
                <div className="vr-card" key={p.name}>
                  <h3>{p.name}</h3>
                  <p>{p.note}</p>
                </div>
              ))}
            </div>
            <div className="vr-note">
              <strong>On the milestones.</strong> {PAYMENT_NOTE}
            </div>
          </section>

          <section className="vr-sec vr-num" id="around">
            <h2>Getting around: the Financial District, Gachibowli and the airport</h2>
            <p className="lede">
              Godrej Epoque sits in Neopolis, Kokapet, 4.8 km from the Financial District and 200 m
              from the Outer Ring Road. These are the distances and drive times from the project
              gate.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>Distance and drive time from the Godrej Epoque gate</caption>
                <thead>
                  <tr>
                    <th scope="col">Destination</th>
                    <th scope="col" className="n">
                      Distance (km)
                    </th>
                    <th scope="col">Drive time</th>
                  </tr>
                </thead>
                <tbody>
                  {COMMUTES.map((c) => (
                    <tr key={c.place}>
                      <th scope="row">{c.place}</th>
                      <td className="n">{c.km}</td>
                      <td>{c.drive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{COMMUTE_NOTE}</p>
            <div className="vr-grid vr-g2">
              <div className="vr-card">
                <h3>Offices within the drive times above</h3>
                <p>{EMPLOYERS.join(', ')}.</p>
                <p>{EMPLOYER_NOTE}</p>
              </div>
              <div className="vr-card">
                <h3>The Outer Ring Road interchange</h3>
                <p>{INTERCHANGE}</p>
              </div>
            </div>
            <div className="vr-note">
              <strong>On the metro.</strong> {METRO}
            </div>
            <div className="vr-note">
              <strong>Schools and hospitals.</strong> The destinations Godrej Properties names for
              this project are in <a href="#neighbourhood">the neighbourhood section</a> below.
            </div>
          </section>

          <section className="vr-sec vr-num" id="neighbourhood">
            <h2>Schools, hospitals and a household with three generations</h2>
            <p className="lede">
              These are the destinations Godrej Properties names in its neighbourhood information
              for Godrej Epoque. No distance or drive time is published against any of them, so
              none is given here.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Schools and hospitals named for Godrej Epoque, and what to verify for each
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Family need</th>
                    <th scope="col">Named destination</th>
                    <th scope="col">Area</th>
                    <th scope="col">What to check yourself</th>
                  </tr>
                </thead>
                <tbody>
                  {NEIGHBOURHOOD.map((d) => (
                    <tr key={d.place}>
                      <th scope="row">{d.need}</th>
                      <td>{d.place}</td>
                      <td>{d.area}</td>
                      <td>{d.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>Read the table this way.</strong> {NEIGHBOURHOOD_NOTE}
            </div>
            <div className="vr-grid vr-g2">
              <div className="vr-card">
                <h3>Vastu and facing</h3>
                <p>{VASTU}</p>
              </div>
              <div className="vr-card">
                <h3>Parents or grandparents living in</h3>
                <p>{MULTIGEN}</p>
              </div>
            </div>
          </section>

          <section className="vr-sec vr-num" id="density">
            <h2>Building density, stated plainly</h2>
            <p className="lede">
              {UNITS.toLocaleString('en-IN')} homes on {ACRES} acres is about {UNITS_PER_ACRE}{' '}
              homes per acre.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>How the density figure is worked out</caption>
                <thead>
                  <tr>
                    <th scope="col">What is counted</th>
                    <th scope="col" className="n">
                      Figure
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Homes in the project</th>
                    <td className="n">{UNITS.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr>
                    <th scope="row">Registered land</th>
                    <td className="n">{ACRES} acres</td>
                  </tr>
                  <tr>
                    <th scope="row">Homes per acre</th>
                    <td className="n">{UNITS_PER_ACRE}</td>
                  </tr>
                  <tr>
                    <th scope="row">Homes per tower</th>
                    <td className="n">{UNITS_PER_TOWER}</td>
                  </tr>
                  <tr>
                    <th scope="row">Floors per tower</th>
                    <td className="n">{BUILT_FORM.floors.value}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>What that figure does and does not tell you.</strong> {DENSITY_NOTE}
            </div>
          </section>

          <section className="vr-sec vr-num" id="record">
            <h2>What Godrej Properties has delivered in Telangana</h2>
            <p className="lede">{TRACK_RECORD_ANSWER}</p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Every Godrej Properties project registered in Telangana, with its launch and its
                  registered possession date
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Launched</th>
                    <th scope="col">Registered possession</th>
                    <th scope="col">Handed over</th>
                  </tr>
                </thead>
                <tbody>
                  {TELANGANA.map((p) => (
                    <tr key={p.name}>
                      <th scope="row">{p.name}</th>
                      <td>{p.launch}</td>
                      <td>{p.reraPossession}</td>
                      <td>Not yet</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>Read this carefully.</strong> {TRACK_RECORD_CAVEAT}
            </div>
          </section>

          <section className="vr-sec vr-num" id="approvals">
            <h2>Approvals and registration</h2>
            <div className="vr-grid vr-g2">
              <div className="vr-card">
                <h3>Telangana RERA</h3>
                <p>
                  Registration <strong>{PROJECT.reraNumber.value}</strong>. It can be checked
                  against the authority&rsquo;s own record on the{' '}
                  <a href="https://rera.telangana.gov.in/">
                    Telangana Real Estate Regulatory Authority
                  </a>{' '}
                  portal. The authority&rsquo;s project search asks for a captcha, so open it and
                  search the registration number by hand.
                </p>
              </div>
              <div className="vr-card">
                <h3>HMDA</h3>
                <p>
                  Permit <strong>{PROJECT.hmdaPermit.value}</strong>, for the project at{' '}
                  {PROJECT.survey.value}.
                </p>
              </div>
            </div>
            <h3 style={{ fontSize: '1.2rem', margin: '2.4rem 0 .5rem' }}>Buyer policies</h3>
            <dl className="vr-dl">
              {POLICIES.map((p) => (
                <div key={p.q}>
                  <dt>
                    <strong>{p.q}</strong>
                  </dt>
                  <dd>{p.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="vr-sec vr-num" id="faqs">
            <h2>Questions buyers ask</h2>
            {allFaqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="ans">{f.a}</p>
              </details>
            ))}
          </section>

          <section className="vr-sec vr-num" id="sources">
            <h2>Sources</h2>
            <ol className="vr-src">
              {SOURCES.map((s) => (
                <li key={s.name}>
                  {s.url ? <a href={s.url}>{s.name}</a> : <strong>{s.name}</strong>}. {s.note}
                </li>
              ))}
            </ol>
            <div className="vr-note">
              <strong>What this page does not carry.</strong> {SALES.note}
            </div>
            <div className="vr-note">
              <strong>About this page.</strong> {DISCLAIMER}
            </div>
            <p>
              Read next:{' '}
              <a href={EPOQUE_BLOG}>Godrej Epoque: a lifestyle built to last</a>, the companion
              article on the architecture and the amenity plan, and the{' '}
              <a href={PROJECT_PAGE}>Godrej Epoque project page</a> for the gallery and the enquiry
              form. Other{' '}
              <a href={HYDERABAD_LISTING}>Godrej Properties projects in Hyderabad</a> are listed
              together.
            </p>
            <p className="updated">Checked and updated {UPDATED}.</p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
