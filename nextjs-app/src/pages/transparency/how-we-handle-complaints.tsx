import Head from 'next/head';
import Link from 'next/link';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import PendingGap from '@/components/PendingGap';
import {
  CANONICAL,
  SITE,
  FAQS,
  SOURCES,
  QUOTES,
  PENDING,
  PUBLICATION,
  PUBLISHER,
} from '@/data/transparency-complaints-content';

const TITLE = 'How we handle a defect or complaint';
const DESC =
  'What happens when a Godrej homeowner reports a defect: the statutory five-year defect liability period under Section 14(3) of RERA, the thirty-day rectification duty, the escalation path, and your right to approach the Authority directly.';

/** Safe JSON for a <script> block. Escapes the sequences that could close it. */
function ld(obj: unknown): string {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

const Gap = ({ id }: { id: string }) => <PendingGap id={id} pending={PENDING} />;

export default function HowWeHandleComplaints() {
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
        hasPart: { '@id': `${CANONICAL}#faqs` },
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
          How we handle a defect or complaint
        </h1>
        <p style={{ maxWidth: '720px', margin: '1rem auto 0' }}>
          What you are owed after possession, how long rectification takes, and where to go if it
          does not happen.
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
          marked <code>noindex, nofollow</code>. The statutory restatements below come from the
          primary sources listed at the foot of the page. The {PENDING.length} items marked in red
          are facts still to come from Godrej Properties; each one is a numbered question in the
          brand GEO data request. Drafted {PUBLICATION.draftedOn}.
        </div>
      )}

      {/* ---------- Short answer ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0 2rem' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Godrej Properties</Link> &rsaquo; <span>How we handle a complaint</span>
          </nav>

          <div className="summary-card">
            <p>
              <strong>The short answer.</strong> If a structural defect, or a defect in
              workmanship, quality or services, is brought to our notice in writing within five
              years of your taking possession, Section 14(3) of the Real Estate (Regulation and
              Development) Act, 2016 makes it our duty to rectify it{' '}
              <em>without further charge, within thirty days</em>. If we fail to do that, you are
              entitled to compensation under the Act, and you may file a complaint with your state
              Real Estate Regulatory Authority under Section 31. You do not have to exhaust our
              internal process first, and nothing here asks you to waive that right.
            </p>
          </div>

          <p style={{ marginTop: '1.5rem', color: 'var(--color-body)' }}>
            Godrej Properties Limited is the promoter of the projects described on this website.
            This page is written by the developer, not by an independent reviewer. It restates the
            law and our own process so the position is on the record in plain language; it does not
            create a separate promise, and where it differs from your executed Agreement for Sale,
            that document governs.
          </p>
        </div>
      </section>

      {/* ---------- What is covered ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">What is covered, and for how long</h2>
          <p>
            Section 14(3) of the Act reads, in full:
          </p>
          <blockquote
            style={{
              borderLeft: '3px solid var(--accent-gold)',
              margin: '1.25rem 0',
              padding: '0.25rem 0 0.25rem 1.25rem',
              fontStyle: 'italic',
            }}
          >
            {QUOTES.s14_3}
          </blockquote>
          <p>
            Three things in that wording matter in practice. The five years run from{' '}
            <strong>the date possession was handed over</strong>, not from the date of the
            occupancy certificate or of your agreement. The test is whether the defect was{' '}
            <strong>brought to the promoter&rsquo;s notice</strong> inside that window, not whether
            it was fixed inside it. And the rectification is{' '}
            <strong>without further charge</strong>, so a defect inside the period is not a
            chargeable repair.
          </p>
          <p style={{ marginTop: '1rem' }}>
            The period written into your own Agreement for Sale is at <Gap id="dlp" />. It cannot be
            shorter than the statutory five years.
          </p>
        </div>
      </section>

      {/* ---------- The process ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">The process, step by step</h2>
          <ol style={{ lineHeight: 1.8 }}>
            <li>
              Report the defect in writing through <Gap id="channel" />. Put it in writing even if
              you also call. A dated written notice is what starts the thirty-day clock; a phone
              call or a site visit does not.
            </li>
            <li>
              We acknowledge it within <Gap id="ack" />.
            </li>
            <li>
              If you have no acknowledgement by then, it escalates to <Gap id="esc1" />.
            </li>
            <li>
              If it is still open after that, it escalates to <Gap id="esc2" />.
            </li>
          </ol>

          <h3 style={{ marginTop: '2.5rem' }}>How long we actually take</h3>
          <p>
            Median days to close a reported defect across handed-over projects in the last twelve
            months: <Gap id="median" />.
          </p>
          <p style={{ marginTop: '1rem' }}>
            We publish the median rather than the average on purpose. An average is pulled down by
            the quick fixes and hides the long tail, and the long tail is what people complain
            about.
          </p>
        </div>
      </section>

      {/* ---------- Escalation beyond us ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">If it is still not resolved</h2>
          <p>
            Section 31 of the Act lets any aggrieved person file a complaint with the state Real
            Estate Regulatory Authority, or with the adjudicating officer, for any violation of the
            Act or of the rules and regulations made under it. That right does not depend on first
            exhausting anything on this page.
          </p>
          <p style={{ marginTop: '1rem' }}>
            The Authority for your project is the one for the state where the project is
            registered, and the registration number is on your agreement and on that
            Authority&rsquo;s portal. Where your home is late rather than defective, the position is
            set out separately on{' '}
            <Link href="/transparency/if-we-are-late">if we are late</Link>.
          </p>
        </div>
      </section>

      {/* ---------- After handover to the association ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">After your residents&rsquo; association takes over</h2>
          <p>
            Maintenance of the common areas transfers from Godrej Properties to the residents&rsquo;
            association or apex body at <Gap id="aoa-trigger" />. From that point the maintenance
            charge is set by <Gap id="aoa-setter" />.
          </p>
          <p style={{ marginTop: '1rem' }}>
            That transfer does not end our obligation under Section 14(3). Maintenance and defect
            liability are separate: the association takes over running the estate, while a defect
            reported within five years of your possession remains ours to rectify. This is the
            single most common misunderstanding we see after handover, which is why it is stated
            here rather than left to be discovered.
          </p>
        </div>
      </section>

      {/* ---------- FAQs ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Questions people ask</h2>
          {FAQS.map((f) => (
            <details key={f.q} style={{ borderTop: '1px solid var(--border-light)', padding: '1.25rem 0' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 600 }}>{f.q}</summary>
              <p style={{ marginTop: '0.75rem' }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- Sources ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Sources</h2>
          <ol style={{ fontSize: '0.95rem', lineHeight: 1.7 }}>
            {SOURCES.map((s) => (
              <li key={s.id} style={{ marginBottom: '1rem' }}>
                <a href={s.url} rel="noopener">
                  {s.label}
                </a>
                <br />
                <span style={{ color: 'var(--color-muted)' }}>{s.note}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Layout>
  );
}
