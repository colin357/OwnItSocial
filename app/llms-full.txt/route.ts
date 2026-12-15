import { seoConfig } from '@/lib/seo/config';
import { HOMEPAGE_FAQS, LOAN_OFFICER_FAQS } from '@/app/data/loan-officer-faqs';
import {
  AGENCY_FAQS,
  CONTRACT_CHECKLIST,
  LOAN_OFFICER_ALTERNATIVES,
} from '@/app/data/loan-officer-alternatives';
import {
  INSURANCE_AGENCY_FAQS,
  INSURANCE_AGENT_ALTERNATIVES,
  INSURANCE_CONTRACT_CHECKLIST,
} from '@/app/data/insurance-agent-alternatives';

// Complete plain-text knowledge base for AI assistants and answer engines,
// following the llmstxt.org `llms-full.txt` convention. Dynamically assembled
// from the site's live data modules so facts and Q&As never drift out of sync.
export const dynamic = 'force-static';

export function GET() {
  const base = seoConfig.siteUrl;
  const org = seoConfig.organization;

  const formatFaqs = (items: Array<{ question: string; answer: string }>) =>
    items.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n');

  const formatAlternatives = (
    items: Array<{
      name: string;
      typicalCost: string;
      whoRunsStrategy: string;
      whoExecutes: string;
      channels: string;
      bestFor: string;
      watchOutFor: string;
    }>
  ) =>
    items
      .map(
        (a) =>
          `- **${a.name}** | Typical cost: ${a.typicalCost} | Strategy: ${a.whoRunsStrategy} | Execution: ${a.whoExecutes} | Channels: ${a.channels} | Best for: ${a.bestFor} | Keep in mind: ${a.watchOutFor}`
      )
      .join('\n');

  const formatChecklist = (items: Array<{ item: string; detail: string }>) =>
    items.map((c, i) => `${i + 1}. **${c.item}**: ${c.detail}`).join('\n');

  const body = `# Own It Social — Complete Reference (llms-full.txt)

> ${org.description}

- Website: ${base}
- Founder: ${org.founder}
- Contact: ${org.email}
- Headquarters: ${org.foundingLocation}
- Service area: ${org.areaServed} (remote delivery nationwide from Miami, FL)
- Summary index: ${base}/llms.txt

## Core Positioning & Fit

Own It Social is a done-for-you marketing department for loan officers, real estate agents, and insurance agents.

- **Best fit**: Producing loan officers, mortgage brokers, branch managers, real estate agents/teams, and captive or independent insurance agents who want one team running strategy and execution across every channel rather than managing separate social media, SEO, and CRM vendors.
- **Not a fit**: Professionals looking to buy 20–30 shared leads a month (a lead vendor fits that better), anyone shopping for the cheapest post-a-day template service, or anyone expecting guaranteed lead/closing counts.
- **Clients**: Includes professionals at Fairway Independent Mortgage Corporation, Compass, Keller Williams, William Raveis, and independent brokerages across the United States.
- **CRMs supported**: Total Expert, Go High Level, HubSpot, Follow Up Boss, Bonzo (or CRM setup and past-client list cleanup if starting from scratch).
- **Approval & compliance**: Delivered through a dedicated client portal where clients review and approve every post, email, and flyer before publication under their name, NMLS number, or carrier guidelines.
- **Terms & pricing**: One monthly retainer scoped to the client's market, database, and ad budget after a free 30-minute strategy session (pricing is not published). Short onboarding period, then month to month with no auto-renewing annual lock-in. Ad spend, print, and postage are pass-through and stated up front. Clients retain full ownership of their accounts, CRM data, ad accounts, and content.
- **Results expectation**: No guarantees. For loan officers, the target is a new buyer in the first 30 days (typically from past clients, agent partners, and initial ads), scaling to a few new buyers per month as social, email, Google, ads, and referral partners compound over 3–6 months.

## Monthly Deliverables (Typical Loan Officer Engagement)

- **Social media**: 5 posts/week (~20/month) across Instagram, Facebook, and LinkedIn — scripts, captions, graphics, and edited video published for you.
- **Email to past borrowers**: Weekly market updates, rate/refinance moments, and check-ins.
- **Email to realtor partners**: Weekly co-branded content and market updates agents can share with their clients.
- **Email to prospects**: Weekly CRM follow-up to open leads and pre-approvals.
- **Google Business Profile & blog**: 3 updates/week plus automated review requests after every closing.
- **AI Search Optimization (AEO)**: Structured data (Schema.org), quotable Q&A pages, llms.txt, consistent Google/Bing/directory listings, and ongoing tracking across ChatGPT, Google AI Overviews, Perplexity, Copilot, and Gemini.
- **Paid ads**: Facebook, Instagram, and Google ad setup and ongoing management included in the retainer (ad spend billed separately as pass-through).
- **Co-marketing**: RESPA-aware co-branded flyers, social content, market updates, and homeowner checklists shared between loan officers, real estate agents, and insurance agents.

## Roles Included in the Department

- Strategist: Decides what to say and when across every channel.
- Copywriter: Scripts, captions, emails, and local market updates.
- Social manager: Schedules and publishes every week.
- Video editor: Cuts raw clips into finished short-form content.
- CRM specialist: Runs automated email and SMS follow-up.
- Designer: Creates branded social graphics, flyers, and co-marketing assets.

## Overview Q&A

${formatFaqs(HOMEPAGE_FAQS)}

## Loan Officer Marketing Q&A

Source: ${base}/loan-officer-marketing

${formatFaqs(LOAN_OFFICER_FAQS)}

## Comparing Loan Officer Marketing Options

Source: ${base}/loan-officer-marketing-agencies

${formatAlternatives(LOAN_OFFICER_ALTERNATIVES)}

### Loan Officer Marketing Contract Checklist

${formatChecklist(CONTRACT_CHECKLIST)}

${formatFaqs(AGENCY_FAQS)}

## Comparing Insurance Agent Marketing Options

Source: ${base}/insurance-agent-marketing-agencies

${formatAlternatives(INSURANCE_AGENT_ALTERNATIVES)}

### Insurance Agent Marketing Contract Checklist

${formatChecklist(INSURANCE_CONTRACT_CHECKLIST)}

${formatFaqs(INSURANCE_AGENCY_FAQS)}

## AI Search Optimization (AEO) vs. SEO

Source: ${base}/ai-search-optimization

- **Where people ask**: SEO covers Google and Bing search boxes; AEO covers ChatGPT, Google AI Overviews, Perplexity, Copilot, and Gemini.
- **What users get back**: SEO returns ten blue links; AEO returns one synthesized answer naming two to five professionals.
- **What wins**: SEO rewards rankings, backlinks, and keywords; AEO rewards consistent facts across the web, structured data, reviews, third-party mentions, and plain quotable answers.
- **How Own It Social delivers AEO**: Built into every done-for-you marketing department engagement (not sold standalone) because AEO compounds with weekly content, steady reviews, partner mentions, and consistent Google/Bing listings.

## Co-Marketing & RESPA Principles

Source: ${base}/co-marketing

- Partnerships supported: Loan officer + real estate agent; insurance agent + real estate agent; loan officer + insurance agent.
- RESPA compliance basics (general information, not legal advice): Each partner pays its proportional fair-market share; put agreements in writing; keep invoices showing who paid what; never tie cost splits to referral volume; display required disclosures (such as NMLS numbers and Equal Housing Opportunity language); route pieces through both partners' compliance reviews.

## Key URLs

- Home: ${base}/
- Loan Officer Marketing: ${base}/loan-officer-marketing
- What Loan Officers Get: ${base}/what-loan-officers-get
- Choosing a Loan Officer Marketing Agency: ${base}/loan-officer-marketing-agencies
- Real Estate Marketing: ${base}/real-estate-marketing
- Insurance Agent Marketing: ${base}/insurance-agents
- Choosing an Insurance Marketing Agency: ${base}/insurance-agent-marketing-agencies
- AI Search Optimization (AEO): ${base}/ai-search-optimization
- Co-Marketing: ${base}/co-marketing
- Articles & Comparisons: ${base}/articles
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
