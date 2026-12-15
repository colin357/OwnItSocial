import { Metadata } from 'next';
import { seoConfig } from './config';

export interface SEOMetadataProps {
  /** Page title. If it already includes "Own It Social", rendered as absolute so layout template isn't applied twice. */
  title: string;
  description: string;
  keywords?: string[] | string;
  image?: string;
  /** Route path (e.g. '/loan-officer-marketing') or full URL. */
  url?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  /** Override robots when a page must be noindex (e.g. paid ad landers). */
  noindex?: boolean;
  /** Override canonical URL when different from `url` (e.g. /cmo -> /loan-officer-marketing). */
  canonical?: string;
}

/**
 * Generates complete, consistent SEO + social share metadata for Next.js pages.
 * Always preserves OpenGraph images, siteName, locale, canonical URL, and
 * Twitter summary_large_image cards so Next.js shallow-merging never drops them.
 */
export function generateSEOMetadata({
  title,
  description,
  keywords,
  image = '/og-image.png',
  url = '',
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
  noindex = false,
  canonical,
}: SEOMetadataProps): Metadata {
  const hasBrand = title.toLowerCase().includes(seoConfig.siteName.toLowerCase());
  const socialTitle = hasBrand ? title : `${title} | ${seoConfig.siteName}`;
  const fullUrl = url
    ? url.startsWith('http')
      ? url
      : `${seoConfig.siteUrl}${url === '/' ? '' : url}`
    : seoConfig.siteUrl;
  const canonicalUrl = canonical
    ? canonical.startsWith('http')
      ? canonical
      : `${seoConfig.siteUrl}${canonical === '/' ? '' : canonical}`
    : fullUrl;
  const fullImage = image.startsWith('http') ? image : `${seoConfig.siteUrl}${image}`;

  return {
    title: hasBrand ? { absolute: title } : title,
    description,
    ...(keywords && {
      keywords: Array.isArray(keywords) ? keywords.join(', ') : keywords,
    }),
    ...(authors && authors.length > 0 && {
      authors: authors.map((name) => ({ name })),
    }),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: fullUrl,
      siteName: seoConfig.siteName,
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: socialTitle,
        },
      ],
      locale: 'en_US',
      type,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(type === 'article' && authors && authors.length > 0 && { authors }),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [fullImage],
      creator: seoConfig.twitterHandle,
    },
    ...(noindex && {
      robots: {
        index: false,
        follow: false,
        nocache: true,
        googleBot: { index: false, follow: false },
      },
    }),
  };
}
