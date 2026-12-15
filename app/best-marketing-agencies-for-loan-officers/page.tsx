import type { Metadata } from 'next';
import BestOfPage from '../components/guides/BestOfPage';
import { LO_MARKETING as data } from '../data/comparisons/loan-officers';
import { generateSEOMetadata } from '@/lib/seo/metadata';

// Copy and sources live in data/comparisons/loan-officers.ts; layout in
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
