import { SITE_URL, SITE_NAME, DEFAULT_IMAGE, DEFAULT_DESCRIPTION, DEFAULT_KEYWORDS } from './seoConstants.js';

function absoluteUrl(url) {
  return new URL(url, `${SITE_URL}/`).href;
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, url }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(url || '/'),
    })),
  };
}

export function serializeSchema(schema) {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

// Each entry identifies an existing head element and the attributes/text it should have.
export function seoHead({
  title,
  fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} — Wholesale Silver & Antique Jewellery | Manekchowk, Ahmedabad`,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  image = DEFAULT_IMAGE,
  imageAlt = title || SITE_NAME,
  url,
  type = 'website',
  jsonLd,
  breadcrumbs,
  noindex = false,
  canonical,
}) {
  const canonicalUrl = canonical || (url ? absoluteUrl(url) : SITE_URL);
  const ogImage = absoluteUrl(image);
  const meta = (key, values) => Object.entries(values).map(([name, content]) => (
    ['meta', { [key]: name }, content ? { content } : null]
  ));

  return [
    ['title', {}, {}, fullTitle],
    ['link', { rel: 'canonical' }, { href: canonicalUrl }],
    ...meta('name', { description, keywords, robots: noindex ? 'noindex, nofollow' : null }),
    ...meta('property', {
      'og:type': type,
      'og:site_name': SITE_NAME,
      'og:title': fullTitle,
      'og:description': description,
      'og:image': ogImage,
      'og:image:width': type === 'product' ? null : '1200',
      'og:image:height': type === 'product' ? null : '630',
      'og:image:alt': imageAlt,
      'og:url': canonicalUrl,
      'og:locale': 'en_IN',
    }),
    ...meta('name', {
      'twitter:card': 'summary_large_image',
      'twitter:title': fullTitle,
      'twitter:description': description,
      'twitter:image': ogImage,
    }),
    ...[
      breadcrumbs?.length ? breadcrumbSchema(breadcrumbs) : null,
      jsonLd,
    ].filter(Boolean).map((schema) => [
      'script', { 'data-page-schema': schema['@type'] }, { type: 'application/ld+json' }, serializeSchema(schema),
    ]),
  ];
}
