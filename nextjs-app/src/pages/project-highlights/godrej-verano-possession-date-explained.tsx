import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import { VERANO_CSS } from '@/data/verano-ui';
import {
  CORRIDOR_PAGE,
  DELAY_RIGHTS_PAGE,
  DELIVERY_RECORD,
  FACT_BOOK,
  FILED_DATES,
  HRERA_REGISTER,
  HUB,
  MEASURED,
  POSSESSION,
  POSSESSION_ANSWER,
  POSSESSION_CASUAL_FAQS,
  POSSESSION_CITATIONS,
  POSSESSION_DESC,
  POSSESSION_FAQS,
  POSSESSION_H1,
  POSSESSION_TITLE,
  PROJECT_COST,
  PROJECT_PAGE,
  PUBLISHED_ISO,
  PUBLISHER,
  SALES,
  SITE,
  SPEND_CURVE,
  SPEND_NOTE,
  STUDY,
  UPDATED,
  UPDATED_ISO,
  VERANO,
  VERIFY_STEPS,
  fmt,
} from '@/data/verano-blogs-content';

const NAV = [
  ['answer', 'The date'],
  ['what', 'What the date is'],
  ['target', 'Target and commitment'],
  ['funded', 'Does the money agree'],
  ['corridor', 'The corridor'],
  ['late', 'If it slips'],
  ['verify', 'Check it yourself'],
  ['faqs', 'FAQs'],
];

function ld(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export default function VeranoPossessionExplained() {
  const byDate = [...MEASURED].sort((a, b) => a.completionDate.localeCompare(b.completionDate));
  const allFaqs = [...POSSESSION_FAQS, ...POSSESSION_CASUAL_FAQS];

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
        name: VERANO.name,
        url: PROJECT_PAGE,
        numberOfAccommodationUnits: VERANO.homes ?? VERANO.units,
        address: {
          '@type': 'PostalAddress',
          streetAddress: VERANO.sector,
          addressLocality: 'Gurugram',
          addressRegion: 'Haryana',
          addressCountry: 'IN',
        },
        identifier: {
          '@type': 'PropertyValue',
          name: 'HRERA registration',
          value: VERANO.registration,
        },
      },
      {
        '@type': 'Article',
        '@id': `${POSSESSION}#article`,
        url: POSSESSION,
        headline: POSSESSION_H1,
        alternativeHeadline: POSSESSION_TITLE,
        description: POSSESSION_DESC,
        inLanguage: 'en-IN',
        datePublished: PUBLISHED_ISO,
        dateModified: UPDATED_ISO,
        author: { '@id': `${SITE}/#organization` },
        publisher: { '@id': `${SITE}/#organization` },
        isPartOf: { '@id': `${HUB}#webpage` },
        mainEntityOfPage: { '@id': `${POSSESSION}#webpage` },
        about: { '@id': `${PROJECT_PAGE}/#project` },
        citation: POSSESSION_CITATIONS.map((c) => ({
          '@type': 'CreativeWork',
          name: c.label,
          url: c.url,
        })),
      },
      {
        '@type': 'WebPage',
        '@id': `${POSSESSION}#webpage`,
        url: POSSESSION,
        name: POSSESSION_TITLE,
        description: POSSESSION_DESC,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: { '@id': `${SITE}/#organization` },
        about: { '@id': `${PROJECT_PAGE}/#project` },
        breadcrumb: { '@id': `${POSSESSION}#breadcrumb` },
        hasPart: { '@id': `${POSSESSION}#faqs` },
        dateModified: UPDATED_ISO,
      },
      {
        '@type': 'FAQPage',
        '@id': `${POSSESSION}#faqs`,
        mainEntity: allFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${POSSESSION}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Godrej Properties', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Project Highlights', item: HUB },
          { '@type': 'ListItem', position: 3, name: 'Godrej Verano possession date explained', item: POSSESSION },
        ],
      },
    ],
  };

  return (
    <Layout>
      <SEO
        title={POSSESSION_TITLE}
        description={POSSESSION_DESC}
        canonical={POSSESSION}
        ogImage=""
        schema={[ld(graph)]}
      />
      <Head>
        {/* Preview only. scripts/package-verano-blogs.mjs strips this from the
            copy that goes to the CMS, and the release gate asserts both. */}
        <meta name="robots" content="noindex, nofollow" key="robots" />
        <style dangerouslySetInnerHTML={{ __html: VERANO_CSS }} />
      </Head>

      <div className="vr">
        <header className="vr-hero">
          <p className="eyebrow">{VERANO.sector}, Gurugram</p>
          <h1>{POSSESSION_H1}</h1>
          <p className="sub">
            {POSSESSION_ANSWER} This page explains what that date is, why it is not the same thing as
            a construction target, what the filed money schedule says about it, and how to check any
            Gurugram project for yourself in about five minutes.
          </p>
          <p className="updated">Updated {UPDATED}</p>
          <div className="vr-heads">
            <div>
              <b>{FILED_DATES.completion}</b>
              <span>Declared completion date</span>
              <em>Form REP-I Part C item 7(ii)</em>
            </div>
            <div>
              <b>{FILED_DATES.start}</b>
              <span>Declared start of construction</span>
              <em>Part C item 7(i)</em>
            </div>
            <div>
              <b>{VERANO.registration}</b>
              <span>HRERA registration</span>
              <em>Dated {VERANO.registeredOn}</em>
            </div>
            <div>
              <b>{PROJECT_COST.total}</b>
              <span>Estimated project cost</span>
              <em>{PROJECT_COST.apartments} of it construction</em>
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
            <span>Godrej Verano possession date explained</span>
          </nav>

          <section className="vr-sec vr-num" id="answer">
            <h2>The date</h2>
            <p className="lede">
              <strong>{POSSESSION_ANSWER}</strong> That is the likely date of completing the project
              declared by {PUBLISHER.legalName} in Part C item 7(ii) of the Form REP-I it filed with
              the Haryana Real Estate Regulatory Authority, Gurugram, under registration{' '}
              {VERANO.registration} dated {VERANO.registeredOn}. Construction starts{' '}
              {FILED_DATES.start}. The layout plans and building plans were approved on{' '}
              {FILED_DATES.layoutApproved}.
            </p>
            <p>
              If that is all you came for, the filing itself is{' '}
              <a href={VERANO.filingUrl}>here</a> and item 7 is in Part C. The rest of this page is
              about what the date means, because a possession date is one of the most misread numbers
              in Indian real estate and the misreading usually costs the buyer rather than the
              developer.
            </p>
          </section>

          <section className="vr-sec vr-num" id="what">
            <h2>What a RERA completion date actually is</h2>
            <p className="lede">
              When a promoter registers a project it files Form REP-I. Part C item 7(ii) asks for the
              likely date of completing the project. The promoter writes a date. That date is then on
              the public record, and Part E of the same form carries an undertaking in the
              promoter&rsquo;s own words.
            </p>
            <div className="vr-note">
              The undertaking in Part E reads that the project shall be completed within the time
              schedule given in Part C, and that the same will not be delayed on account of
              non-receipt of any of the statutory approval, with the liability for any such
              non-receipt resting on the promoter and compensation as per law payable to allottees in
              case of delay.
            </div>
            <p>
              Three things follow from that, and they are the whole reason the date matters.
            </p>
            <div className="vr-grid vr-g3">
              <div className="vr-card">
                <h3>It is the promoter&rsquo;s own number</h3>
                <p>
                  No authority assigns it. The promoter chooses the date and files it. So the date is
                  evidence about the promoter, not just about the building, and a date chosen without
                  contingency tells you something about how the project is being planned.
                </p>
              </div>
              <div className="vr-card">
                <h3>It is the outer commitment</h3>
                <p>
                  It is the date beyond which a delay becomes a delay with consequences, not the date
                  the site is working towards. The two are different numbers doing different jobs, and
                  a promoter who files the earlier of the two has given itself nowhere to go.
                </p>
              </div>
              <div className="vr-card">
                <h3>It is what your rights hang on</h3>
                <p>
                  Section 18 of the Real Estate (Regulation and Development) Act, 2016 is measured
                  from the date in your agreement. The filed date is the public anchor for it, which
                  is why it is worth reading before you sign rather than after.
                </p>
              </div>
            </div>
          </section>

          <section className="vr-sec vr-num" id="target">
            <h2>Why a filed date and a construction target differ</h2>
            <p className="lede">
              Buyers regularly find a developer quoting one date and the regulator carrying another,
              and read the gap as evasion. Usually it is the opposite. The gap is contingency, and
              contingency is what stops a date from moving.
            </p>
            <p>
              A construction programme is built from planned durations. A filed completion date has to
              absorb the things a programme cannot promise: an approval that takes longer than
              expected, a monsoon, a supply or labour market. At Godrej Verano three statutory
              approvals were recorded as applied for but not yet received at the time of filing, the
              approved electrification plan, the service plan and estimate approval, and the fire
              scheme approval. Ten others had already been obtained. A filed date has to cover the
              possibility that the outstanding three take longer than planned, and the Part E
              undertaking means the promoter carries that risk rather than the buyer.
            </p>
            <p>
              So the developer whose filed date sits a long way past its internal target is not being
              evasive, and the one whose filed date matches its brochure exactly is the one worth a
              question. The uncomfortable part, which is worth stating plainly on a page published by
              a developer, is that this makes a later filed date a better sign than an earlier one,
              and that is not how a later date reads in a sales conversation.
            </p>
            <div className="vr-note">
              <strong>What this page does not claim.</strong> Nothing here says Godrej Verano will be
              handed over before {FILED_DATES.completion}, and nothing here is a record of how
              Godrej Properties has performed against past dates. Committed against actual handover
              dates are not published project by project. The possession date published for each of
              the eighteen Godrej Properties projects in Gurugram is on the{' '}
              <a href={DELIVERY_RECORD}>Godrej Verano delivery record</a>, which is the right page
              for that question.
            </div>
          </section>

          <section className="vr-sec vr-num" id="funded">
            <h2>Does the money agree with the date</h2>
            <p className="lede">
              This is the part almost nobody checks, and it is the most useful test available. Part C
              of Form REP-I also carries a quarter by quarter spending plan for the entire build. A
              date is only as good as the money scheduled to reach it.
            </p>
            <p>
              Godrej Verano&rsquo;s estimated project cost is {PROJECT_COST.total}, of which{' '}
              {PROJECT_COST.land} is land, {PROJECT_COST.apartments} is apartment construction,{' '}
              {PROJECT_COST.infrastructure} is infrastructure and {PROJECT_COST.other} is other
              costs including external development charges, taxes and levies. The apartment
              construction spend is filed like this.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Apartment construction spend from the quarterly schedule in Part C of Godrej
                  Verano&rsquo;s Form REP-I. The filing states these in lakhs; they are converted to
                  crore here and rounded.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Period</th>
                    <th scope="col">Filed apartment spend</th>
                  </tr>
                </thead>
                <tbody>
                  {SPEND_CURVE.map((s) => (
                    <tr key={s.period}>
                      <th scope="row">{s.period}</th>
                      <td>{s.range ?? `about Rs ${fmt.one(s.crore)} Cr`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{SPEND_NOTE}</p>
            <p>
              Read it against the declared completion date of {FILED_DATES.completion} and the two
              are consistent: the construction money is scheduled to be substantially spent by the
              first half of 2033. A buyer comparing two projects can run the same check on both. A
              schedule that is still at peak spend in the quarter before the declared date, or one
              that stops years short of it, is telling you something the date alone does not.
            </p>
          </section>

          <section className="vr-sec vr-num" id="corridor">
            <h2>Declared completion dates on this corridor</h2>
            <p className="lede">
              For context, here are the declared completion dates of five Golf Course Extension Road
              projects, each read from its own filing. These are what each promoter has declared to
              the regulator. They are not handover records and they are not predictions.
            </p>
            <div className="vr-scroll">
              <table className="vr-tbl">
                <caption>
                  Part C item 7 of each project&rsquo;s Form REP-I, read on 8 December 2026. Project
                  names link to the filing. Where a project is registered under a different name, the
                  filed name is given.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Filed as</th>
                    <th scope="col">Sector</th>
                    <th scope="col">Construction start declared</th>
                    <th scope="col">Completion declared</th>
                  </tr>
                </thead>
                <tbody>
                  {byDate.map((m) => (
                    <tr key={m.name}>
                      <th scope="row">
                        <a href={m.filingUrl}>{m.name}</a>
                      </th>
                      <td>{m.filedAs ?? 'Same as marketed'}</td>
                      <td>{m.sector}</td>
                      <td>{m.startDate}</td>
                      <td>{m.completionLabel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              The spread is more than three years, and the projects declaring the earliest dates are
              the ones that started construction earliest. DLF The Arbour declared a start of 1
              September 2022 and a completion of 31 March 2030, a programme of seven and a half
              years. Godrej Verano declares 1 September 2026 to 31 August 2033, almost exactly seven
              years. Comparing two declared dates without comparing the start dates alongside them
              tells a buyer very little.
            </p>
            <p>
              How the same five projects compare on land, density and open space is a separate study:{' '}
              <a href={STUDY}>
                how five Golf Course Extension Road projects compare on density and open space
              </a>
              .
            </p>
          </section>

          <section className="vr-sec vr-num" id="late">
            <h2>What a buyer is protected by if a handover slips</h2>
            <p className="lede">
              Section 18 of the Real Estate (Regulation and Development) Act, 2016 gives a buyer whose
              home is not handed over by the date in the agreement two routes: withdraw from the
              project and claim a refund with interest, or stay in the project and claim interest for
              every month of delay until possession.
            </p>
            <p>
              The rate of interest and the refund window are set by each state in its own rules, so
              the same section produces different outcomes in Haryana, Maharashtra and Karnataka. The
              state by state position, with the rate each state applies, is set out on{' '}
              <a href={DELAY_RIGHTS_PAGE}>what happens if we are late</a>. That page is the detail;
              this one is only noting that the right exists and that it is measured from the date in
              your agreement.
            </p>
          </section>

          <section className="vr-sec vr-num" id="verify">
            <h2>How to check any Gurugram project in five minutes</h2>
            <p className="lede">
              None of this requires a login, a broker or a portal. It is a public register, and the
              steps below work for every registered project in Gurugram, ours included.
            </p>
            <ol>
              {VERIFY_STEPS.map((s) => (
                <li key={s.step} style={{ marginBottom: '.8rem' }}>
                  <strong>{s.step}.</strong> {s.detail}
                </li>
              ))}
            </ol>
            <p>
              The register is{' '}
              <a href={HRERA_REGISTER}>
                here on the Haryana Real Estate Regulatory Authority, Gurugram, site
              </a>
              , and Godrej Verano&rsquo;s own filing is <a href={VERANO.filingUrl}>here</a>.
            </p>
            <div className="vr-ask-bar">
              <p>
                Prices, carpet areas, the payment plan, the club areas and the full approval position
                for Godrej Verano are in the <a href={FACT_BOOK}>Godrej Verano fact book</a>. For
                the tower by tower construction schedule and anything else not published, the sales
                team is on <a href={`tel:${SALES.phoneHref}`}>{SALES.phone}</a> or{' '}
                <a href={`mailto:${SALES.email}`}>{SALES.email}</a>.
              </p>
            </div>
          </section>

          <section className="vr-sec vr-num" id="faqs">
            <h2>Questions buyers ask about possession dates</h2>
            <div className="vr-faq">
              {POSSESSION_FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p className="ans">{f.a}</p>
                </details>
              ))}
            </div>
            <h3 style={{ marginTop: '2.2rem' }}>Asked another way</h3>
            <div className="vr-faq">
              {POSSESSION_CASUAL_FAQS.map((f) => (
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
              {POSSESSION_CITATIONS.map((c) => (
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
              <a href={STUDY}>the Golf Course Extension Road density and open space study</a>,{' '}
              <a href={DELAY_RIGHTS_PAGE}>what happens if we are late</a>, and{' '}
              <a href={CORRIDOR_PAGE}>flats on Golf Course Extension Road, Gurugram</a>.
            </p>
            <p>
              The declared completion date on this page is read from the Form REP-I filed with the
              Haryana Real Estate Regulatory Authority, Gurugram, and is linked above. It is the
              promoter&rsquo;s declared likely date of completing the project, not a guarantee of
              handover on a particular day, and the filing may be revised. Nothing on this page is
              an offer, and nothing on it is legal advice.
            </p>
          </footer>
        </div>
      </div>
    </Layout>
  );
}
