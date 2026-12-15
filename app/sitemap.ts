import { MetadataRoute } from 'next';
import { seoConfig } from '@/lib/seo/config';

// Dates are the last time the page's copy materially changed. Update the date
// when you edit a page; do not stamp everything with "now" on every build, or
// crawlers learn to ignore the field.
const SITE_UPDATED = '2026-12-14';

type Entry = {
  url: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  lastModified?: string;
};

const CORE: Entry[] = [
  { url: '/', priority: 1, changeFrequency: 'weekly', lastModified: '2026-12-14' },
  { url: '/loan-officer-marketing', priority: 0.95, changeFrequency: 'weekly', lastModified: '2026-12-14' },
  { url: '/what-loan-officers-get', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-14' },
  { url: '/loan-officer-marketing-agencies', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-14' },
  { url: '/real-estate-marketing', priority: 0.8, changeFrequency: 'monthly', lastModified: '2026-12-14' },
  { url: '/insurance-agents', priority: 0.8, changeFrequency: 'monthly', lastModified: '2026-12-14' },
  { url: '/ai-search-optimization', priority: 0.8, changeFrequency: 'monthly', lastModified: '2026-12-14' },
  { url: '/co-marketing', priority: 0.8, changeFrequency: 'monthly', lastModified: '2026-12-14' },
  { url: '/articles', priority: 0.7, changeFrequency: 'monthly', lastModified: '2026-12-14' },
  { url: '/llms.txt', priority: 0.3, changeFrequency: 'monthly', lastModified: '2026-12-14' },
  { url: '/llms-full.txt', priority: 0.3, changeFrequency: 'monthly', lastModified: '2026-12-14' },
];

const COMPARISONS: Entry[] = [
  '/insurance-agent-marketing-agencies',
  '/best-marketing-agencies-for-loan-officers',
  '/best-social-media-marketing-companies-for-loan-officers',
  '/best-aeo-companies-for-loan-officers',
  '/best-marketing-agencies-for-insurance-agents',
  '/best-social-media-marketing-companies-for-insurance-agents',
  '/best-aeo-companies-for-insurance-agents',
  '/best-marketing-agencies-for-real-estate-agents',
  '/best-social-media-marketing-companies-for-real-estate-agents',
  '/best-aeo-companies-for-real-estate-agents',
].map((url) => ({
  url,
  priority: 0.7,
  changeFrequency: 'monthly' as const,
  lastModified: '2026-11-18',
}));

const GUIDES: Entry[] = [
  '/ppc-digital-marketing-agency',
  '/lead-generation-for-real-estate-agents',
].map((url) => ({
  url,
  priority: 0.6,
  changeFrequency: 'monthly' as const,
  lastModified: '2025-12-29',
}));

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = seoConfig.siteUrl;

  const entries: MetadataRoute.Sitemap = [...CORE, ...COMPARISONS, ...GUIDES].map((page) => ({
    url: `${baseUrl}${page.url === '/' ? '' : page.url}`,
    lastModified: new Date(page.lastModified ?? SITE_UPDATED),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  // The /seo/[slug] template pages are sample content and are noindex until
  // they carry real copy, so they are deliberately not listed here.

  return entries;
}
