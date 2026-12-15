import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

import { generateSEOMetadata } from '@/lib/seo/metadata';
import {
  generateBreadcrumbSchema,
  generateCollectionPageSchema,
  getStructuredDataScript,
} from '@/lib/seo/structured-data';

const TITLE = 'Marketing Agency Resources, Buyer Guides & Comparisons';
const DESCRIPTION =
  'Comprehensive buyer guides, agency comparisons, and AI search (AEO) resources for loan officers, real estate agents, and insurance agents.';

export const metadata: Metadata = generateSEOMetadata({
  title: TITLE,
  description: DESCRIPTION,
  url: '/articles',
  keywords: [
    'marketing agency guides',
    'marketing agency comparisons',
    'loan officer marketing resources',
    'insurance agent marketing guides',
    'AI search optimization guides',
  ],
});

const articles: Array<{ title: string; description: string; url: string; category: string }> = [
  {
    title: 'What Loan Officers Get From Own It Social',
    description: 'Monthly deliverables, paid ads management, realistic targets, pricing scope, and month-to-month terms explained plainly.',
    url: '/what-loan-officers-get',
    category: 'Service Guide',
  },
  {
    title: 'AI Search Optimization (AEO) for Loan Officers, Agents, and Insurance',
    description: 'How Answer Engine Optimization gets local mortgage, real estate, and insurance professionals recommended by ChatGPT, Google AI Overviews, and Perplexity.',
    url: '/ai-search-optimization',
    category: 'AEO Guide',
  },
  {
    title: 'Co-Marketing for Loan Officers, Real Estate Agents, and Insurance Agents',
    description: 'How done-for-you co-branded flyers, social content, and partner campaigns work while staying within RESPA Section 8.',
    url: '/co-marketing',
    category: 'Co-Marketing',
  },
  {
    title: 'How to Choose a Marketing Agency as an Insurance Agent',
    description: 'Eight ways insurance agents buy marketing, compared on cost and who does the work, plus a contract checklist.',
    url: '/insurance-agent-marketing-agencies',
    category: 'Buyer’s Guide',
  },
  {
    title: 'How to Choose a Marketing Agency as a Loan Officer',
    description: 'Seven ways loan officers buy marketing, compared on cost and who does the work, plus a contract checklist.',
    url: '/loan-officer-marketing-agencies',
    category: 'Buyer’s Guide',
  },
  {
    title: 'Best Marketing Agencies for Loan Officers',
    description: 'Marketing agencies and platforms for loan officers compared by what they do, who does the work, and published pricing.',
    url: '/best-marketing-agencies-for-loan-officers',
    category: 'Comparison',
  },
  {
    title: 'Best Social Media Marketing Companies for Loan Officers',
    description: 'Social media companies for loan officers compared: templates, automation, and done-for-you teams.',
    url: '/best-social-media-marketing-companies-for-loan-officers',
    category: 'Comparison',
  },
  {
    title: 'Best AEO Companies for Loan Officers',
    description: 'Who offers AI search optimization (AEO and GEO) to loan officers, and in what form.',
    url: '/best-aeo-companies-for-loan-officers',
    category: 'Comparison',
  },
  {
    title: 'Best Marketing Agencies for Insurance Agents',
    description: 'Marketing agencies and platforms for insurance agents compared by what they do, who does the work, and published pricing.',
    url: '/best-marketing-agencies-for-insurance-agents',
    category: 'Comparison',
  },
  {
    title: 'Best Social Media Marketing Companies for Insurance Agents',
    description: 'Social media companies for insurance agents compared: templates, automation, and done-for-you teams.',
    url: '/best-social-media-marketing-companies-for-insurance-agents',
    category: 'Comparison',
  },
  {
    title: 'Best AEO Companies for Insurance Agents',
    description: 'Who offers AI search optimization (AEO and GEO) to insurance agents, and in what form.',
    url: '/best-aeo-companies-for-insurance-agents',
    category: 'Comparison',
  },
  {
    title: 'Best Marketing Agencies for Real Estate Agents',
    description: 'Marketing agencies and platforms for real estate agents compared by what they do, who does the work, and published pricing.',
    url: '/best-marketing-agencies-for-real-estate-agents',
    category: 'Comparison',
  },
  {
    title: 'Best Social Media Marketing Companies for Real Estate Agents',
    description: 'Social media companies for real estate agents compared: templates, automation, and done-for-you teams.',
    url: '/best-social-media-marketing-companies-for-real-estate-agents',
    category: 'Comparison',
  },
  {
    title: 'Best AEO Companies for Real Estate Agents',
    description: 'Who offers AI search optimization (AEO and GEO) to real estate agents, and in what form.',
    url: '/best-aeo-companies-for-real-estate-agents',
    category: 'Comparison',
  },
  {
    title: 'Lead Generation for Real Estate Agents',
    description: 'Practical lead generation systems for real estate agents combining social content, paid ads, and CRM follow-up.',
    url: '/lead-generation-for-real-estate-agents',
    category: 'Real Estate Guide',
  },
  {
    title: 'PPC Digital Marketing Agency Guide',
    description: 'How paid search and paid social campaigns work together to generate predictable buyer and client conversations.',
    url: '/ppc-digital-marketing-agency',
    category: 'Paid Media Guide',
  },
];

export default function ArticlesPage() {
  const collectionSchema = generateCollectionPageSchema({
    name: TITLE,
    description: DESCRIPTION,
    url: '/articles',
    items: articles.map((article) => ({
      name: article.title,
      url: article.url,
      description: article.description,
      type: 'Article',
    })),
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Articles & Guides', url: '/articles' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: getStructuredDataScript(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: getStructuredDataScript(breadcrumbSchema) }}
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <Link href="/" className="relative h-10 w-56">
              <Image
                src="/OWN IT SOCIAL.png"
                alt="Own It Social"
                fill
                className="object-contain object-left"
                priority
              />
            </Link>
            <Link
              href="/#contact"
              className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold text-sm hover:shadow-lg hover:scale-105 transition-all duration-200 rounded-full"
            >
              Get Free Consultation
            </Link>
          </div>
        </header>

        <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
              📚 Marketing Resources &amp; Guides
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6">
              <span className="text-black">Marketing Agency</span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Resources &amp; Guides
              </span>
            </h1>
            <p className="text-xl mb-8 text-gray-700 leading-relaxed">
              Comparisons and practical guides to help you find the perfect marketing agency for your business.
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <h2 className="sr-only">All Marketing Guides and Comparisons</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link
              key={article.url}
              href={article.url}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:border-purple-500 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold mb-2">
                  {article.category}
                </span>
              </div>

              <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                {article.title}
              </h3>

              <p className="text-gray-600 mb-4 leading-relaxed">
                {article.description}
              </p>

              <div className="flex items-center text-purple-600 font-semibold group-hover:gap-2 transition-all">
                Read Article
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Get a free strategy session with Own It Social and see if we&apos;re the right fit for your business
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center px-8 py-4 bg-white text-purple-600 font-bold hover:shadow-xl hover:scale-105 transition-all duration-200 rounded-full"
          >
            Book Free Consultation
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
        </section>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div className="md:col-span-2">
                <div className="font-black text-2xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
                  OWN IT SOCIAL
                </div>
                <p className="text-gray-500 mb-4">
                  Full-service marketing agency specializing in mortgage, real estate, and insurance marketing.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Services</h4>
                <ul className="space-y-2">
                  <li><Link href="/loan-officer-marketing" className="hover:text-white transition">Loan Officer Marketing</Link></li>
                  <li><Link href="/real-estate-marketing" className="hover:text-white transition">Real Estate Marketing</Link></li>
                  <li><Link href="/insurance-agents" className="hover:text-white transition">Insurance Agent Marketing</Link></li>
                  <li><Link href="/#contact" className="hover:text-white transition">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Resources</h4>
                <ul className="space-y-2">
                  <li><Link href="/articles" className="hover:text-white transition">Articles</Link></li>
                  <li><Link href="/loan-officer-marketing-agencies" className="hover:text-white transition">Loan Officer Agency Guide</Link></li>
                  <li><Link href="/insurance-agent-marketing-agencies" className="hover:text-white transition">Insurance Agency Guide</Link></li>
                  <li><Link href="/ai-search-optimization" className="hover:text-white transition">AI Search Optimization</Link></li>
                </ul>
              </div>
            </div>
            <div className="text-center text-sm border-t border-gray-800 pt-8">
              <p>© 2026 OwnItSocial.com | All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
