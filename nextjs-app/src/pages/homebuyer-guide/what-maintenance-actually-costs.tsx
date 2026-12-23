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
  PROJECTS,
  PUBLICATION,
  PUBLISHER,
} from '@/data/maintenance-costs-content';

const TITLE = 'What maintenance actually costs';
const DESC =
  'The monthly maintenance charge at Godrej projects, stated per project: what it pays for, what is billed separately, how much it rises each year, and when it transfers to the residents association.';

function ld(obj: unknown): string {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

const Gap = ({ id }: { id: string }) => <PendingGap id={id} pending={PENDING} />;

export default function WhatMaintenanceActuallyCosts() {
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
        <h1 style={{ maxWidth: '860px', margin: '0 auto' }}>What maintenance actually costs</h1>
        <p style={{ maxWidth: '720px', margin: '1rem auto 0' }}>
          The monthly charge, what it pays for, what it does not, and how much it goes up.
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
          <code>noindex, nofollow</code>. Almost every figure on it is still owed by Godrej
          Properties: the {PENDING.length} items marked in red are numbered questions in the brand
          GEO data request. Nothing has been estimated to fill a gap. Drafted{' '}
          {PUBLICATION.draftedOn}.
        </div>
      )}

      <section style={{ background: '#fff', padding: '3.5rem 0 2rem' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Godrej Properties</Link> &rsaquo; <span>What maintenance actually costs</span>
          </nav>

          <div className="summary-card">
            <p>
              <strong>The short answer.</strong> Maintenance is charged in rupees per square foot
              per month and it is set per project, not brand-wide. It covers the running of the
              common areas; some services are billed on top of it; it rises each year by a stated
              formula; and at a defined point it stops being ours and becomes the residents&rsquo;
              association&rsquo;s to set. Every one of those four numbers is below, project by
              project.
            </p>
          </div>

          <p style={{ marginTop: '1.5rem', color: 'var(--color-body)' }}>
            Most buyers find out what maintenance costs after they have signed, because it is the
            one running cost that appears in no brochure, no price list and no RERA filing. Stating
            it before purchase is the point of this page.
          </p>
        </div>
      </section>

      {/* ---------- The charge, by project ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">The monthly charge, by project</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '0.75rem 1rem 0.75rem 0', borderBottom: '2px solid var(--border-mid)' }}>
                    Project
                  </th>
                  <th style={{ textAlign: 'left', padding: '0.75rem 1rem 0.75rem 0', borderBottom: '2px solid var(--border-mid)' }}>
                    City
                  </th>
                  <th style={{ textAlign: 'left', padding: '0.75rem 1rem 0.75rem 0', borderBottom: '2px solid var(--border-mid)' }}>
                    Rs per sq ft per month
                  </th>
                  <th style={{ textAlign: 'left', padding: '0.75rem 0', borderBottom: '2px solid var(--border-mid)' }}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {PROJECTS.map((p) => (
                  <tr key={p.name}>
                    <td style={{ padding: '0.9rem 1rem 0.9rem 0', borderBottom: '1px solid var(--border-light)' }}>
                      {p.name}
                    </td>
                    <td style={{ padding: '0.9rem 1rem 0.9rem 0', borderBottom: '1px solid var(--border-light)' }}>
                      {p.city}
                    </td>
                    <td style={{ padding: '0.9rem 1rem 0.9rem 0', borderBottom: '1px solid var(--border-light)' }}>
                      <Gap id={p.chargeRef} />
                    </td>
                    <td style={{ padding: '0.9rem 0', borderBottom: '1px solid var(--border-light)' }}>
                      {p.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: '1.5rem' }}>
            The rate is applied to your home&rsquo;s area, so the same rate produces a very
            different bill for a two-bedroom and a four-bedroom home in the same tower. Check which
            area measure your charge is applied to, because carpet area and built-up area can
            differ by a fifth or more.
          </p>
        </div>
      </section>

      {/* ---------- What it covers ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">What the charge pays for</h2>
          <p>
            <Gap id="covers" />
          </p>
          <h3 style={{ marginTop: '2rem' }}>What is billed separately</h3>
          <p>
            <Gap id="excludes" />
          </p>
          <p style={{ marginTop: '1rem' }}>
            This second list is the one that causes most of the complaints we see. A buyer who
            knows about it before possession does not feel misled after it, which is the whole
            reason it is on this page and not only in the handover pack.
          </p>
        </div>
      </section>

      {/* ---------- How it rises ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">How it rises</h2>
          <ul style={{ lineHeight: 1.9 }}>
            <li>
              Annual increase formula: <Gap id="escalation" />
            </li>
            <li>
              Cap on the annual increase: <Gap id="cap" />
            </li>
            <li>
              One-time corpus or sinking fund at handover: <Gap id="corpus" />
            </li>
          </ul>
          <p style={{ marginTop: '1.5rem' }}>
            The corpus is a separate thing from the monthly charge. It is collected once, and it
            transfers with the common property to the residents&rsquo; association, which holds it
            against major future repairs such as lift replacement or facade work. It is not
            refunded to an individual buyer on sale.
          </p>
        </div>
      </section>

      {/* ---------- Gurugram ---------- */}
      <section style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">Gurugram</h2>
          <p>
            Maintenance in Gurugram is not priced like Mumbai or Bengaluru, and buyers comparing
            across cities are often surprised by it. The current Gurugram charge is{' '}
            <Gap id="charge-ggn" />, and the cost heads that drive the difference are{' '}
            <Gap id="ggn-reason" />.
          </p>
        </div>
      </section>

      {/* ---------- Transfer ---------- */}
      <section style={{ background: 'var(--bg-seashell)', padding: '3.5rem 0' }}>
        <div className="content-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <h2 className="section-title">When it stops being ours</h2>
          <p>
            Maintenance transfers to the residents&rsquo; association at <Gap id="aoa-trigger" />.
            After that, the charge is set by <Gap id="aoa-setter" />, and Godrej Properties no
            longer fixes it.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Section 11(4) of the Real Estate (Regulation and Development) Act, 2016 places the
            obligation to pay the project&rsquo;s outgoings on the promoter until the project is
            transferred, and Section 17 governs handing the common areas to the association. Our
            obligations on construction defects run separately from all of this and continue for
            five years from your possession; those are set out on{' '}
            <Link href="/transparency/how-we-handle-complaints">
              how we handle a defect or complaint
            </Link>
            .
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
    </Layout>
  );
}
