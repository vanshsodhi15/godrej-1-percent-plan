import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import {
  CANONICAL,
  SITE,
  FAQS,
  SOURCES,
  QUOTES,
  STATE_RULES,
  PUBLICATION,
  PUBLISHER,
} from '@/data/transparency-delay-content';

const TITLE = 'If we are late: your rights when possession is delayed';
const DESC =
  'What a buyer is owed when a Godrej Properties home is handed over late: the two options under Section 18 of RERA, the prescribed interest rate, refund timelines, and how to raise a claim.';

/** Safe JSON for a <script> block. Escapes the sequences that could close it. */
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
        ogImage=""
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
          <strong>Editorial review draft. Not approved for publication.</strong> This page is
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
            completion date on the RERA portal, although the two should agree. If they do not, that gap
            is itself worth raising before you sign.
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
              <h3>Option 1: Withdraw</h3>
              <p>
                The promoter is &ldquo;liable on demand&rdquo; to return the amount received for
                that apartment &ldquo;with interest at such rate as may be prescribed in this behalf
                including compensation in the manner as provided under this Act&rdquo;.
              </p>
            </div>
            <div className="card card-accent">
              <h3>Option 2: Stay and claim interest</h3>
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
            state where the project is registered. The differences are real: six of the seven states
            verified below tie the rate to a State Bank of India marginal-cost lending benchmark
            plus two per cent, while West Bengal uses the prime lending rate instead, and the
            deadline for actually paying a refund ranges from thirty days to ninety.
          </p>

          <div className="table-wrapper" style={{ marginTop: '2rem' }}>
            <table>
              <caption
                style={{
                  captionSide: 'top',
                  textAlign: 'left',
                  paddingBottom: '0.75rem',
                  color: 'var(--color-muted)',
                  fontSize: '0.875rem',
                }}
              >
                Prescribed rate and refund deadline for the states covering the projects listed
                on the Godrej 1% Plan page. Godrej Properties builds elsewhere too, and those
                states are not covered here. The rate column quotes each state&rsquo;s own rule;
                the deadline column summarises it. Rule numbers are given so you can check both.
              </caption>
              <thead>
                <tr>
                  <th scope="col">State</th>
                  <th scope="col">Prescribed rate of interest</th>
                  <th scope="col">Refund deadline</th>
                </tr>
              </thead>
              <tbody>
                {STATE_RULES.map((r) => (
                  <tr key={r.state}>
                    <th scope="row" style={{ whiteSpace: 'nowrap' }}>
                      {r.state}
                      <br />
                      <span style={{ fontWeight: 400, fontSize: '0.8125rem', opacity: 0.8 }}>
                        {r.cities}
                      </span>
                    </th>
                    <td>
                      {r.verified && r.rate ? (
                        <>
                          <strong>{r.rateRule}:</strong> {r.rate}
                        </>
                      ) : (
                        <em>
                          {r.rateNotPrescribed
                            ? 'Not stated in these rules. See the note below.'
                            : 'Not verified here. See the note below.'}
                        </em>
                      )}
                    </td>
                    <td>
                      {r.verified && r.refund ? (
                        <>
                          <strong>{r.refundRule}:</strong> {r.refund}
                        </>
                      ) : r.refund ? (
                        <>
                          <strong>{r.refundRule}:</strong> {r.refund}
                        </>
                      ) : (
                        <em>Not verified here</em>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 style={{ marginTop: '2.5rem', fontSize: '1.25rem' }}>Notes and sources, state by state</h3>
          <ul style={{ marginTop: '1rem', paddingLeft: '1.25rem', lineHeight: 1.8 }}>
            {STATE_RULES.map((r) => (
              <li key={r.state} style={{ marginBottom: '0.9rem' }}>
                <strong>{r.state}:</strong>{' '}
                <a href={r.sourceUrl} rel="nofollow noopener" target="_blank">
                  {r.sourceLabel}
                </a>
                . Regulator:{' '}
                <a href={r.portal} rel="nofollow noopener" target="_blank">
                  {r.portal.replace(/^https:\/\//, '')}
                </a>
                .{r.note ? ` ${r.note}` : ''}
                {r.extraSourceUrl ? (
                  <>
                    {' '}
                    Also:{' '}
                    <a href={r.extraSourceUrl} rel="nofollow noopener" target="_blank">
                      {r.extraSourceLabel}
                    </a>
                    .
                  </>
                ) : null}
              </li>
            ))}
          </ul>

          <div className="disclaimer" style={{ marginTop: '1.5rem' }}>
Every figure in this table was read in the state&rsquo;s own rules document, not in a
            summary of it. That matters: at least one published summary gives Tamil Nadu&rsquo;s
            benchmark as the prime lending rate, and the gazette text settles it the other way.
            One cell is empty, and it is empty for a reason rather than for want of looking. In
            Uttar Pradesh the rules document was read and the text printed under the rate heading
            is not a rate at all, so there is nothing to quote.
          </div>

          <div className="grid-container" style={{ marginTop: '2rem' }}>
            <div className="card card-accent">
              <h3>The rate cuts both ways</h3>
              <p>
                The explanation to Section 2(za) of the Act: the rate chargeable from the allottee
                in default &ldquo;shall be equal to the rate of interest which the promoter shall be
                liable to pay the allottee, in case of default&rdquo;. Clause 4.1 of the MahaRERA
                model agreement applies the same rate in both directions.
              </p>
            </div>
            <div className="card card-accent">
              <h3>The benchmark moves</h3>
              <p>
                MCLR and prime lending rate are published by the State Bank of India and change over
                time, so the figure applied to a claim depends on the date. Several of these rules say
                what happens if the benchmark itself goes away: Tamil Nadu, Telangana, Haryana and
                Delhi each add a proviso to that effect. Delhi&rsquo;s reads:
                &ldquo;{QUOTES.dl_rule15_proviso}&rdquo;
              </p>
            </div>
          </div>

          <p style={{ marginTop: '1.5rem' }}>
            For the withdraw-and-refund route, the explanation to Section 2(za) sets the accrual
            window: &ldquo;{QUOTES.s2za_refund_window}&rdquo;. So it runs from payment, not from the date
            you complain. If you stay in the project, the proviso to Section 18(1)
            runs interest for every month of delay until possession is handed over.
          </p>
        </div>
      </section>

      {/* ---------- Extensions ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">What can legitimately move the date</h2>
          <p>
            <strong>
              Two different things can move, and they are worth keeping apart: the project&rsquo;s
              registration with the regulator, and the delivery date in your contract.
            </strong>
          </p>

          <h3 style={{ marginTop: '2rem', fontSize: '1.25rem' }}>
            Extending the registration under Section 6
          </h3>
          <p style={{ marginTop: '0.75rem' }}>
            The main limb: &ldquo;{QUOTES.s6_main}&rdquo;. Section 6 defines that term narrowly:
            &ldquo;{QUOTES.s6_forcemajeure}&rdquo;
          </p>
          <p style={{ marginTop: '1rem' }}>
            A proviso adds a second, separate ground, which is not force majeure and is capped:
            &ldquo;{QUOTES.s6_proviso}&rdquo;. So the one-year aggregate limit attaches to that
            discretionary ground, and the decision in either case is the Authority&rsquo;s, on a
            written application, with reasons recorded.
          </p>
          <p style={{ marginTop: '1rem' }}>
            A longer registration is not automatically a later contractual possession date. Section
            18 is still measured against the date in your agreement for sale.
          </p>

          <h3 style={{ marginTop: '2.5rem', fontSize: '1.25rem' }}>
            Extending the contractual date under model agreement clause 6 (Maharashtra)
          </h3>
          <p style={{ marginTop: '0.75rem' }}>
            The contract has its own, narrower carve-out. Clause 6 of the MahaRERA model form reads:
            &ldquo;{QUOTES.afs_6_extension}&rdquo; That form is Maharashtra&rsquo;s prescribed
            agreement, quoted here because it is the one published as a model. Other states
            prescribe their own, and your executed agreement governs.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Whether a particular cause fits either list, and what counts as a reasonable extension,
            is a question for the Authority or the adjudicating officer on the facts, not something
            either side settles by asserting it.
          </p>

          <h3 style={{ marginTop: '2.5rem', fontSize: '1.25rem' }}>
            After the Occupation Certificate (Maharashtra model form)
          </h3>
          <p style={{ marginTop: '0.75rem' }}>
            Clause 7.1 of the MahaRERA model agreement requires the promoter to act quickly once the OC is in
            hand: &ldquo;{QUOTES.afs_7_1_offer}&rdquo;
          </p>
          <p style={{ marginTop: '1rem' }}>
            The period you then have to take possession is stated inconsistently in the model form
            itself. Clause 7.1 says possession is &ldquo;to be taken within 3 (three) months from the
            date of issue of such notice&rdquo;, while clause 7.2 says &ldquo;
            {QUOTES.afs_7_2}&rdquo;. Go by the period written into your own executed agreement.
            Under clause 7.3, an allottee who does not take possession in time stays liable for
            maintenance charges.
          </p>
        </div>
      </section>

      {/* ---------- Where to check ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Check your project yourself</h2>
          <p>
            You do not have to take any of this on trust. Section 11(1) requires the promoter to
            maintain a page for the project on the Authority&rsquo;s own website carrying the
            details filed under Section 4(2), including &ldquo;{QUOTES.s11_1_e}&rdquo; and quarterly
            updates on bookings and approvals. Section 11(2) requires that advertising carry the
            registration number: &ldquo;{QUOTES.s11_2}&rdquo; So you can look the project up on the
            regulator&rsquo;s portal using the number from your agreement or from the advertisement.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Your money is also ring-fenced by Section 4(2)(l)(D), which requires &ldquo;
            {QUOTES.s4_escrow}&rdquo;.
          </p>
          <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
            Each state&rsquo;s regulator is linked in the table above. Linking to a regulator is not
            evidence of any particular approval, so look up your own project&rsquo;s record.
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
