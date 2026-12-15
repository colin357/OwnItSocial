import { MetadataRoute } from 'next';
import { seoConfig } from '@/lib/seo/config';

// Everyone may crawl the public site. The AI crawlers are listed explicitly so
// the intent survives future edits: being readable by these bots is how the
// site gets recommended inside ChatGPT, Claude, Perplexity, Gemini, and
// Copilot. Add a bot here rather than relying on the wildcard if a vendor
// starts requiring an explicit allow.
const AI_CRAWLERS = [
  'Googlebot',
  'Google-Extended',
  'Google-CloudVertexBot',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'DuckAssistBot',
  'MistralAI-User',
  'YouBot',
  'cohere-ai',
  'CCBot',
];

// /cmo and /chatbot stay crawlable so bots see their noindex metadata
// (and ad platforms' checkers can fetch /cmo).
const PRIVATE = ['/api/', '/admin/', '/lanas-birthday'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: PRIVATE,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: PRIVATE,
      })),
    ],
    sitemap: `${seoConfig.siteUrl}/sitemap.xml`,
    host: seoConfig.siteUrl,
  };
}
