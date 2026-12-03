import Head from 'next/head';
import React from 'react';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  schema?: string[]; // Array of JSON stringified schema objects
  /** Absolute URL of a social image. Pass '' to emit no og:image/twitter:image
   *  — better than shipping a tag that 404s on the production host. */
  ogImage?: string;
}

export default function SEO({ title, description, canonical, schema, ogImage = '/assets_one_percent/1_percent_og_image.jpg' }: SEOProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      
      {/* Open Graph / Social Media */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {ogImage ? <meta property="og:image" content={ogImage} /> : null}
      <meta property="og:type" content="website" />
      {canonical && <meta property="og:url" content={canonical} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content={ogImage ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {ogImage ? <meta name="twitter:image" content={ogImage} /> : null}

      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Schema.org Injection */}
      {schema && schema.map((s, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: s }}
        />
      ))}
    </Head>
  );
}
