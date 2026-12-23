import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export const dynamic = 'force-static';

/** Search and AI assistants that may read the site, named so the welcome is
 *  explicit. The review page (/library/) stays out of search. */
const crawlers = [
  'Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'CCBot',
];

/** /robots.txt: the whole site may be indexed; points to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: crawlers, allow: '/', disallow: '/library/' },
      { userAgent: '*', allow: '/', disallow: '/library/' },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
