import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import { VERANO_CSS, CRUMB_CSS } from '@/data/verano-ui';
import {
  ALSO_CALLED,
  AMENITIES,
  APPROVALS,
  AREA_DEFINITIONS,
  BARCA_LAUNCH,
  BARCA_PAGE,
  BENGALURU_LISTING,
  CASUAL_FAQS,
  COST_ITEMS,
  COST_TERMS,
  DISCLAIMER,
  DISTANCES,
  DISTANCE_NOTE,
  FACING,
  FACING_NOTE,
  FACT_BOOK,
  FAQS,
  FIRST_SIXTY_DAYS,
  GST_NOTE,
  HOMES,
  HOME_COUNT_NOTE,
  HOME_TYPES,
  KRERA_PORTAL,
  METRO_NOTE,
  NAME_NOTES,
  NO_FOUR_BHK,
  PARKING,
  PAYMENT_NOTE,
  PAYMENT_PLAN,
  PLAN_SET_UNITS,
  PRICE_FROM,
  PROJECT,
  PROJECT_PAGE,
  PUBLISHER,
  RERA_NOTE,
  RERA_PROTECTIONS,
  ROOMS,
  ROOM_HEADS,
  ROOM_NOTE,
  SALES,
  SAMPLE_NOTE,
  SAMPLE_UNIT,
  SCALE,
  SITE,
  SOURCES,
  THEME_POINTS,
  TOWNSHIP_PAGE,
  UPDATED,
  UPDATED_ISO,
  VS_BARCA,
} from '@/data/santorra-factbook-content';

const TITLE =
  'Santorra at Godrej MSR City fact book: price, carpet areas, payment plan and RERA';
const DESC =
  'Santorra at Godrej MSR City, Devanahalli, North Bengaluru. The Santorini-themed second ' +
  'phase of Godrej MSR City, after Barca. 3 BHK from Rs 2.09 Cr, 803 homes in 13 towers on ' +
  '12.29 acres, carpet areas by home type, the full construction-linked payment plan, what GST ' +
  'applies, and Karnataka RERA PRM/KA/RERA/1250/303/PR/041226/009147 with completion 31 ' +
  'December 2031.';

const NAV: [string, string][] = [
  ['overview', 'At a glance'],
  ['names', 'What it is called'],
  ['barca', 'Santorra and Barca'],
  ['theme', 'The Santorini theme'],
  ['homes', 'Homes and sizes'],
  ['cost', 'Price and payment'],
  ['facing', 'Entry facing'],
  ['around', 'Getting around'],
  ['amenities', 'Amenities'],
  ['rera', 'RERA and approvals'],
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
`;

const ld = (o: unknown) => JSON.stringify(o);
const n = (v: number) => v.toLocaleString('en-IN', { minimumFractionDigits: 2 });

export default function SantorraFactBook() {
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
        /* The names buyers actually search. This is what alternateName is for,
           so the page does not have to repeat them as visible keywords. */
        alternateName: ALSO_CALLED,
        url: PROJECT_PAGE,
        numberOfAccommodationUnits: HOMES,
        address: {
          '@type': 'PostalAddress',
          streetAddress: PROJECT.street.value,
          addressLocality: PROJECT.addressLocality,
          addressRegion: PROJECT.addressRegion,
          postalCode: PROJECT.postalCode,
          addressCountry: 'IN',
        },
        additionalProperty: [
          {
            '@type': 'PropertyValue',
            name: 'Karnataka RERA registration',
            value: PROJECT.reraNumber.value,
          },
          {
            '@type': 'PropertyValue',
            name: 'RERA completion date',
            value: PROJECT.completion.value,
          },
          { '@type': 'PropertyValue', name: 'Design theme', value: PROJECT.theme.value },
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
          { '@type': 'ListItem', position: 2, name: 'Bengaluru', item: BENGALURU_LISTING },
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
            so the preview copy stays out of the index. */}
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
              <a href={BENGALURU_LISTING}>Bengaluru</a>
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
          <h1>Santorra at Godrej MSR City fact book</h1>
          <p className="sub">
            What a buyer asks before a site visit: what a home costs and what that price already
            covers, how big the rooms actually are, which way the front door faces, when the
            registered completion date falls, and how this phase differs from Barca, the one
            that sold out.
          </p>
          <p className="updated">Updated {UPDATED}</p>
          <div className="vr-heads">
            <div>
              <b>{PRICE_FROM}</b>
              <span>3 BHK from</span>
              <em>Excluding GST and registration</em>
            </div>
            <div>
              <b>{HOMES}</b>
              <span>Homes in 13 towers</span>
              <em>Across 12.29 acres</em>
            </div>
            <div>
              <b>9 km</b>
              <span>To the airport</span>
              <em>NH 44 is 2 km away</em>
            </div>
            <div>
              <b>Dec 2031</b>
              <span>RERA completion</span>
              <em>31 December 2031</em>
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
              {PROJECT.name} is the second phase of Godrej MSR City, {PUBLISHER.shortName}&apos;s
              township at {PROJECT.location}. It is Santorini-themed, holds {HOMES} homes in 13
              towers across three buildings on 12.29 acres, and is registered with Karnataka RERA
              as {PROJECT.registeredName} under {PROJECT.reraNumber.value}, with a completion date
              of {PROJECT.completion.value}.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>Scale and built form at {PROJECT.name}</caption>
                <thead>
                  <tr>
                    <th scope="col">What</th>
                    <th scope="col">Figure</th>
                  </tr>
                </thead>
                <tbody>
                  {SCALE.map(([k, v], i) => (
                    <tr key={`${k}-${i}`}>
                      <th scope="row">{k}</th>
                      <td>{v.value}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">Address</th>
                    <td>
                      {PROJECT.street.value}, {PROJECT.postalCode}. {PROJECT.locality.value}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Status</th>
                    <td>{PROJECT.status.value}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>On the home count.</strong> {HOME_COUNT_NOTE}
            </div>
            <div className="vr-note">
              <strong>Where this page sits.</strong> The overview, the gallery and the enquiry
              form are on the <a href={PROJECT_PAGE}>{PROJECT.name} project page</a>. The township
              as a whole is at <a href={TOWNSHIP_PAGE}>Godrej MSR City</a>, and the first phase is
              at <a href={BARCA_PAGE}>Barca at Godrej MSR City</a>. This page is the commercial
              detail behind them, in one place, so you do not have to assemble it from listings.
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------ names */}
          <section className="vr-sec vr-num" id="names">
            <h2>What this project is called</h2>
            <p className="lede">
              The phase goes by several names, and two of them are easy to mix up with something
              else. This is the short version, because a buyer comparing projects should not have
              to work out whether two listings are the same building.
            </p>
            <p>
              Registered name: <strong>{PROJECT.registeredName}</strong>. Also searched as:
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

          {/* ------------------------------------------------------ barca */}
          <section className="vr-sec vr-num" id="barca">
            <h2>Santorra and Barca: which is which</h2>
            <p className="lede">
              Barca and Santorra are separate phases of the same township, with separate RERA
              registrations, separate towers and separate completion dates. Barca is sold out.
              Santorra is the phase that is open.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>The two phases of Godrej MSR City compared</caption>
                <thead>
                  <tr>
                    <th scope="col">&nbsp;</th>
                    <th scope="col">Santorra at Godrej MSR City</th>
                    <th scope="col">Barca at Godrej MSR City</th>
                  </tr>
                </thead>
                <tbody>
                  {VS_BARCA.map(([k, s, b]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{s}</td>
                      <td>{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>How Barca sold.</strong> {BARCA_LAUNCH}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------ theme */}
          <section className="vr-sec vr-num" id="theme">
            <h2>The Santorini theme, and what it does and does not mean</h2>
            <p className="lede">
              Santorra is the only Santorini-themed phase at Godrej MSR City. A theme is worth
              understanding for what it is: a decision about how the place looks, not a claim
              about how the homes are built.
            </p>
            <div className="vr-grid vr-g3">
              {THEME_POINTS.map(([h, b]) => (
                <div className="vr-card" key={h}>
                  <h3>{h}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------ homes */}
          <section className="vr-sec vr-num" id="homes">
            <h2>Homes, sizes and what the area figures mean</h2>
            <p className="lede">
              Four home types, all read from the Santorra unit floor plans. The 3 BHK comes in two
              layouts that differ by a bathroom and by about 100 to 270 sq ft of carpet area, so
              the names matter when you compare prices.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Home types at {PROJECT.name}, with areas in sq ft from the unit floor plans
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Type</th>
                    <th scope="col">Bed and bath</th>
                    <th scope="col" className="n">
                      RERA carpet
                    </th>
                    <th scope="col" className="n">
                      Saleable
                    </th>
                    <th scope="col" className="n">
                      Balconies
                    </th>
                    <th scope="col">Where</th>
                    <th scope="col">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {HOME_TYPES.map((h) => (
                    <tr key={h.type}>
                      <th scope="row">{h.type}</th>
                      <td>{h.beds}</td>
                      <td className="n">
                        {n(h.carpetLow)} to {n(h.carpetHigh)}
                      </td>
                      <td className="n">
                        {n(h.saleLow)} to {n(h.saleHigh)}
                      </td>
                      <td className="n">{h.balconies}</td>
                      <td>{h.where}</td>
                      <td>{h.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>No 4 BHK.</strong> {NO_FOUR_BHK}
            </div>

            <h3 style={{ marginTop: '2.2rem' }}>Typical room sizes</h3>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Room dimensions as printed on the floor plans, structure to structure
                </caption>
                <thead>
                  <tr>
                    {ROOM_HEADS.map((h, i) => (
                      <th scope="col" key={h} className={i === 0 ? undefined : 'n'}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROOMS.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row">{r[0]}</th>
                      <td className="n">{r[1]}</td>
                      <td className="n">{r[2]}</td>
                      <td className="n">{r[3]}</td>
                      <td className="n">{r[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>The larger homes.</strong> {ROOM_NOTE}
            </div>

            <h3 style={{ marginTop: '2.2rem' }}>Carpet area and saleable area</h3>
            <dl className="vr-dl">
              {AREA_DEFINITIONS.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------- cost */}
          <section className="vr-sec vr-num" id="cost">
            <h2>Price, the payment plan and what is extra</h2>
            <p className="lede">
              A 3 BHK starts from {PRICE_FROM}. The number that matters more than the headline is
              what the price already covers and what arrives on top of it, so both are set out
              below.
            </p>

            <h3>The construction-linked payment plan</h3>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Payment schedule at {PROJECT.name}, from Annexure F of the Application Form
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Milestone, in your own tower</th>
                    <th scope="col" className="n">
                      Share
                    </th>
                    <th scope="col" className="n">
                      Cumulative
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PAYMENT_PLAN.map(([m, p, c]) => (
                    <tr key={m}>
                      <th scope="row">{m}</th>
                      <td className="n">{p}</td>
                      <td className="n">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>How this plan works.</strong> {PAYMENT_NOTE}
            </div>
            <div className="vr-note">
              <strong>The first 60 days.</strong> {FIRST_SIXTY_DAYS}
            </div>

            <h3 style={{ marginTop: '2.2rem' }}>What the price includes, and what is extra</h3>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>How each item is treated on the Santorra cost sheet</caption>
                <thead>
                  <tr>
                    <th scope="col">Item</th>
                    <th scope="col">Treatment</th>
                    <th scope="col" className="n">
                      GST
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COST_ITEMS.map(([i, t, g]) => (
                    <tr key={i}>
                      <th scope="row">{i}</th>
                      <td>{t}</td>
                      <td className="n">{g}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>On GST.</strong> {GST_NOTE}
            </div>

            <h3 style={{ marginTop: '2.2rem' }}>A worked example</h3>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Unit B11-A-0402, a 3 BHK Luxe, from the draft cost sheet of 14 December 2026
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Line</th>
                    <th scope="col">Figure</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_UNIT.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>Reading this example.</strong> {SAMPLE_NOTE}
            </div>

            <h3 style={{ marginTop: '2.2rem' }}>Car parking</h3>
            <p>{PARKING}</p>

            <h3 style={{ marginTop: '2.2rem' }}>Other terms on the cost sheet</h3>
            <ul className="vr-cites">
              {COST_TERMS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <hr className="vr-rule" />

          {/* ----------------------------------------------------- facing */}
          <section className="vr-sec vr-num" id="facing">
            <h2>Which way the front door faces</h2>
            <p className="lede">
              Entry facing is printed on every Santorra floor plan, so it is a fact rather than an
              estimate. Across the {PLAN_SET_UNITS} unit positions in the plan set, the large
              majority open to the north of east or west.
            </p>
            <div className="vr-grid vr-g2">
              {FACING.map(([dir, count]) => (
                <div className="vr-card vr-stat" key={dir}>
                  <h3>{count}</h3>
                  <p>
                    homes with a {dir.toLowerCase()}-facing entrance, which is{' '}
                    {Math.round((count / PLAN_SET_UNITS) * 100)}% of the plan set.
                  </p>
                </div>
              ))}
            </div>
            <div className="vr-note">
              <strong>Reading the plans.</strong> {FACING_NOTE}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* ----------------------------------------------------- around */}
          <section className="vr-sec vr-num" id="around">
            <h2>Getting around</h2>
            <p className="lede">{DISTANCE_NOTE}</p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Approximate road distances from {PROJECT.name}, by category
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col">Place and distance</th>
                  </tr>
                </thead>
                <tbody>
                  {DISTANCES.map(([c, p]) => (
                    <tr key={c}>
                      <th scope="row">{c}</th>
                      <td>{p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="vr-note">
              <strong>On the metro.</strong> {METRO_NOTE}
            </div>
          </section>

          <hr className="vr-rule" />

          {/* -------------------------------------------------- amenities */}
          <section className="vr-sec vr-num" id="amenities">
            <h2>Amenities</h2>
            <p className="lede">
              Santorra has two clubhouses: its own, about 48,000 sq ft, and the clubhouse of
              about 1.47 lakh sq ft at Godrej MSR City, which is shared across the township.
              What follows is the amenity list as Godrej has published it for this phase.
            </p>
            <dl className="vr-dl">
              {AMENITIES.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------- rera */}
          <section className="vr-sec vr-num" id="rera">
            <h2>RERA, approvals and what they protect</h2>
            <p className="lede">
              Santorra holds its own Karnataka RERA registration, separate from Barca&apos;s. The
              registration is the thing to check first, and you can check it yourself in under a
              minute.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>Registration and promoter details for {PROJECT.name}</caption>
                <thead>
                  <tr>
                    <th scope="col">What</th>
                    <th scope="col">Detail</th>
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
              <strong>Check it yourself.</strong> {RERA_NOTE} The portal is at{' '}
              <a href={KRERA_PORTAL} rel="nofollow">
                rera.karnataka.gov.in
              </a>
              .
            </div>
            <h3 style={{ marginTop: '2.2rem' }}>What registration gives a buyer</h3>
            <dl className="vr-dl">
              {RERA_PROTECTIONS.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </section>

          <hr className="vr-rule" />

          {/* ------------------------------------------------------- FAQs */}
          <section className="vr-sec vr-num" id="faqs">
            <h2>Questions buyers ask</h2>
            <p className="lede">
              {FAQS.length} questions in English and {CASUAL_FAQS.length} in the Hinglish a
              Bengaluru buyer actually types. Every answer here is also on the page above.
            </p>
            {FAQS.map((f) => (
              <details className="vr-faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
            <h3 style={{ marginTop: '2.2rem' }}>Hinglish mein</h3>
            {CASUAL_FAQS.map((f) => (
              <details className="vr-faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          <hr className="vr-rule" />

          {/* ---------------------------------------------------- sources */}
          <section className="vr-sec vr-num" id="sources">
            <h2>Sources</h2>
            <p className="lede">
              Every figure on this page comes from one of the following. Where a question has no
              published answer, this page says so rather than estimating.
            </p>
            <ol className="vr-src">
              {SOURCES.map((s) => (
                <li key={s.label}>
                  {s.href ? (
                    <a href={s.href} rel={s.href.startsWith(SITE) ? undefined : 'nofollow'}>
                      {s.label}
                    </a>
                  ) : (
                    <strong>{s.label}</strong>
                  )}
                  . {s.note}
                </li>
              ))}
            </ol>
            <div className="vr-note">
              <strong>Anything not answered here.</strong> {SALES.note}{' '}
              <a href={PROJECT_PAGE}>Go to the {PROJECT.name} project page</a>.
            </div>
            <p className="vr-foot">{DISCLAIMER}</p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
