import type { MetadataRoute } from 'next';
import { projectsWithPages } from '@/content/projects';
import { site } from '@/content/site';

// Written once at build time (static export).
export const dynamic = 'force-static';

/** /sitemap.xml: the home page and every project page, for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: 'monthly', priority: 1 },
    ...projectsWithPages().map((p) => ({
      url: `${site.url}/works/${p.slug}/`,
      changeFrequency: 'monthly' as const,
      priority: p.category === 'Design Studies' ? 0.5 : 0.8,
    })),
  ];
}
