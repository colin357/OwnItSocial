import { seoConfig } from './config';

interface OrganizationSchema {
  name: string;
  url: string;
  logo?: string;
  sameAs?: string[];
  description?: string;
}

interface ArticleSchema {
  headline: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  url?: string;
  keywords?: string[];
  speakableSelectors?: string[];
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

interface ServiceSchema {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
  audience?: string;
  offers?: string[];
  areaServed?:
    | string
    | {
        city: string;
        state: string;
        country?: string;
      };
}

export interface ReviewItem {
  author: string;
  body: string;
  rating?: number;
  datePublished?: string;
}

export interface ListEntityItem {
  name: string;
  url?: string;
  description?: string;
  type?: 'Organization' | 'Thing' | 'WebPage' | 'Article' | 'Place';
}

function absolute(path: string): string {
  if (!path) return seoConfig.siteUrl;
  return path.startsWith('http') ? path : `${seoConfig.siteUrl}${path}`;
}

/** Strips the HTML entities some page copy carries so JSON-LD text is plain. */
export function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&apos;|&rsquo;|&lsquo;/g, '’')
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&hellip;/g, '…')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ');
}

/**
 * Generates WebSite structured data (JSON-LD) to anchor the site entity in
 * search engines and AI knowledge graphs.
 */
export function generateWebSiteSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${seoConfig.siteUrl}/#website`,
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    description: seoConfig.defaultDescription,
    inLanguage: 'en-US',
    publisher: {
      '@id': `${seoConfig.siteUrl}/#organization`,
    },
  };
}

/**
 * Generates Organization structured data (JSON-LD). Defaults come from
 * seoConfig.organization so every page describes the same entity.
 */
export function generateOrganizationSchema(
  data: Partial<OrganizationSchema> = {}
): object {
  const org = seoConfig.organization;
  const sameAs = data.sameAs ?? org.sameAs;
  const logoUrl = absolute(data.logo || org.logo);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${seoConfig.siteUrl}/#organization`,
    name: data.name || org.name,
    legalName: org.legalName,
    url: data.url || org.url,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
    },
    image: logoUrl,
    description: data.description || org.description,
    email: org.email,
    founder: {
      '@type': 'Person',
      '@id': `${seoConfig.siteUrl}/#founder`,
      name: org.founder,
      jobTitle: 'Founder',
      worksFor: {
        '@id': `${seoConfig.siteUrl}/#organization`,
      },
    },
    foundingLocation: {
      '@type': 'Place',
      name: org.foundingLocation,
    },
    areaServed: {
      '@type': 'Country',
      name: org.areaServed,
    },
    knowsAbout: org.knowsAbout,
    contactPoint: {
      '@type': 'ContactPoint',
      email: org.email,
      contactType: 'sales',
      availableLanguage: 'English',
    },
    ...(sameAs.length > 0 && { sameAs }),
  };
}

/**
 * Generates Article structured data (JSON-LD) with mainEntityOfPage,
 * canonical founder linkage, and SpeakableSpecification for AEO.
 */
export function generateArticleSchema(data: ArticleSchema): object {
  const isFounder = data.author.trim().toLowerCase() === seoConfig.organization.founder.toLowerCase();
  const pageUrl = data.url ? absolute(data.url) : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.headline,
    description: data.description,
    inLanguage: 'en-US',
    ...(pageUrl && {
      url: pageUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': pageUrl,
      },
    }),
    author: {
      '@type': 'Person',
      ...(isFounder && {
        '@id': `${seoConfig.siteUrl}/#founder`,
        jobTitle: 'Founder',
        worksFor: { '@id': `${seoConfig.siteUrl}/#organization` },
      }),
      name: data.author,
    },
    datePublished: data.datePublished,
    dateModified: data.dateModified || data.datePublished,
    ...(data.image && { image: absolute(data.image) }),
    ...(data.keywords && data.keywords.length > 0 && { keywords: data.keywords.join(', ') }),
    publisher: {
      '@type': 'Organization',
      '@id': `${seoConfig.siteUrl}/#organization`,
      name: seoConfig.organization.name,
      url: seoConfig.organization.url,
      logo: {
        '@type': 'ImageObject',
        url: absolute(seoConfig.organization.logo),
      },
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: data.speakableSelectors ?? ['h1', 'article header p', 'section h2'],
    },
  };
}

/**
 * Generates CollectionPage structured data (JSON-LD) for index/hub pages
 * like /articles and /locations.
 */
export function generateCollectionPageSchema(data: {
  name: string;
  description: string;
  url: string;
  items?: ListEntityItem[];
}): object {
  const pageUrl = absolute(data.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#webpage`,
    name: data.name,
    description: data.description,
    url: pageUrl,
    inLanguage: 'en-US',
    isPartOf: {
      '@id': `${seoConfig.siteUrl}/#website`,
    },
    about: {
      '@id': `${seoConfig.siteUrl}/#organization`,
    },
    ...(data.items && data.items.length > 0 && {
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: data.items.length,
        itemListElement: data.items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          ...(item.url && { url: absolute(item.url) }),
          ...(item.description && { description: item.description }),
        })),
      },
    }),
  };
}

/**
 * Generates ItemList structured data (JSON-LD) for ranked lists and comparisons.
 */
export function generateItemListSchema(data: {
  name: string;
  url: string;
  items: ListEntityItem[];
}): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: data.name,
    url: absolute(data.url),
    numberOfItems: data.items.length,
    itemListElement: data.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': item.type ?? 'Organization',
        name: item.name,
        ...(item.url && { url: item.url.startsWith('http') ? item.url : `https://${item.url}` }),
        ...(item.description && { description: item.description }),
      },
    })),
  };
}

/**
 * Generates Breadcrumb structured data (JSON-LD)
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.url),
    })),
  };
}

/**
 * Generates FAQ structured data (JSON-LD). Answers are flattened to plain text.
 */
export function generateFAQSchema(faqs: FAQItem[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: plainText(faq.question),
      acceptedAnswer: {
        '@type': 'Answer',
        text: plainText(faq.answer),
      },
    })),
  };
}

/**
 * Generates Service structured data (JSON-LD) for a service page.
 */
export function generateServiceSchema(data: ServiceSchema): object {
  const areaServed =
    typeof data.areaServed === 'object'
      ? {
          '@type': 'City',
          name: `${data.areaServed.city}, ${data.areaServed.state}`,
          address: {
            '@type': 'PostalAddress',
            addressLocality: data.areaServed.city,
            addressRegion: data.areaServed.state,
            addressCountry: data.areaServed.country ?? 'US',
          },
        }
      : {
          '@type': 'Country',
          name: data.areaServed || seoConfig.organization.areaServed,
        };

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.name,
    description: data.description,
    url: absolute(data.url),
    serviceType: data.serviceType || 'Marketing services',
    provider: {
      '@type': 'Organization',
      '@id': `${seoConfig.siteUrl}/#organization`,
      name: seoConfig.organization.name,
      url: seoConfig.organization.url,
    },
    areaServed,
    ...(data.audience && {
      audience: {
        '@type': 'BusinessAudience',
        name: data.audience,
      },
    }),
    ...(data.offers && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${data.name} — what is included`,
        itemListElement: data.offers.map((offer) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: offer },
        })),
      },
    }),
  };
}

/**
 * Generates Review structured data (JSON-LD) for verbatim client reviews.
 * Only pass real, published reviews.
 */
export function generateReviewSchema(reviews: ReviewItem[]): object[] {
  return reviews.map((review) => ({
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: {
      '@type': 'Organization',
      '@id': `${seoConfig.siteUrl}/#organization`,
      name: seoConfig.organization.name,
    },
    author: {
      '@type': 'Person',
      name: review.author,
    },
    reviewBody: review.body,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating ?? 5,
      bestRating: 5,
      worstRating: 1,
    },
    ...(review.datePublished && { datePublished: review.datePublished }),
  }));
}

/**
 * Generates LocalBusiness structured data (JSON-LD). Empty address parts are
 * left out rather than emitted as blank strings.
 */
export function generateLocalBusinessSchema(data: {
  name: string;
  address: {
    street?: string;
    city: string;
    state: string;
    postalCode?: string;
    country: string;
  };
  telephone?: string;
  priceRange?: string;
  url?: string;
}): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: data.name,
    url: data.url ? absolute(data.url) : seoConfig.organization.url,
    image: absolute(seoConfig.organization.logo),
    email: seoConfig.organization.email,
    parentOrganization: { '@id': `${seoConfig.siteUrl}/#organization` },
    address: {
      '@type': 'PostalAddress',
      ...(data.address.street && { streetAddress: data.address.street }),
      addressLocality: data.address.city,
      addressRegion: data.address.state,
      ...(data.address.postalCode && { postalCode: data.address.postalCode }),
      addressCountry: data.address.country,
    },
    ...(data.telephone && { telephone: data.telephone }),
    ...(data.priceRange && { priceRange: data.priceRange }),
  };
}

/**
 * Helper function to create structured data script tag safely (escaping `<`
 * per Next.js JSON-LD guidance to prevent script tag termination).
 */
export function getStructuredDataScript(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
