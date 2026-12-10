import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import { VERANO_CSS } from '@/data/verano-ui';
import {
  ARBOUR,
  AUREVA,
  CATEGORY_USE,
  COMPARABLE,
  CORRIDOR_PAGE,
  DELIVERY_RECORD,
  FACT_BOOK,
  HRERA_REGISTER,
  HUB,
  MEASURED,
  PER_HOME_RANGE,
  POSSESSION,
  PROJECT_PAGE,
  PUBLISHED_ISO,
  PUBLISHER,
  SALES,
  SHARE_RANGE,
  SHARED_CATEGORIES,
  SINGLE_USE_CATEGORIES,
  SITE,
  STUDY,
  STUDY_CITATIONS,
  STUDY_DESC,
  STUDY_FAQS,
  STUDY_H1,
  STUDY_METHOD,
  STUDY_TITLE,
  UPDATED,
  UPDATED_ISO,
  VERANO,
  VERANO_RANK,
  fmt,
} from '@/data/verano-blogs-content';

const NAV = [
  ['finding', 'The finding'],
  ['vocabulary', 'No shared vocabulary'],
  ['measure', 'The one shared measure'],
  ['percentages', 'Why percentages fail'],
  ['verano', 'Where Verano places'],
  ['yourself', 'Check it yourself'],
  ['method', 'Method and limits'],
  ['faqs', 'FAQs'],
];

/** The land-use subtractions that can be run on Godrej Verano's own filing,
 *  worked from the filed table rather than typed in, so they cannot drift. */
const SUBTRACTIONS: { label: string; rows: string[] }[] = [
  { label: 'Site less the apartment blocks', rows: ['Land for construction of apartments'] },
  { label: 'Also less the club house', rows: ['Land for construction of apartments', 'Club house'] },
  {
    label: 'Also less the electricity sub-station',
    rows: ['Land for construction of apartments', 'Club house', 'Electricity sub-station'],
  },
  {
    label: 'Also less vehicle parking',
    rows: ['Land for construction of apartments', 'Club house', 'Electricity sub-station', 'Vehicle parkings'],
  },
];

const SQFT_PER_SQM = 10.76391;

function subtract(rows: string[]) {
  const sqm = VERANO.siteArea - rows.reduce((a, r) => a + (VERANO.land[r] ?? 0), 0);
  return {
    sqm,
    share: (100 * sqm) / VERANO.siteArea,
    perHome: (sqm * SQFT_PER_SQM) / VERANO.units,
  };
}

function ld(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export default function VeranoDensityStudy() {
  const softscape = {
    share: (100 * VERANO.land['Softscape']) / VERANO.siteArea,
    perHome: (VERANO.land['Softscape'] * SQFT_PER_SQM) / VERANO.units,
  };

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
        '@type': 'Article',
        '@id': `${STUDY}#article`,
        url: STUDY,
        headline: STUDY_H1,
        alternativeHeadline: STUDY_TITLE,
        description: STUDY_DESC,
        inLanguage: 'en-IN',
        datePublished: PUBLISHED_ISO,
        dateModified: UPDATED_ISO,
        author: { '@id': `${SITE}/#organization` },
        publisher: { '@id': `${SITE}/#organization` },
        isPartOf: { '@id': `${HUB}#webpage` },
        mainEntityOfPage: { '@id': `${STUDY}#webpage` },
        /* The subject is the five projects, carried by the ItemList below,
           not any single development. */
        mentions: { '@id': `${STUDY}#projects` },
        citation: STUDY_CITATIONS.map((c) => ({
          '@type': 'CreativeWork',
          name: c.label,
          url: c.url,
        })),
      },
      {
        '@type': 'WebPage',
        '@id': `${STUDY}#webpage`,
        url: STUDY,
        name: STUDY_TITLE,
        description: STUDY_DESC,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: { '@id': `${SITE}/#organization` },
        breadcrumb: { '@id': `${STUDY}#breadcrumb` },
        hasPart: { '@id': `${STUDY}#faqs` },
        dateModified: UPDATED_ISO,
      },
      {
        '@type': 'ItemList',
        '@id': `${STUDY}#projects`,
        name: 'Golf Course Extension Road projects compared in this study',
        numberOfItems: MEASURED.length,
        itemListOrder: 'https://schema.org/ItemListUnordered',
        itemListElement: MEASURED.map((m, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'ApartmentComplex',
            name: m.name,
            url: m.filingUrl,
            numberOfAccommodationUnits: m.homes ?? m.units,
            address: {
              '@type': 'PostalAddress',
              streetAddress: m.sector,
              addressLocality: 'Gurugram',
              addressRegion: 'Haryana',
              addressCountry: 'IN',
            },
            identifier: {
              '@type': 'PropertyValue',
              name: 'HRERA registration',
              value: m.registration,
            },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${STUDY}#faqs`,
        mainEntity: STUDY_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${STUDY}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Godrej Properties', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Project Highlights', item: HUB },
          { '@type': 'ListItem', position: 3, name: 'Density and open space on Golf Course Extension Road', item: STUDY },
        ],
      },
    ],
  };

  return (
    <Layout>
      <SEO title={STUDY_TITLE} description={STUDY_DESC} canonical={STUDY} ogImage="" schema={[ld(graph)]} />
      <Head>
        {/* Preview only. scripts/package-verano-blogs.mjs strips this from the
            copy that goes to the CMS, and the release gate asserts both. */}
        <meta name="robots" content="noindex, nofollow" key="robots" />
        <style dangerouslySetInnerHTML={{ __html: VERANO_CSS }} />
      </Head>

      <div className="vr">
        <header className="vr-hero">
          <p className="eyebrow">Golf Course Extension Road, Gurugram</p>
          <h1>{STUDY_H1}</h1>
          <p className="sub">
            Five projects, read from the Form REP-I each one filed with the Haryana Real Estate
            Regulatory Authority. The short version: of the land-use categories those five filings
            use between them, exactly one is filled in by all five, so the open space percentages
            advertised on this corridor cannot be set against each other.
          </p>
          <p className="updated">Updated {UPDATED}</p>
          <div className="vr-heads">
            <div>
              <b>
                {SHARED_CATEGORIES.length} of {CATEGORY_USE.length}
              </b>
              <span>Land-use categories used by all five filings</span>
              <em>The rest are not shared</em>
            </div>
            <div>
              <b>{SINGLE_USE_CATEGORIES.length}</b>
              <span>Categories used by exactly one filing</span>
              <em>Softscape, schools, EWS, underground</em>
            </div>
            <div>
              <b>
                {fmt.one(SHARE_RANGE.low)}% to {fmt.one(SHARE_RANGE.high)}%
              </b>
              <span>Site not under apartment blocks</span>
              <em>Across {COMPARABLE.length} comparable projects</em>
            </div>
            <div>
              <b>
                {fmt.n(PER_HOME_RANGE.low)} to {fmt.n(PER_HOME_RANGE.high)}
              </b>
              <span>Sq ft of that land per unit</span>
              <em>A 62% spread on the same measure</em>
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
          <nav aria-label="Breadcrumb" style={{ padding: '1.6rem 0 0', fontSize: '.84rem' }}>
            <a href={`${SITE}/`}>Godrej Properties</a> <span aria-hidden="true">/</span>{' '}
            <a href={HUB}>Project Highlights</a> <span aria-hidden="true">/</span>{' '}
            <span>Density and open space on Golf Course Extension Road</span>
          </nav>

          <section className="vr-sec vr-num" id="finding">
            <h2>What this study found</h2>
            <p className="lede">
              Open space is the most quoted reason to prefer one Golf Course Extension Road project
              over another, and it is the least comparable number on the corridor. We read the Form
              REP-I filed with the Haryana Real Estate Regulatory Authority for five projects in
              Sectors 63, 63A and 65, including our own. Three things came out of it.
            </p>
            <div className="vr-grid vr-g3">
              <div className="vr-card vr-stat">
                <h3>
                  {SHARED_CATEGORIES.length} of {CATEGORY_USE.length}
                </h3>
                <p>
                  The regulator&rsquo;s form has a land-use table, and a promoter may name its own
                  rows. Across these five filings {CATEGORY_USE.length} different categories appear.
                  Exactly one, the land under apartment blocks, is filled in by all five. Two
                  filings state their areas in acres and three in square metres.
                </p>
              </div>
              <div className="vr-card vr-stat">
                <h3>
                  {fmt.one(SHARE_RANGE.low)}% to {fmt.one(SHARE_RANGE.high)}%
                </h3>
                <p>
                  On the one basis the filings share, the share of the site not under apartment
                  blocks varies by {fmt.one(SHARE_RANGE.high - SHARE_RANGE.low)} percentage points
                  across the four comparable projects. A percentage in that band cannot tell one
                  project from another, which is most of why the advertised figures disagree.
                </p>
              </div>
              <div className="vr-card vr-stat">
                <h3>
                  {fmt.n(PER_HOME_RANGE.low)} to {fmt.n(PER_HOME_RANGE.high)}
                </h3>
                <p>
                  Square feet of that land per registered unit. Here the projects do separate, by 62 per cent
                  from lowest to highest. What moves is mostly the size of the homes rather than the
                  size of the grounds, which is the opposite of what the percentage suggests.
                </p>
              </div>
            </div>
            <div className="vr-note">
              <strong>Where we come out of it.</strong> Godrej Verano places{' '}
              {VERANO_RANK === 3 ? 'third of the four' : `${VERANO_RANK} of the four`} comparable
              projects on space per unit, at {fmt.n(VERANO.sqftPerHome)} sq ft. Both DLF projects in
              the study are ahead of it. We have published the table that says so because a
              comparison that only ever favours its publisher is worth nothing to the person reading
              it.
            </div>
          </section>

          <section className="vr-sec vr-num" id="vocabulary">
            <h2>The filings do not share a vocabulary</h2>
            <p className="lede">
              Part C item 2 of Form REP-I asks a promoter to account for the whole site across
              land-use categories. The form supplies a standard list and a row called any other, and
              promoters add rows of their own. The result is that two filings for neighbouring
              projects can be impossible to line up.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  How each filing accounts for its site. Unit of measure, number of categories used,
                  and the share of the site placed in the row called any other, which the filing
                  does not have to explain.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Filed as</th>
                    <th scope="col">Unit of measure</th>
                    <th scope="col" className="n">
                      Categories used
                    </th>
                    <th scope="col" className="n">
                      Share in any other
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MEASURED.map((m) => (
                    <tr key={m.name}>
                      <th scope="row">
                        <a href={m.filingUrl}>{m.name}</a>
                      </th>
                      <td>{m.filedAs ?? 'Same as marketed'}</td>
                      <td>{m.landUnit === 'sqm' ? 'Square metres' : 'Acres'}</td>
                      <td className="n">{m.categoriesUsed}</td>
                      <td className="n">
                        {m.anyOtherShare > 0 ? fmt.pc(m.anyOtherShare) : 'None'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Two of the five place more than 40 per cent of their site in a category called any
              other. Where close to half of a site sits in an unnamed row, no open space figure
              drawn from that filing can be checked by the person reading it. Godrej Verano books
              nothing in that row and itemises its site across {VERANO.categoriesUsed} named
              categories, including softscape, hardscape and rain. That is a difference in
              disclosure, not a difference in landscaping, and it is worth exactly as much as that.
            </p>
            <p>
              These {SINGLE_USE_CATEGORIES.length} categories appear in one filing each:{' '}
              {`${SINGLE_USE_CATEGORIES.map((c) => c.category).join(', ')}.`}
            </p>
            <div className="vr-note">
              <strong>The names do not match either.</strong> DLF The Arbour is registered as The
              Sixty Three. A buyer searching the authority&rsquo;s register for the marketing name
              finds nothing at all, which is not the same as the project being unregistered.
              DLF&rsquo;s own compliance page for The Arbour gives the registration as
              RC/REP/HARERA/GGM/671/403/2023/15 dated 23 January 2023, and that is the certificate
              the authority lists against The Sixty Three. That is how the two are matched here.
            </div>
          </section>

          <section className="vr-sec vr-num" id="measure">
            <h2>The one measure the five filings share</h2>
            <p className="lede">
              One row is filled in by every filing: the land used for construction of apartments. So
              the site area less that row is the only like-for-like figure available. It is not a
              measure of garden. For Godrej Verano it includes 8,207 sq m of roads and 4,597 sq m to
              be transferred to the government for community services. It is simply the part of the
              site that is not under an apartment block.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Read from each project&rsquo;s Form REP-I on 8 December 2026. Registered area is
                  Part B item 1 and licensed area Part B item 4; the two differ, and the difference
                  changes what a per-home figure describes. Every project name links to its filing.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Sector</th>
                    <th scope="col" className="n">
                      Registered acres
                    </th>
                    <th scope="col" className="n">
                      Of licensed colony
                    </th>
                    <th scope="col" className="n">
                      Units filed
                    </th>
                    <th scope="col" className="n">
                      Units per acre
                    </th>
                    <th scope="col" className="n">
                      FAR used of permitted
                    </th>
                    <th scope="col" className="n">
                      Site not under blocks
                    </th>
                    <th scope="col" className="n">
                      Sq ft per unit
                    </th>
                    <th scope="col" className="n">
                      Completion declared
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MEASURED.map((m) => (
                    <tr key={m.name}>
                      <th scope="row">
                        <a href={m.filingUrl}>{m.name}</a>
                        {!m.comparable ? (
                          <>
                            {' '}
                            <span className="vr-pill vr-soon">Not comparable</span>
                          </>
                        ) : null}
                      </th>
                      <td>{m.sector}</td>
                      <td className="n">{fmt.two(m.acres)}</td>
                      <td className="n">{fmt.pc(m.registeredShareOfLicence)}</td>
                      <td className="n">{m.units}</td>
                      <td className="n">{m.comparable ? fmt.one(m.homesPerAcre) : 'n/a'}</td>
                      <td className="n">{fmt.pc(m.farUtilisation)}</td>
                      <td className="n">
                        {m.comparable ? fmt.pc(m.notUnderBlocksShare) : 'n/a'}
                      </td>
                      <td className="n">{m.comparable ? fmt.n(m.sqftPerHome) : 'n/a'}</td>
                      <td className="n">{m.completionLabel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              M3M Altitude is in the table because it is a corridor project a buyer will be shown,
              and its cells are marked not comparable because its registration covers 2.79 of 60.025
              licensed acres. That is under 5 per cent of the colony, and 82 per cent of what it does
              cover is apartment blocks and roads. Its per-home figure would be the lowest in the
              study by a wide margin, and publishing it against the others would flatter everybody
              else in the table, including us.
            </p>
            {MEASURED.filter((m) => m.note).map((m) => (
              <p key={m.name} style={{ fontSize: '.92rem' }}>
                <strong>{m.name}.</strong> {m.note}
              </p>
            ))}
          </section>

          <section className="vr-sec vr-num" id="percentages">
            <h2>Why a percentage cannot tell these projects apart</h2>
            <p className="lede">
              Across the four comparable projects the share of site not under apartment blocks runs
              from {fmt.one(SHARE_RANGE.low)} per cent to {fmt.one(SHARE_RANGE.high)} per cent. That
              is a spread of {fmt.one(SHARE_RANGE.high - SHARE_RANGE.low)} percentage points across
              four projects by four different developers on sites ranging from 4.17 to 25.09 acres.
              On this corridor, a high open space percentage is not a feature of a project. It is a
              feature of how group housing is laid out.
            </p>
            <p>
              The same arithmetic run on one project gives a range almost twice as wide, depending
              only on which rows you choose to subtract. Here is Godrej Verano&rsquo;s own filing,
              measured five ways.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Godrej Verano, from the land-use table in its Form REP-I. Site area 39,065.31 sq
                  m, {VERANO.units} registered units. Each line is the same filing with a different set of rows
                  taken out.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">What is being measured</th>
                    <th scope="col" className="n">
                      Sq m
                    </th>
                    <th scope="col" className="n">
                      Share of site
                    </th>
                    <th scope="col" className="n">
                      Sq ft per unit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SUBTRACTIONS.map((s) => {
                    const v = subtract(s.rows);
                    return (
                      <tr key={s.label}>
                        <th scope="row">{s.label}</th>
                        <td className="n">{fmt.n(v.sqm)}</td>
                        <td className="n">{fmt.pc(v.share)}</td>
                        <td className="n">{fmt.n(v.perHome)}</td>
                      </tr>
                    );
                  })}
                  <tr>
                    <th scope="row">Planted ground only, the softscape row</th>
                    <td className="n">{fmt.n(VERANO.land['Softscape'])}</td>
                    <td className="n">{fmt.pc(softscape.share)}</td>
                    <td className="n">{fmt.n(softscape.perHome)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Five answers between {fmt.one(softscape.share)} per cent and{' '}
              {fmt.one(subtract(SUBTRACTIONS[0].rows).share)} per cent, all of them true, all from
              one table. A figure quoted without its definition carries no information. This is why
              a reader should ask what was subtracted before comparing two percentages, and why a
              brochure number that does not say is not worth checking against another brochure
              number that also does not say.
            </p>
            <p>
              Space per unit is the more useful figure, and it is still not a quality score. It
              rewards a project with fewer, larger homes. The two DLF projects here average roughly
              2,200 to 2,300 sq ft of carpet area per home, against about 1,450 at Godrej Verano and
              Sobha Crescent Phase 1. A buyer comparing a 1,450 sq ft home with a 2,300 sq ft home is
              not comparing like with like on price either.
            </p>
          </section>

          <section className="vr-sec vr-num" id="verano">
            <h2>Where Godrej Verano places</h2>
            <p className="lede">
              Plainly, so that nobody has to work it out from the table. Of the four comparable
              projects, Godrej Verano is {VERANO_RANK === 3 ? 'third' : `number ${VERANO_RANK}`} on
              space per unit and second highest on units per registered acre. It is behind both DLF
              projects on both measures.
            </p>
            <div className="vr-grid vr-g2">
              <div className="vr-card">
                <h3>What the filing does not support</h3>
                <p>
                  Godrej Verano is {fmt.one(VERANO.homesPerAcre)} registered units per acre, or{' '}
                  {fmt.one(VERANO.homesPerLicensedAcre)} across the{' '}
                  {fmt.two(VERANO.licensedAcres)} licensed acres it sits within, in four towers of
                  G+39 and G+40. Those are not the numbers of a sparse site and this page does not
                  present them as such. On space per unit it is {fmt.n(VERANO.sqftPerHome)} sq ft
                  against {fmt.n(ARBOUR.sqftPerHome)} at DLF The Arbour and{' '}
                  {fmt.n(AUREVA.sqftPerHome)} at DLF The Aureva.
                </p>
              </div>
              <div className="vr-card">
                <h3>What it does support</h3>
                <p>
                  Godrej Verano uses {fmt.two(VERANO.farProposed)} of a permissible floor area ratio
                  of {fmt.two(VERANO.farPermissible)}, which is {fmt.pc(VERANO.farUtilisation)} of
                  what the licence allows. The two DLF projects are at{' '}
                  {fmt.pc(ARBOUR.farUtilisation)} and {fmt.pc(AUREVA.farUtilisation)},
                  so they have taken up very nearly all of their entitlement and have no headroom
                  left. Of the filings here that cover their whole licence, ours is the only one that
                  has left a measurable part of its permitted floor area unbuilt.
                </p>
              </div>
            </div>
            <p>
              Both of those are facts from the same filing and neither is a recommendation. A buyer
              who wants the most ground per household on this corridor should look at the DLF
              projects and should expect to pay for a considerably larger home to get it. A buyer
              comparing homes of a similar size will find the corridor much more tightly clustered
              than the advertising suggests.
            </p>
            <div className="vr-ask-bar">
              <p>
                Prices, carpet areas, the payment plan, the approval position and the club areas for
                Godrej Verano are set out in the{' '}
                <a href={FACT_BOOK}>Godrej Verano fact book</a>. The declared completion date and
                what a RERA completion date commits a promoter to are covered in{' '}
                <a href={POSSESSION}>when is possession at Godrej Verano</a>. For anything not
                published, the sales team is on{' '}
                <a href={`tel:${SALES.phoneHref}`}>{SALES.phone}</a> or{' '}
                <a href={`mailto:${SALES.email}`}>{SALES.email}</a>.
              </p>
            </div>
          </section>

          <section className="vr-sec vr-num" id="yourself">
            <h2>How to run this comparison yourself</h2>
            <p className="lede">
              Nothing here needed anything beyond the regulator&rsquo;s public register, and the
              whole study took one afternoon. Any buyer can repeat it for the projects on their own
              shortlist, and should.
            </p>
            <ol>
              <li>
                Open the{' '}
                <a href={HRERA_REGISTER}>
                  Haryana Real Estate Regulatory Authority, Gurugram, register of registered projects
                </a>
                . It lists every registered project with its registration number, promoter, location
                and a link to the filing.
              </li>
              <li>
                Search the registered name, not the marketing name. They differ often enough that a
                blank result means very little.
              </li>
              <li>
                Open Form REP-I and read Part B items 1 to 4: registered area, permissible floor
                area ratio, proposed floor area ratio and licensed area. If the registered area is a
                small fraction of the licence, the filing describes less than what is being sold.
              </li>
              <li>
                Read Part C item 2, the land-use table. Note the unit of measure, note how much sits
                in any other, and take the land for construction of apartments out of the site area.
                That subtraction is the only one you can run on every filing.
              </li>
              <li>
                Divide by the number of units in the Part C schedule. Compare that figure, not a
                percentage, and compare it alongside carpet area so that home size is in view.
              </li>
            </ol>
            <p>
              If a developer quotes a percentage that cannot be reproduced from its own filing, that
              is worth asking about. The same applies to this page: every number on it is linked to
              the filing it came from.
            </p>
          </section>

          <section className="vr-sec vr-num" id="method">
            <h2>Method and limits</h2>
            {STUDY_METHOD.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="vr-note">
              <strong>What this study is not.</strong> It is not a ranking and it is not a view on
              which project a household should buy. It compares one filed measure and reports where
              each project sits on it. Filings change: a promoter may revise a schedule or register a
              further phase, and the figures here are as read on 8 December 2026. Godrej Properties
              Limited publishes this page and is one of the five projects in it.
            </div>
          </section>

          <section className="vr-sec vr-num" id="faqs">
            <h2>Questions buyers ask about density on this corridor</h2>
            <div className="vr-faq">
              {STUDY_FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p className="ans">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="vr-sec" id="sources">
            <h2>Sources</h2>
            <ol className="vr-cites">
              {STUDY_CITATIONS.map((c) => (
                <li key={c.url + c.label}>
                  <a href={c.url}>{c.label}</a>. {c.note}
                </li>
              ))}
            </ol>
          </section>

          <footer className="vr-foot">
            <p>
              Published by {PUBLISHER.legalName} on {UPDATED}. Read more:{' '}
              <a href={PROJECT_PAGE}>Godrej Verano</a>, the{' '}
              <a href={FACT_BOOK}>Godrej Verano fact book</a>, the{' '}
              <a href={DELIVERY_RECORD}>Godrej Verano delivery record</a>,{' '}
              <a href={POSSESSION}>when is possession at Godrej Verano</a>, and{' '}
              <a href={CORRIDOR_PAGE}>flats on Golf Course Extension Road, Gurugram</a>.
            </p>
            <p>
              All figures are read from filings made with the Haryana Real Estate Regulatory
              Authority, Gurugram, on the date stated, and each is linked above. Figures described as
              derived are arithmetic on those filings and are marked where they appear. Nothing on
              this page is an offer, and project details are subject to the approvals and conditions
              recorded in each filing.
            </p>
          </footer>
        </div>
      </div>
    </Layout>
  );
}
