import type { Metadata } from 'next';
import BestOfPage from '../components/guides/BestOfPage';
import { INSURANCE_MARKETING as data } from '../data/comparisons/insurance';
import { generateSEOMetadata } from '@/lib/seo/metadata';

// Copy and sources live in data/comparisons/insurance.ts; layout in
// components/guides/BestOfPage.tsx.
export const metadata: Metadata = generateSEOMetadata({
  title: `${data.title} (2026)`,
  description: data.description,
  url: data.path,
  type: 'article',
  publishedTime: data.updated,
  modifiedTime: data.updated,
  authors: ['Colin Hickmon'],
});

export default function Page() {
  return <BestOfPage data={data} />;
}
