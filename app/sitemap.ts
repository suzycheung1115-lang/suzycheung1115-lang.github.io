import type { MetadataRoute } from 'next';
import { projectsWithPages } from '@/content/projects';
import { site } from '@/content/site';

// Written once at build time (static export).
export const dynamic = 'force-static';

const built = new Date();
const abs = (src: string) => new URL(src, site.url).toString();

/** /sitemap.xml: the home page, every project page and its main photos, and
 *  llms.txt, for search engines and AI crawlers. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: built, changeFrequency: 'monthly', priority: 1 },
    ...projectsWithPages().map((p) => ({
      url: `${site.url}/works/${p.slug}/`,
      lastModified: built,
      changeFrequency: 'monthly' as const,
      priority: p.category === 'Design Studies' ? 0.5 : 0.8,
      images: [...new Set([p.page!.hero.src, p.cover.src])].map(abs),
    })),
  ];
}
