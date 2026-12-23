import { aboutYan } from '@/content/home';
import { projectHref, projectMeta, projects } from '@/content/projects';
import { cities } from '@/content/seo';
import { site } from '@/content/site';
import type { Project } from '@/content/types';

// Written once at build time (static export).
export const dynamic = 'force-static';

const abs = (path: string) => new URL(path, site.url).toString();

function line(p: Project) {
  const href = projectHref(p);
  const meta = [projectMeta(p, ', '), p.year].filter(Boolean).join(', ');
  return href ? `- [${p.name}](${abs(href)}): ${meta}.${p.summary ? ` ${p.summary}` : ''}` : `- ${p.name}: ${meta}.${p.summary ? ` ${p.summary}` : ''}`;
}

const group = (title: string, list: Project[]) => (list.length ? [`## ${title}`, '', ...list.map(line), ''] : []);

/** /llms.txt: a plain-text summary of the site for AI assistants
 *  (llmstxt.org), built from the same content as the pages. */
export function GET() {
  const listed = projects.filter((p) => p.listed !== false);
  const body = [
    `# ${site.title}`,
    '',
    `> ${site.description}`,
    '',
    `${aboutYan.body} Project locations include ${cities.join(', ')}.`,
    '',
    '## About Yan',
    '',
    ...aboutYan.facts.map((f) => `- ${f.label}: ${f.value}`),
    `- Instagram and contact: ${site.social.map((s) => `${s.label} (${s.href})`).join('; ')}`,
    `- Website: ${site.url}`,
    '',
    ...group('Residential projects', listed.filter((p) => p.category === 'Residential')),
    ...group('Commercial projects', listed.filter((p) => p.category === 'Commercial')),
    ...group('Design studies (concept architecture)', listed.filter((p) => p.category === 'Design Studies')),
    '## Optional',
    '',
    `- [Sitemap](${abs('/sitemap.xml')})`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
