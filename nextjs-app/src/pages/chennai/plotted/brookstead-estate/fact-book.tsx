import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import { VERANO_CSS, CRUMB_CSS } from '@/data/verano-ui';
import {
  ALL_IN_NOTE,
  ALSO_CALLED,
  APPROVALS,
  AMENITY_COUNT_NOTE,
  AMENITY_LAND_NOTE,
  AREAS,
  AREA_NOTE,
  AT_HANDOVER,
  AT_HANDOVER_NOTE,
  BANKS,
  BLOG_PAGE,
  BLOG_TITLE,
  BUILD_RULES,
  CHENNAI_LISTING,
  CLUBHOUSE,
  CLUBHOUSE_NOTE,
  CLUB_AMENITIES,
  COMPLETION_DATES,
  COST_HEADS,
  DATES_ADVICE,
  DATES_NOTE,
  DISCLAIMER,
  DOCUMENTS_NOTE,
  DTCP_NOTE,
  FACING,
  FACING_NOTE,
  FACT_BOOK,
  FAQS,
  LOANS_NOTE,
  NAME_NOTES,
  OPEN_AMENITIES,
  OPEN_SPACE_NOTE,
  PAYMENT_NOTE,
  PAYMENT_PLAN,
  PAYMENT_TLP_WARNING,
  PLOTTED_LISTING,
  PLOT_BANDS,
  PLOT_BAND_NOTE,
  PLOT_BREAKDOWN,
  PLOT_COUNT_NOTE,
  PRICE_NOTE,
  PRICE_TITLE_NOTE,
  PROJECT,
  PROJECT_PAGE,
  PUBLISHER,
  RATE_PER_SQFT,
  RERA_PORTAL,
  ROADS,
  ROADS_NOTE,
  SCOPE_NOTE,
  SECURITY_NOTE,
  SITE,
  SOURCES,
  SQM_PER_ACRE,
  TITLE_NOTE,
  TRACK_RECORD_NOTE,
  UPDATED,
  UPDATED_ISO,
} from '@/data/brookstead-factbook-content';

const TITLE =
  'Brookstead Estate by Godrej Properties fact book: price, plot sizes, payment plan and RERA';
const DESC =
  'Brookstead Estate by Godrej Properties, Thiruporur, Chengalpattu District, Chennai. Plots ' +
  'from Rs 29.99 Lakh at a starting rate of Rs 4,100 per sq ft, what that price does not ' +
  'cover, the five plot size bands, the full Time Linked payment plan, the layout as ' +
  'registered with Tamil Nadu RERA under TNRERA/35/LO/4155/2026, and every completion date ' +
  'now in circulation with its source.';

const NAV: [string, string][] = [
  ['overview', 'At a glance'],
  ['names', 'What it is called'],
  ['dates', 'The completion date'],
  ['plots', 'Plots and sizes'],
  ['price', 'Price and charges'],
  ['payment', 'Payment plan'],
  ['land', 'Land and open space'],
  ['handover', 'Ready at handover'],
  ['rules', 'Building rules'],
  ['approvals', 'Approvals and papers'],
  ['amenities', 'Amenities'],
  ['loans', 'Loans'],
  ['faqs', 'FAQs'],
  ['sources', 'Sources'],
];

const PAGE_CSS = `
.vr-dl{margin:0}
.vr-dl>div{padding:1rem 0;border-top:1px solid rgba(17,17,17,.1)}
.vr-dl>div:first-child{border-top:0}
.vr-dl dt{margin:0 0 .4rem;font-size:1rem;font-weight:600}
.vr-dl dd{margin:0;opacity:.85;line-height:1.65}
.vr-src{margin:0;padding-left:1.4rem}
.vr-src li{margin:0 0 1rem;line-height:1.65}
.vr-src li::marker{opacity:.5}
.vr-alt{display:flex;flex-wrap:wrap;gap:.5rem;margin:.2rem 0 0;padding:0;list-style:none}
.vr-alt li{border:1px solid var(--line);border-radius:999px;padding:.3rem .85rem;font-size:.86rem}
.vr-yes{font-weight:600}
.vr-no{opacity:.75}
`;

const ld = (o: unknown) => JSON.stringify(o);
/* Acres from the filed square metres, at the statutory conversion. Printed to
   two places so the arithmetic on the page can be checked against the source. */
const acres = (sqm: number) => (sqm / SQM_PER_ACRE).toFixed(2);
const pct = (sqm: number) => ((100 * sqm) / 186091).toFixed(1);
const sqm = (v: number) => v.toLocaleString('en-IN', { minimumFractionDigits: 2 });

export default function BrooksteadFactBook() {
  let running = 0;
  const payRows = PAYMENT_PLAN.map((r) => {
    running += r.share;
    return { ...r, cumulative: running };
  });
  const payTotal = running;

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
        /* A plotted development is land, not a building, so this is a
           GatedResidenceCommunity rather than the ApartmentComplex the
           Verano, Epoque and Santorra pages use. The site count goes in
           additionalProperty: there are no accommodation units to declare. */
        '@type': 'GatedResidenceCommunity',
        '@id': `${PROJECT_PAGE}/#project`,
        name: PROJECT.name,
        alternateName: ALSO_CALLED,
        url: PROJECT_PAGE,
        address: {
          '@type': 'PostalAddress',
          streetAddress: PROJECT.village.value,
          addressLocality: PROJECT.addressLocality,
          addressRegion: PROJECT.addressRegion,
          postalCode: PROJECT.postalCode,
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: PROJECT.latitude,
          longitude: PROJECT.longitude,
        },
        additionalProperty: [
          {
            '@type': 'PropertyValue',
            name: 'Tamil Nadu RERA registration',
            value: PROJECT.reraNumber.value,
          },
          { '@type': 'PropertyValue', name: 'Registered name', value: PROJECT.registeredName },
          { '@type': 'PropertyValue', name: 'Registered on', value: PROJECT.reraDated.value },
          { '@type': 'PropertyValue', name: 'Project type', value: PROJECT.projectType.value },
          { '@type': 'PropertyValue', name: 'Total sites registered', value: '988' },
          {
            '@type': 'PropertyValue',
            name: 'Total layout area',
            value: '186,091 sq m (about 45.98 acres)',
          },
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
        /* The register is the evidence for most of this page, so it is cited
           rather than merely linked. The Verano UAT build dropped its
           citations; here they are declared on the page's own node. */
        citation: SOURCES.filter((s) => s.url).map((s) => ({
          '@type': 'CreativeWork',
          name: s.label,
          url: s.url,
        })),
        significantLink: BLOG_PAGE,
      },
      {
        '@type': 'FAQPage',
        '@id': `${FACT_BOOK}#faqs`,
        mainEntity: FAQS.map((f) => ({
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
          { '@type': 'ListItem', position: 2, name: 'Plotted Projects', item: PLOTTED_LISTING },
          { '@type': 'ListItem', position: 3, name: 'Chennai', item: CHENNAI_LISTING },
          { '@type': 'ListItem', position: 4, name: PROJECT.shortName, item: PROJECT_PAGE },
          { '@type': 'ListItem', position: 5, name: 'Fact book', item: FACT_BOOK },
        ],
      },
    ],
  };

  return (
    <Layout>
      <SEO title={TITLE} description={DESC} canonical={FACT_BOOK} ogImage="" schema={[ld(graph)]} />
      <Head>
        {/* The production URL does not serve yet and the preview is crawlable,
            so the preview copy stays out of the index. The packager strips
            this for the handoff copy. */}
        <meta name="robots" content="noindex, nofollow" key="robots" />
        <style dangerouslySetInnerHTML={{ __html: VERANO_CSS + CRUMB_CSS + PAGE_CSS }} />
      </Head>

      <div className="vr">
        <nav className="vr-crumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <a href={`${SITE}/`}>Godrej Properties</a>
            </li>
            <li>
              <a href={PLOTTED_LISTING}>Plotted Projects</a>
            </li>
            <li>
              <a href={CHENNAI_LISTING}>Chennai</a>
            </li>
            <li>
              <a href={PROJECT_PAGE}>{PROJECT.shortName}</a>
            </li>
            <li>
              <span aria-current="page">Fact book</span>
            </li>
          </ol>
        </nav>

        <header className="vr-hero">
          <p className="eyebrow">{PROJECT.location}</p>
          <h1>Brookstead Estate by Godrej Properties fact book</h1>
          <p className="sub">
            What a buyer asks before paying a booking amount: what a plot costs and what that
            price does not cover, when each instalment falls due, how the layout is actually
            registered, and which completion date to believe when the public record shows more
            than one.
          </p>
          <p className="updated">Updated {UPDATED}</p>
          <div className="vr-heads">
            <div>
              <b>Rs 29.99 L</b>
              <span>Plots from</span>
              <em>Rs {RATE_PER_SQFT} per sq ft onwards, land only</em>
            </div>
            <div>
              <b>988</b>
              <span>Sites registered</span>
              <em>978 house sites and 10 shop sites</em>
            </div>
            <div>
              <b>45.98 acres</b>
              <span>Registered layout</span>
              <em>186,091 sq m on the filing</em>
            </div>
            <div>
              <b>TNRERA</b>
              <span>35/LO/4155/2026</span>
              <em>Registered 1 December 2026</em>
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
          {/* ------------------------------------------------ at a glance */}
          <section className="vr-sec vr-num" id="overview">
            <h2>The project at a glance</h2>
            <p className="lede">
              {PROJECT.name} is a plotted development at {PROJECT.village.value}, beside Wonderla
              Amusement Park on the Thiruporur to Kattur road, 3 km from OMR main road. It is
              registered with Tamil Nadu RERA as {PROJECT.registeredName} under{' '}
              {PROJECT.reraNumber.value}, dated {PROJECT.reraDated.value}, and the filing covers
              988 sites across a layout of 186,091 sq m, which is about 45.98 acres.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>Brookstead Estate as registered and as described</caption>
                <thead>
                  <tr>
                    <th scope="col">What</th>
                    <th scope="col">Figure</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Project type</th>
                    <td>{PROJECT.projectType.value}</td>
                  </tr>
                  <tr>
                    <th scope="row">Sites registered</th>
                    <td>988 in all, of which 978 are house sites</td>
                  </tr>
                  <tr>
                    <th scope="row">Registered layout area</th>
                    <td>186,091.00 sq m, about 45.98 acres</td>
                  </tr>
                  <tr>
                    <th scope="row">Address</th>
                    <td>
                      {PROJECT.village.value}, Tamil Nadu {PROJECT.postalCode}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Coordinates on the filing</th>
                    <td>
                      {PROJECT.latitude}, {PROJECT.longitude}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Position</th>
                    <td>{PROJECT.locality.value}</td>
                  </tr>
                  <tr>
                    <th scope="row">Status on the register</th>
                    <td>{PROJECT.reraStatus.value}</td>
                  </tr>
                  <tr>
                    <th scope="row">Launch</th>
                    <td>{PROJECT.launched.value}</td>
                  </tr>
                  <tr>
                    <th scope="row">Design</th>
                    <td>{PROJECT.theme.value}</td>
                  </tr>
                  <tr>
                    <th scope="row">Developer</th>
                    <td>{PROJECT.developer.value}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>What this page is for.</strong> {SCOPE_NOTE}{' '}
              <a href={BLOG_PAGE}>{BLOG_TITLE}</a>.
            </div>
            <div className="vr-note">
              <strong>Where this page sits.</strong> The overview, the gallery, the location map
              and the enquiry form are on the{' '}
              <a href={PROJECT_PAGE}>{PROJECT.shortName} project page</a>. This page is the
              commercial and legal detail behind it, in one place, so you do not have to assemble
              it from listings.
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------ names */}
          <section className="vr-sec vr-num" id="names">
            <h2>What this project is called</h2>
            <p className="lede">
              The project goes by several names and one of them belongs to somebody else. This is
              the short version, because a buyer comparing projects should not have to work out
              whether two listings are the same piece of land.
            </p>
            <p>
              Name to use: <strong>{PROJECT.name}</strong>. Registered as{' '}
              <strong>{PROJECT.registeredName}</strong>. Also searched as:
            </p>
            <ul className="vr-alt">
              {ALSO_CALLED.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <dl className="vr-dl" style={{ marginTop: '1.6rem' }}>
              {NAME_NOTES.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------ dates */}
          <section className="vr-sec vr-num" id="dates">
            <h2>The completion date, and why you will see four of them</h2>
            <p className="lede">
              Search for this project and you will be told four different things about when it
              finishes, including two different dates from Tamil Nadu RERA itself. Rather than
              pick one and hope, here is every date in circulation, what each one is measuring,
              and where to check it.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Every completion or handover date in circulation for Brookstead Estate, read on{' '}
                  {UPDATED}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">What it is</th>
                    <th scope="col">Where it comes from</th>
                    <th scope="col">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPLETION_DATES.map((d) => (
                    <tr key={d.date + d.where}>
                      <th scope="row">{d.date}</th>
                      <td>{d.what}</td>
                      <td>{d.where}</td>
                      <td>{d.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>How to read this.</strong> {DATES_NOTE}
            </div>
            <div className="vr-note">
              <strong>What to do about it.</strong> {DATES_ADVICE}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------ plots */}
          <section className="vr-sec vr-num" id="plots">
            <h2>How many plots there are, and what sizes</h2>
            <p className="lede">
              The registered layout is the authoritative count, and it splits into four kinds of
              site. Sizes are then given by the project team in five bands.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>Sites at Brookstead Estate, as registered with Tamil Nadu RERA</caption>
                <thead>
                  <tr>
                    <th scope="col">Kind of site</th>
                    <th scope="col">Number</th>
                    <th scope="col">What it is</th>
                  </tr>
                </thead>
                <tbody>
                  {PLOT_BREAKDOWN.map(([k, n, note]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{n}</td>
                      <td>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>On the plot count.</strong> {PLOT_COUNT_NOTE}
            </div>

            <h3 style={{ marginTop: '2.2rem' }}>Plot sizes</h3>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>Plot size bands at Brookstead Estate, in sq ft</caption>
                <thead>
                  <tr>
                    <th scope="col">Band</th>
                    <th scope="col">From</th>
                    <th scope="col">To</th>
                    <th scope="col">What the team says it suits</th>
                  </tr>
                </thead>
                <tbody>
                  {PLOT_BANDS.map((b) => (
                    <tr key={b.name}>
                      <th scope="row">{b.name}</th>
                      <td>{b.low.toLocaleString('en-IN')}</td>
                      <td>{b.high.toLocaleString('en-IN')}</td>
                      <td>{b.suits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>On the bands.</strong> {PLOT_BAND_NOTE}
            </div>

            <h3 style={{ marginTop: '2.2rem' }}>Which way plots face</h3>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>Plot position and orientation counts, from the project team</caption>
                <thead>
                  <tr>
                    <th scope="col">Position</th>
                    <th scope="col">Plots</th>
                  </tr>
                </thead>
                <tbody>
                  {FACING.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>How to read these counts.</strong> {FACING_NOTE}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------ price */}
          <section className="vr-sec vr-num" id="price">
            <h2>What a plot costs, and what that price does not cover</h2>
            <p className="lede">{PRICE_NOTE}</p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  What is inside the quoted rate at Brookstead Estate, and what is added on top
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Head</th>
                    <th scope="col">In the rate?</th>
                    <th scope="col">Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {COST_HEADS.map((c) => (
                    <tr key={c.head}>
                      <th scope="row">{c.head}</th>
                      <td className={c.included ? 'vr-yes' : 'vr-no'}>
                        {c.included ? 'Yes' : 'No, added on top'}
                      </td>
                      <td>{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>Is the price all-inclusive?</strong> {ALL_IN_NOTE}
            </div>
            <div className="vr-note">
              <strong>On the Rs 38.99 Lakh figure.</strong> {PRICE_TITLE_NOTE}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ---------------------------------------------------- payment */}
          <section className="vr-sec vr-num" id="payment">
            <h2>When each instalment falls due</h2>
            <p className="lede">{PAYMENT_NOTE}</p>
            <div className="vr-scroll">
              <table className="vr-tbl vr-pay">
                <caption>
                  The Time Linked Plan at Brookstead Estate, as a share of the sale consideration
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Milestone</th>
                    <th scope="col">Due</th>
                    <th scope="col">Paid by then</th>
                  </tr>
                </thead>
                <tbody>
                  {payRows.map((r) => (
                    <tr key={r.milestone}>
                      <th scope="row">{r.milestone}</th>
                      <td>{r.share}%</td>
                      <td>{r.cumulative}%</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">Total</th>
                    <td>{payTotal}%</td>
                    <td>{payTotal}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>What a time linked plan means for you.</strong> {PAYMENT_TLP_WARNING}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------- land */}
          <section className="vr-sec vr-num" id="land">
            <h2>The land, and how much of it is open space</h2>
            <p className="lede">
              Every figure in this table is read from the Form A record filed with Tamil Nadu
              RERA, in square metres. The acre and percentage columns are worked out from those,
              at 4,046.8564224 sq m to the acre and against the total layout area, so the
              arithmetic can be checked against the source.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Area at Brookstead Estate as filed with Tamil Nadu RERA, read on {UPDATED}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Area</th>
                    <th scope="col">Sq m, as filed</th>
                    <th scope="col">Acres</th>
                    <th scope="col">Share of layout</th>
                    <th scope="col">What it is</th>
                  </tr>
                </thead>
                <tbody>
                  {AREAS.map((a) => (
                    <tr key={a.what}>
                      <th scope="row">{a.what}</th>
                      <td>{sqm(a.sqm)}</td>
                      <td>{acres(a.sqm)}</td>
                      <td>{pct(a.sqm)}%</td>
                      <td>{a.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>How the parts add up.</strong> {AREA_NOTE}
            </div>
            <div className="vr-note">
              <strong>On open space.</strong> {OPEN_SPACE_NOTE}
            </div>
            <div className="vr-note">
              <strong>Parks, tracks and trees.</strong> {AMENITY_LAND_NOTE}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* --------------------------------------------------- handover */}
          <section className="vr-sec vr-num" id="handover">
            <h2>What is ready when the plot is handed over</h2>
            <p className="lede">
              A plot is only buildable if the services reach it. This is what the project team
              commits to having in place at handover, and the road widths that go with it.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>Services at handover, as committed by the project team</caption>
                <thead>
                  <tr>
                    <th scope="col">Service</th>
                    <th scope="col">At handover</th>
                  </tr>
                </thead>
                <tbody>
                  {AT_HANDOVER.map((s) => (
                    <tr key={s.service}>
                      <th scope="row">{s.service}</th>
                      <td>{s.commitment}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>What this is, and what it is not.</strong> {AT_HANDOVER_NOTE}
            </div>
            <div className="vr-scroll" style={{ marginTop: '1.6rem' }}>
              <table className="vr-tbl">
                <caption>Road widths inside the layout</caption>
                <thead>
                  <tr>
                    <th scope="col">Road</th>
                    <th scope="col">Width</th>
                  </tr>
                </thead>
                <tbody>
                  {ROADS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>On the roads.</strong> {ROADS_NOTE}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------ rules */}
          <section className="vr-sec vr-num" id="rules">
            <h2>What you may build, and when</h2>
            <p className="lede">
              The rules that apply to an owner after handover. One of them is a correction: this
              project does not carry a deadline to build, whatever some answers say.
            </p>
            <dl className="vr-dl">
              {BUILD_RULES.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </section>

          <hr className="vr-rule" />

          {/* -------------------------------------------------- approvals */}
          <section className="vr-sec vr-num" id="approvals">
            <h2>Approvals, registration and the papers behind them</h2>
            <p className="lede">
              Everything in this table is on the public register and can be checked without
              asking Godrej Properties for anything. The links are at the bottom of this page.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Brookstead Estate approvals and registration, from the Tamil Nadu RERA record,
                  read on {UPDATED}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">What</th>
                    <th scope="col">On the record</th>
                  </tr>
                </thead>
                <tbody>
                  {APPROVALS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>On DTCP approval.</strong> {DTCP_NOTE}
            </div>
            <div className="vr-note">
              <strong>On the title.</strong> {TITLE_NOTE}
            </div>
            <div className="vr-note">
              <strong>Seeing the documents yourself.</strong> {DOCUMENTS_NOTE}
            </div>
            <div className="vr-note">
              <strong>On the developer&apos;s plotted record.</strong> {TRACK_RECORD_NOTE}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* -------------------------------------------------- amenities */}
          <section className="vr-sec vr-num" id="amenities">
            <h2>The clubhouse and the amenities</h2>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>The clubhouse at Brookstead Estate</caption>
                <thead>
                  <tr>
                    <th scope="col">What</th>
                    <th scope="col">Figure</th>
                  </tr>
                </thead>
                <tbody>
                  {CLUBHOUSE.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>On the clubhouse size.</strong> {CLUBHOUSE_NOTE}
            </div>
            <div className="vr-grid vr-g2" style={{ marginTop: '1.6rem' }}>
              <div className="vr-card">
                <h3>Inside the clubhouse</h3>
                <ul>
                  {CLUB_AMENITIES.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
              <div className="vr-card">
                <h3>In the open</h3>
                <ul>
                  {OPEN_AMENITIES.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="vr-note">
              <strong>On amenity counts.</strong> {AMENITY_COUNT_NOTE}
            </div>
            <div className="vr-note">
              <strong>Security.</strong> {SECURITY_NOTE}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------ loans */}
          <section className="vr-sec vr-num" id="loans">
            <h2>Borrowing against the plot</h2>
            <p className="lede">{LOANS_NOTE}</p>
            <ul className="vr-alt">
              {BANKS.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------- faqs */}
          <section className="vr-sec vr-num" id="faqs">
            <h2>Questions buyers ask about Brookstead Estate</h2>
            <p className="lede">
              Every answer below is also in the structured data for this page, word for word.
            </p>
            {FAQS.map((f) => (
              <details className="vr-faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          <hr className="vr-rule" />

          {/* ---------------------------------------------------- sources */}
          <section className="vr-sec vr-num" id="sources">
            <h2>Where every figure on this page comes from</h2>
            <ol className="vr-src">
              {SOURCES.map((s) => (
                <li key={s.label}>
                  {s.url ? (
                    <a href={s.url}>
                      <strong>{s.label}</strong>
                    </a>
                  ) : (
                    <strong>{s.label}</strong>
                  )}
                  <br />
                  {s.note}
                </li>
              ))}
            </ol>
            <div className="vr-note" style={{ marginTop: '1.6rem' }}>
              <strong>Checking the register yourself.</strong> Open{' '}
              <a href={RERA_PORTAL}>rera.tn.gov.in</a>, go to Registration, then Projects, then
              Registered Projects (Layout) for Tamil Nadu, and search for 4155. The entry for{' '}
              {PROJECT.reraNumber.value} is the one with Godrej Properties Limited as the
              promoter.
            </div>
            <div className="vr-note">
              <strong>Read next.</strong> <a href={BLOG_PAGE}>{BLOG_TITLE}</a> carries the drive
              times, the schools, colleges and hospitals nearby, and the metro position. The{' '}
              <a href={PROJECT_PAGE}>{PROJECT.shortName} project page</a> carries the gallery,
              the location map and the enquiry form.
            </div>
            <p className="vr-foot" style={{ marginTop: '2rem' }}>
              {DISCLAIMER}
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
