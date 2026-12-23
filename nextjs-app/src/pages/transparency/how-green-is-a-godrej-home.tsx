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
  PENDING,
  SUNRISE_FACTS,
  CERTIFICATION_ROWS,
  REVIEW_NOTES,
  PUBLICATION,
  PUBLISHER,
} from '@/data/green-homes-content';

const TITLE = 'How green is a Godrej home';
const DESC =
  'Green certification, open space, trees and water performance at Godrej projects, stated per project with the certifying body and certificate number behind each figure.';

function ld(obj: unknown): string {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

const Gap = ({ id }: { id: string }) => <PendingGap id={id} pending={PENDING} />;

const VERIFY_LABEL: Record<string, string> = {
  'gpl-page': 'Godrej page, not yet checked against the RERA filing',
  rera: 'RERA filing',
  certifier: 'Certifying body',
};

export default function HowGreenIsAGodrejHome() {
  const isDraft = PUBLICATION.status !== 'approved';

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
      <Head>{isDraft && <meta name="robots" content="noindex, nofollow" />}</Head>

      <section className="project-hero">
        <h1 style={{ maxWidth: '860px', margin: '0 auto' }}>How green is a Godrej home</h1>
        <p style={{ maxWidth: '720px', margin: '1rem auto 0' }}>
          Certification, open space and trees, per project, with the certificate behind each
          number.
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
          <strong>Editorial review draft. Not approved for publication.</strong> This page is marked{' '}
          <code>noindex, nofollow</code>. The {PENDING.length} items in red are facts still owed by
          Godrej Properties. There is also an unresolved conflict between two Godrej-controlled
          pages, recorded at the foot of this draft. Drafted {PUBLICATION.draftedOn}.
        </div>
      )}

      <section style={{ background: '#fff', padding: '3.5rem 0 2rem' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Godrej Properties</Link> &rsaquo; <span>How green is a Godrej home</span>
          </nav>

          <div className="summary-card">
            <p>
              <strong>The short answer.</strong> Every developer says its projects are green. This
              page states what is certified, by whom, under which certificate number, and what each
              figure is measured against. Where a project holds no certification, it is not listed
              as certified. Where we have measured something ourselves rather than had it assessed,
              the page says which.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Certification ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Certification by project</h2>
          <ul style={{ lineHeight: 1.9, marginTop: '1rem' }}>
            {CERTIFICATION_ROWS.map((r) => (
              <li key={r}>
                {r} &mdash; <Gap id="cert-table" />
              </li>
            ))}
          </ul>
          <p style={{ marginTop: '1.5rem' }}>
            The full list of certified Godrej projects is at <Gap id="cert-list" />. A certification
            belongs to a project and not to a developer, so a buyer should ask for the certificate
            for the project they are buying into rather than relying on a brand-level claim,
            including ours.
          </p>
        </div>
      </section>

      {/* ---------- What a rating measures ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">What a rating actually measures</h2>
          <p>
            IGBC and GRIHA are third-party systems. A project is assessed on site planning, water
            efficiency, energy performance, materials and indoor environmental quality, and the
            rating is awarded by the certifying body after that assessment. That distinction is the
            one worth holding on to: a rating is assessed, whereas most &ldquo;green&rdquo; claims in
            property marketing are self-declared and carry no assessment at all.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Which of our own published figures are third-party verified and which are our own
            measurement: <Gap id="verification" />.
          </p>
        </div>
      </section>

      {/* ---------- Open space ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Open space, and what we mean by it</h2>
          <p>
            Open-space percentages are quoted differently across the industry. Some developers
            count podium decks, setbacks and internal roads; some do not. The same site can
            honestly be described as 40 per cent open or 70 per cent open depending on which
            convention is used, which is why a percentage quoted without its definition cannot be
            compared between two projects.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Our definition: <Gap id="openspace-def" />. We publish the definition next to the
            number so that the number can actually be checked.
          </p>
        </div>
      </section>

      {/* ---------- Oragadam ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Oragadam, Chennai</h2>
          <p>
            Godrej Sunrise Estate is our plotted development at Oragadam, registered with the Tamil
            Nadu Real Estate Regulatory Authority.
          </p>
          <div style={{ overflowX: 'auto', marginTop: '1.5rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {SUNRISE_FACTS.map((f) => (
                  <tr key={f.label}>
                    <td
                      style={{
                        padding: '0.9rem 1rem 0.9rem 0',
                        borderBottom: '1px solid var(--border-light)',
                        color: 'var(--color-muted)',
                        width: '32%',
                      }}
                    >
                      {f.label}
                    </td>
                    <td
                      style={{
                        padding: '0.9rem 1rem 0.9rem 0',
                        borderBottom: '1px solid var(--border-light)',
                        fontWeight: 600,
                      }}
                    >
                      {f.value}
                    </td>
                    <td
                      style={{
                        padding: '0.9rem 0',
                        borderBottom: '1px solid var(--border-light)',
                        color: 'var(--color-muted)',
                        fontSize: '0.9rem',
                      }}
                    >
                      {VERIFY_LABEL[f.verified]}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td
                    style={{
                      padding: '0.9rem 1rem 0.9rem 0',
                      borderBottom: '1px solid var(--border-light)',
                      color: 'var(--color-muted)',
                    }}
                  >
                    Parks and green area
                  </td>
                  <td
                    style={{
                      padding: '0.9rem 1rem 0.9rem 0',
                      borderBottom: '1px solid var(--border-light)',
                    }}
                    colSpan={2}
                  >
                    <Gap id="sunrise-green-acres" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: '1.5rem', color: 'var(--color-muted)', fontSize: '0.95rem' }}>
            No possession date is stated for this project on this page. See the review note below.
          </p>
        </div>
      </section>

      {/* ---------- Group commitment ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Our group commitment</h2>
          <p>
            <Gap id="target" />, measured from a baseline year of <Gap id="baseline" />.
          </p>
          <p style={{ marginTop: '1rem' }}>
            This already exists in the group&rsquo;s BRSR filing. The reason it is restated here is
            that a PDF filing is not readable by the systems buyers now ask their questions
            through, and an HTML page is.
          </p>
        </div>
      </section>

      {/* ---------- FAQs ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Questions people ask</h2>
          {FAQS.map((f) => (
            <details
              key={f.q}
              style={{ borderTop: '1px solid var(--border-light)', padding: '1.25rem 0' }}
            >
              <summary style={{ cursor: 'pointer', fontWeight: 600 }}>{f.q}</summary>
              <p style={{ marginTop: '0.75rem' }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- Sources ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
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

      {/* ---------- Review notes, draft only ---------- */}
      {isDraft && (
        <section style={{ background: '#fff', padding: '0 0 3.5rem' }}>
          <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
            <div
              className="disclaimer"
              style={{ background: '#f7f8fa', border: '1px solid var(--border-mid)' }}
            >
              <strong>Review notes. Remove before publication.</strong>
              <p style={{ marginTop: '0.75rem' }}>{REVIEW_NOTES.sunriseEstatePossession}</p>
              <p style={{ marginTop: '0.75rem' }}>{REVIEW_NOTES.sunriseGreenAcreage}</p>
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
