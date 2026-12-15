import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Retired pages. Permanent redirects keep their links and rankings pointed
  // somewhere useful.
  async redirects() {
    return [
      { source: '/top-marketing-agencies', destination: '/articles', permanent: true },
      // Retired industry x city pages
      { source: '/loan-officer-marketing/:city', destination: '/loan-officer-marketing', permanent: true },
      { source: '/real-estate-marketing/:city', destination: '/real-estate-marketing', permanent: true },
      { source: '/locations', destination: '/', permanent: true },
      // Retired general city and local SEO pages
      { source: '/best-marketing-agencies-miami', destination: '/articles', permanent: true },
      { source: '/best-marketing-agencies-tampa', destination: '/articles', permanent: true },
      { source: '/best-marketing-agencies-sarasota', destination: '/articles', permanent: true },
      { source: '/best-marketing-agencies-naples', destination: '/articles', permanent: true },
      { source: '/best-marketing-agencies-chicago', destination: '/articles', permanent: true },
      { source: '/best-marketing-agencies-new-york', destination: '/articles', permanent: true },
      { source: '/best-marketing-agencies-los-angeles', destination: '/articles', permanent: true },
      { source: '/best-marketing-agencies-dallas', destination: '/articles', permanent: true },
      { source: '/marketing-agency-miami', destination: '/articles', permanent: true },
      { source: '/digital-marketing-miami', destination: '/articles', permanent: true },
      { source: '/seo-optimization-miami-fl', destination: '/articles', permanent: true },
      { source: '/orlando-seo-company', destination: '/articles', permanent: true },
      { source: '/social-media-marketing-dallas-tx', destination: '/articles', permanent: true },
      { source: '/social-media-marketing-agency-near-me', destination: '/articles', permanent: true },
    ];
  },
  images: {
    unoptimized: process.env.NODE_ENV === 'development',
    remotePatterns: [],
  },
};

export default nextConfig;
