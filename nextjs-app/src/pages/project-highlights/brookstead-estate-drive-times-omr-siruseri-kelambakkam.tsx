import Head from 'next/head';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import { VERANO_CSS } from '@/data/verano-ui';
import {
  BASIS,
  BLOG_PAGE,
  BUILD_LATER,
  BUILD_LATER_LEAD,
  CITATIONS,
  CTA_PARA,
  DESCRIPTION,
  DRIVE_NOTE,
  DRIVE_TIMES,
  FACT_BOOK,
  FAQS,
  H1,
  HUB,
  KELAMBAKKAM_PARA,
  LEAD,
  LOCATION_ACRES_NOTE,
  LOCATION_PARA,
  METRO_PARA,
  NAV,
  NEARBY,
  PRICE_PARA,
  PROJECT_PAGE,
  PUBLISHED_ISO,
  PUBLISHER,
  RERA_PARA,
  SEO_TITLE,
  SITE,
  UPDATED,
  UPDATED_ISO,
} from '@/data/brookstead-blog-content';

function ld(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export default function BrooksteadDriveTimes() {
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
        '@type': 'GatedResidenceCommunity',
        '@id': `${PROJECT_PAGE}/#project`,
        name: 'Brookstead Estate by Godrej Properties',
        url: PROJECT_PAGE,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Thiruporur, Illalur',
          addressLocality: 'Chennai',
          addressRegion: 'Tamil Nadu',
          addressCountry: 'IN',
        },
        identifier: {
          '@type': 'PropertyValue',
          name: 'TNRERA registration',
          value: 'TNRERA/35/LO/4155/2026',
        },
      },
      {
        '@type': 'Article',
        '@id': `${BLOG_PAGE}#article`,
        url: BLOG_PAGE,
        headline: H1,
        alternativeHeadline: SEO_TITLE,
        description: DESCRIPTION,
        inLanguage: 'en-IN',
        datePublished: PUBLISHED_ISO,
        dateModified: UPDATED_ISO,
        author: { '@id': `${SITE}/#organization` },
        publisher: { '@id': `${SITE}/#organization` },
        isPartOf: { '@id': `${HUB}#webpage` },
        mainEntityOfPage: { '@id': `${BLOG_PAGE}#webpage` },
        about: { '@id': `${PROJECT_PAGE}/#project` },
        citation: CITATIONS.map((c) => ({ '@type': 'CreativeWork', name: c.label, url: c.url })),
      },
      {
        '@type': 'WebPage',
        '@id': `${BLOG_PAGE}#webpage`,
        url: BLOG_PAGE,
        name: SEO_TITLE,
        description: DESCRIPTION,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: { '@id': `${SITE}/#organization` },
        about: { '@id': `${PROJECT_PAGE}/#project` },
        breadcrumb: { '@id': `${BLOG_PAGE}#breadcrumb` },
        hasPart: { '@id': `${BLOG_PAGE}#faqs` },
        dateModified: UPDATED_ISO,
        relatedLink: [FACT_BOOK, PROJECT_PAGE],
      },
      {
        '@type': 'FAQPage',
        '@id': `${BLOG_PAGE}#faqs`,
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${BLOG_PAGE}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Godrej Properties', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Project Highlights', item: HUB },
          { '@type': 'ListItem', position: 3, name: H1, item: BLOG_PAGE },
        ],
      },
    ],
  };

  return (
    <Layout>
      <SEO
        title={SEO_TITLE}
        description={DESCRIPTION}
        canonical={BLOG_PAGE}
        ogImage=""
        schema={[ld(graph)]}
      />
      <Head>
        {/* Preview only. scripts/package-brookstead-blog.mjs strips this from
            the copy that goes to the CMS, and the release gate asserts both. */}
        <meta name="robots" content="noindex, nofollow" key="robots" />
        <style dangerouslySetInnerHTML={{ __html: VERANO_CSS }} />
      </Head>

      <div className="vr">
        <nav className="vr-crumbs" aria-label="Breadcrumb">
          <a href={`${SITE}/`}>Godrej Properties</a> <span aria-hidden="true">/</span>{' '}
          <a href={HUB}>Project Highlights</a> <span aria-hidden="true">/</span>{' '}
          <span aria-current="page">Brookstead Estate drive times</span>
        </nav>

        <header className="vr-hero">
          <p className="eyebrow">Thiruporur, Chennai</p>
          <h1>{H1}</h1>
          <p className="sub">{LEAD}</p>
          <p className="updated">Updated {UPDATED}</p>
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

        <section className="vr-sec" id="drive-times">
          <h2>Drive times from the project</h2>
          <div className="vr-scroll">
          <table className="vr-tbl">
            <caption>
              Distance and indicative drive time from Brookstead Estate, as stated by the Godrej
              Properties project team in December 2026.
            </caption>
            <thead>
              <tr>
                <th scope="col">Destination</th>
                <th scope="col">Distance</th>
                <th scope="col">Indicative drive time</th>
                <th scope="col">Basis</th>
              </tr>
            </thead>
            <tbody>
              {DRIVE_TIMES.map(([dest, dist, time]) => (
                <tr key={dest}>
                  <th scope="row">{dest}</th>
                  <td>{dist}</td>
                  <td>{time}</td>
                  <td>{BASIS}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <p>{DRIVE_NOTE}</p>
          <p>
            For the registered figures behind the project, see the{' '}
            <a href={FACT_BOOK}>Brookstead Estate fact book</a>, and for enquiries the{' '}
            <a href={PROJECT_PAGE}>official Brookstead Estate page</a>.
          </p>
        </section>

        <section className="vr-sec" id="location">
          <h2>Where the project sits</h2>
          <p>{LOCATION_PARA}</p>
          <p>{LOCATION_ACRES_NOTE}</p>
          <p>{RERA_PARA}</p>
        </section>

        <section className="vr-sec" id="buy-now-build-later">
          <h2>Renting near Navalur: buy a plot now, build later?</h2>
          <p>{BUILD_LATER_LEAD}</p>
          <ul className="vr-list">
            {BUILD_LATER.map(([label, body]) => (
              <li key={label}>
                <strong>{label}:</strong> {body}
              </li>
            ))}
          </ul>
          <h3>What the price covers</h3>
          <p>{PRICE_PARA}</p>
        </section>

        <section className="vr-sec" id="kelambakkam">
          <h2>Kelambakkam and Thiruporur</h2>
          <p>{KELAMBAKKAM_PARA}</p>
        </section>

        <section className="vr-sec" id="nearby">
          <h2>What is nearby</h2>
          <div className="vr-scroll">
          <table className="vr-tbl">
            <caption>
              Nearby schools, colleges, hospitals and retail, with distance and approximate time as
              stated by the project team.
            </caption>
            <thead>
              <tr>
                <th scope="col">Type</th>
                <th scope="col">Place</th>
                <th scope="col">Distance (approx. time)</th>
              </tr>
            </thead>
            <tbody>
              {NEARBY.map(([type, place, dist]) => (
                <tr key={place}>
                  <td>{type}</td>
                  <th scope="row">{place}</th>
                  <td>{dist}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </section>

        <section className="vr-sec" id="metro">
          <h2>Metro and future connectivity</h2>
          <p>{METRO_PARA}</p>
        </section>

        <section className="vr-sec" id="faqs">
          <h2>Frequently asked questions</h2>
          <div className="vr-faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="ans">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="vr-sec" id="enquire">
          <h2>Enquire about Brookstead Estate</h2>
          <p>
            {CTA_PARA} See the <a href={PROJECT_PAGE}>official Brookstead Estate page</a>.
          </p>
          <p>
            Read more: the <a href={FACT_BOOK}>Brookstead Estate fact book</a> sets out the
            registered plot counts, the area breakdown, the payment plan and every completion date
            on the public record.
          </p>
        </section>
      </div>
    </Layout>
  );
}
