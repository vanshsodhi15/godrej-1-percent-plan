import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import {
  CANONICAL,
  SITE,
  FAQS,
  SOURCES,
  QUOTES,
  RERA_PORTALS,
  PUBLICATION,
  PUBLISHER,
} from '@/data/transparency-delay-content';

const TITLE = 'If we are late: your rights when possession is delayed';
const DESC =
  'What a buyer is owed when a Godrej Properties home is handed over late: the two options under Section 18 of RERA, the prescribed interest rate, refund timelines, and how to raise a claim.';

/** Safe JSON for a <script> block — escapes the sequences that could close it. */
function ld(obj: unknown): string {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

export default function IfWeAreLate() {
  const isDraft = PUBLICATION.status !== 'approved';

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: PUBLISHER.legalName,
        url: `${SITE}/`,
        identifier: {
          '@type': 'PropertyValue',
          name: 'CIN',
          value: PUBLISHER.cin,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unit No 5C, 5th Floor, Godrej One, Pirojshanagar, Vikhroli East',
          addressLocality: 'Mumbai',
          postalCode: '400 079',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${CANONICAL}#webpage`,
        url: CANONICAL,
        name: TITLE,
        description: DESC,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: { '@id': `${SITE}/#organization` },
        breadcrumb: { '@id': `${CANONICAL}#breadcrumb` },
        hasPart: { '@id': `${CANONICAL}#faqs` },
        // No datePublished while this page is an unapproved draft.
        ...(PUBLICATION.approvedOn ? { datePublished: PUBLICATION.approvedOn } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: PUBLISHER.legalName,
        publisher: { '@id': `${SITE}/#organization` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${CANONICAL}#faqs`,
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${CANONICAL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Godrej Properties', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'If we are late', item: CANONICAL },
        ],
      },
    ],
  };

  return (
    <Layout>
      <SEO
        title={`${TITLE} | Godrej Properties`}
        description={DESC}
        canonical={CANONICAL}
        ogImage={`${SITE}/assets/godrej_properties_logo.svg`}
        schema={[ld(graph)]}
      />
      <Head>
        {/* Draft safeguard. Removing this is a publication decision, not a build fix. */}
        {isDraft && <meta name="robots" content="noindex, nofollow" />}
      </Head>

      <section className="project-hero">
        <h1 style={{ maxWidth: '860px', margin: '0 auto' }}>
          If we are late: your rights when possession is delayed
        </h1>
        <p style={{ maxWidth: '720px', margin: '1rem auto 0' }}>
          What the law already entitles you to, where to check it, and how to claim it.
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
          <strong>Editorial review draft — not approved for publication.</strong> This page is
          marked <code>noindex, nofollow</code>. The legal restatements below are drawn from the
          primary sources listed at the foot of the page and have not yet been reviewed by Godrej
          Properties&rsquo; legal team. Drafted {PUBLICATION.draftedOn}.
        </div>
      )}

      {/* ---------- Short answer ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0 2rem' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Godrej Properties</a> &rsaquo; <span>If we are late</span>
          </nav>

          <div className="summary-card">
            <p>
              <strong>The short answer.</strong> If your home is handed over after the date in your
              Agreement for Sale, Section 18 of the Real Estate (Regulation and Development) Act,
              2016 gives you a choice: withdraw from the project and take back what you have paid,
              with interest and compensation, or stay and be paid interest for{' '}
              <em>every month of delay</em> until you get possession. The rate is set by the RERA
              rules of the state where your project is registered, and the same rate applies in
              both directions. You do not have to negotiate for this, and nothing on this page
              replaces the terms in your own agreement.
            </p>
          </div>

          <p style={{ marginTop: '1.5rem', color: 'var(--color-body)' }}>
            Godrej Properties Limited is the promoter of the projects described on this website. This
            page is written by the developer, not by an independent reviewer. It restates the law and
            the standard agreement so that the position is on the record in plain language; it does
            not create a separate promise, and where it differs from your registered project details
            or your executed agreement, those documents govern.
          </p>
        </div>
      </section>

      {/* ---------- What counts as late ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">What counts as &ldquo;late&rdquo;</h2>
          <p>
            <strong>
              The only date that matters is the one written into your Agreement for Sale.
            </strong>{' '}
            Section 18(1)(a) applies where the promoter fails to give possession &ldquo;in accordance
            with the terms of the agreement for sale or, as the case may be, duly completed by the
            date specified therein&rdquo;.
          </p>
          <p style={{ marginTop: '1rem' }}>
            A brochure, a launch advertisement, a sales conversation, a construction-progress
            estimate or a customer-portal tracker is not that date. Neither is the registered
            completion date on the RERA portal, although the two should agree &mdash; if they do not,
            that gap is itself worth raising before you sign.
          </p>
        </div>
      </section>

      {/* ---------- Two options ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Your two options under Section 18</h2>
          <p>
            Section 18(1) of the Act gives the buyer, not the developer, the choice between them.
          </p>

          <div className="grid-container" style={{ marginTop: '2rem' }}>
            <div className="card card-accent">
              <h3>Option 1 &mdash; Withdraw</h3>
              <p>
                The promoter is &ldquo;liable on demand&rdquo; to return the amount received for
                that apartment &ldquo;with interest at such rate as may be prescribed in this behalf
                including compensation in the manner as provided under this Act&rdquo;.
              </p>
            </div>
            <div className="card card-accent">
              <h3>Option 2 &mdash; Stay and claim interest</h3>
              <p>
                The proviso to Section 18(1): &ldquo;{QUOTES.s18_1_proviso}&rdquo;
              </p>
            </div>
          </div>

          <p style={{ marginTop: '2rem' }}>
            Section 19(4) states the same right from the buyer&rsquo;s side: the allottee &ldquo;shall
            be entitled to claim the refund of amount paid along with interest at such rate as may be
            prescribed and compensation in the manner as provided under this Act&rdquo;.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Clause 4.1 of the MahaRERA model agreement carries the monthly-interest obligation into
            the contract itself: &ldquo;{QUOTES.afs_4_1}&rdquo;
          </p>
        </div>
      </section>

      {/* ---------- Rate and timeline ---------- */}
      <section style={{ background: 'var(--bg-warm)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">What rate, and how fast</h2>
          <p>
            <strong>The Act does not fix one national rate.</strong> It repeatedly says &ldquo;such
            rate as may be prescribed&rdquo;, and the prescribing is done by the RERA rules of the
            state where the project is registered. Rates and refund timelines therefore differ by
            state, and you should read the rule for yours.
          </p>

          <div className="table-wrapper" style={{ marginTop: '2rem' }}>
            <table>
              <caption style={{ captionSide: 'top', textAlign: 'left', paddingBottom: '0.75rem', color: 'var(--color-muted)', fontSize: '0.875rem' }}>
                Maharashtra, as an example of how a state prescribes these. Other states set their
                own.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Question</th>
                  <th scope="col">Maharashtra Rules, 2017</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Rate of interest</th>
                  <td>
                    Rule 18: &ldquo;{QUOTES.mh_rule18}&rdquo;, with a fallback benchmark if the MCLR
                    is no longer in use.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Refund timeline</th>
                  <td>
                    Rule 19: within <strong>thirty days</strong> from the date the refund with
                    interest and compensation becomes due and payable. The promoter must also report
                    every such instance to the Authority within thirty days.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Does the rate cut both ways?</th>
                  <td>
                    Yes. The explanation to Section 2(za) of the Act: the rate chargeable from the
                    allottee in default &ldquo;shall be equal to the rate of interest which the
                    promoter shall be liable to pay the allottee, in case of default&rdquo;.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p style={{ marginTop: '1.5rem' }}>
            Interest under the Act runs from the date the promoter received the money until the date
            it is repaid &mdash; not from the date you complain.
          </p>
        </div>
      </section>

      {/* ---------- Extensions ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">What can legitimately move the date</h2>
          <p>
            <strong>An extension is granted by the regulator, not declared by the developer.</strong>{' '}
            Section 6 lets the Authority extend a project registration on the promoter&rsquo;s
            application due to force majeure, and any extension &ldquo;{QUOTES.s6_cap}&rdquo;.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Section 6 defines the term narrowly: &ldquo;{QUOTES.s6_forcemajeure}&rdquo; Market
            conditions, funding, contractor disputes and sales pace are not in that list.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Clause 6 of the model agreement separately allows a reasonable extension where completion
            is delayed by &ldquo;war, civil commotion or act of God&rdquo; or by &ldquo;any notice,
            order, rule, notification of the Government and/or other public or competent
            authority/court&rdquo;. Any extension actually granted appears on the project&rsquo;s
            public RERA record, where you can check it yourself.
          </p>

          <h3 style={{ marginTop: '2.5rem', fontSize: '1.25rem' }}>What is not a delay</h3>
          <ul style={{ marginTop: '1rem', paddingLeft: '1.25rem', color: 'var(--color-body)', lineHeight: 1.8 }}>
            <li>
              <strong>The handover window after the Occupation Certificate.</strong> Under clause 7.1
              of the model agreement, once the OC is obtained and payment is made, possession is
              offered in writing and you have three months from that notice to take it.
            </li>
            <li>
              <strong>Time attributable to your own outstanding payments.</strong> The same clause
              ties the offer of possession to payment having been made under the agreement.
            </li>
          </ul>
        </div>
      </section>

      {/* ---------- Where to check ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Check your project yourself</h2>
          <p>
            Every Godrej Properties project is registered with the RERA authority for its state, and
            each registration carries a completion date, quarterly progress updates and any extension
            the Authority has granted. Look your project up by its registration number &mdash; it is
            printed on your agreement and in the project&rsquo;s advertising.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Your money is also ring-fenced by Section 4(2)(l)(D), which requires &ldquo;
            {QUOTES.s4_escrow}&rdquo;.
          </p>
          <div className="grid-container" style={{ marginTop: '2rem' }}>
            {RERA_PORTALS.map((p) => (
              <div className="card" key={p.state}>
                <h3 style={{ fontSize: '1rem' }}>{p.state}</h3>
                <p style={{ wordBreak: 'break-word' }}>
                  <a href={p.url} rel="nofollow noopener" target="_blank">
                    {p.url.replace(/^https:\/\//, '')}
                  </a>
                </p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
            These are the regulators&rsquo; own portals. Linking to a regulator is not evidence of any
            particular approval &mdash; look up your own project&rsquo;s record.
          </p>
        </div>
      </section>

      {/* ---------- How to raise it ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">How to raise a delay claim</h2>
          <ol style={{ paddingLeft: '1.25rem', color: 'var(--color-body)', lineHeight: 1.9 }}>
            <li>
              <strong>Put it in writing to us.</strong> Use the grievance address for your project so
              the claim is dated and on record. State your unit, the possession date in your
              agreement, the amounts paid and which Section 18 option you are choosing. General
              enquiries: <a href={`mailto:${PUBLISHER.enquiryEmail}`}>{PUBLISHER.enquiryEmail}</a>.
            </li>
            <li>
              <strong>If it is not resolved, go to the Authority.</strong> Section 31(1): &ldquo;Any
              aggrieved person may file a complaint with the Authority or the adjudicating officer,
              as the case may be, for any violation or contravention of the provisions of this
              Act&rdquo;. The explanation to that sub-section includes an association of allottees,
              so a group of buyers can file together.
            </li>
            <li>
              <strong>Compensation is decided by an adjudicating officer.</strong> Under Section
              71(1), compensation under Sections 12, 14, 18 and 19 is adjudged by an officer who
              &ldquo;is or has been a District Judge&rdquo;, appointed by the Authority in
              consultation with the appropriate Government.
            </li>
          </ol>
          <p style={{ marginTop: '1.5rem', color: 'var(--color-body)' }}>
            Interest for delay and compensation are different things. Section 18(3) adds that failure
            to discharge any other obligation under the Act or the agreement also carries
            compensation.
          </p>
        </div>
      </section>

      {/* ---------- FAQs ---------- */}
      <section style={{ background: 'var(--bg-warm)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Questions buyers actually ask</h2>
          <div className="faq-section" style={{ marginTop: '1rem', borderTop: 'none', paddingTop: 0 }}>
            {FAQS.map((f) => (
              <details className="faq-item" key={f.q} style={{ padding: '1.25rem 1.5rem' }}>
                <summary style={{ cursor: 'pointer', listStyle: 'revert' }}>
                  <h3 style={{ display: 'inline', fontSize: '1.0625rem' }}>{f.q}</h3>
                </summary>
                <p style={{ marginTop: '0.75rem' }}>{f.a}</p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: '1.25rem', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
            Every answer above is present in the page source whether or not it is expanded.
          </p>
        </div>
      </section>

      {/* ---------- Sources ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Sources</h2>
          <ul style={{ paddingLeft: '1.25rem', lineHeight: 1.8 }}>
            {SOURCES.map((s) => (
              <li key={s.id} style={{ marginBottom: '1rem' }}>
                <a href={s.url} rel="nofollow noopener" target="_blank">
                  {s.label}
                </a>
                <br />
                <span style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>{s.note}</span>
              </li>
            ))}
          </ul>

          <div className="disclaimer" style={{ marginTop: '2rem' }}>
            This page explains general rights under the Real Estate (Regulation and Development) Act,
            2016 and the standard model agreement. It is not legal advice, and it is not a substitute
            for your own Agreement for Sale, your project&rsquo;s RERA registration or the rules of
            the state in which your project is registered, each of which governs over anything stated
            here. Interest rates, refund timelines and complaint procedures vary by state and change
            over time. {PUBLISHER.legalName}, CIN {PUBLISHER.cin}, {PUBLISHER.address}.
          </div>
        </div>
      </section>
    </Layout>
  );
}
