import { aboutYan } from './home';
import { projectHref, projectMeta, projects } from './projects';
import { site } from './site';
import type { Project } from './types';

/** Facts for search engines and AI assistants, built only from what the
 *  site already says (site.ts, the About board and the projects). */

export const abs = (path: string) => new URL(path, site.url).toString();

/** Cities the built projects are in, for "areaServed". */
export const cities = [...new Set(projects.filter((p) => p.category !== 'Design Studies' && p.city).map((p) => p.city))];

export const personId = `${site.url}/#yan`;
export const businessId = `${site.url}/#studio`;

export const person = {
  '@type': 'Person',
  '@id': personId,
  name: aboutYan.name,
  jobTitle: 'Architectural and Interior Designer',
  description: aboutYan.body,
  image: abs(aboutYan.photo.src),
  url: site.url,
  address: { '@type': 'PostalAddress', addressRegion: 'CA', addressCountry: 'US' },
  workLocation: { '@type': 'Place', name: site.region },
  alumniOf: aboutYan.facts
    .filter((f) => /university/i.test(f.value))
    .map((f) => ({ '@type': 'CollegeOrUniversity', name: f.value })),
  hasCredential: aboutYan.facts
    .filter((f) => !/university/i.test(f.value))
    .map((f) => ({ '@type': 'EducationalOccupationalCredential', name: f.label })),
  knowsAbout: ['Interior design', 'Architectural design', 'Residential remodels', 'Home additions', 'Kitchen and bath design', 'Commercial interiors', 'Permit drawings', 'Material and colour palettes'],
  sameAs: site.social.map((s) => s.href),
};

export const business = {
  '@type': 'ProfessionalService',
  '@id': businessId,
  name: site.title,
  description: site.description,
  url: site.url,
  image: abs(projects[0].cover.src),
  founder: { '@id': personId },
  areaServed: [{ '@type': 'Place', name: site.region }, ...cities.map((c) => ({ '@type': 'City', name: `${c}, CA` }))],
  address: { '@type': 'PostalAddress', addressRegion: 'CA', addressCountry: 'US' },
  serviceType: ['Interior design', 'Architectural design', 'Residential remodel and addition design', 'Commercial interior design'],
  sameAs: site.social.map((s) => s.href),
};

export const websiteLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.title, description: site.description, inLanguage: 'en', publisher: { '@id': businessId } },
    person,
    business,
  ],
};

/** One sentence that describes a project in plain words. */
export function projectDescription(p: Project) {
  const where = p.city ? ` in ${p.city}, California` : '';
  const kind = p.category === 'Design Studies' ? 'concept design study' : `${p.category.toLowerCase()} ${p.scope.toLowerCase()}`;
  return `${p.name} is a ${kind}${where} (${p.year}) from the portfolio of Yan, an architectural and interior designer in the San Francisco Bay Area.${p.summary ? ` ${p.summary}` : ''}`;
}

export function projectLd(p: Project) {
  const url = abs(projectHref(p) ?? '/');
  const photos = p.page ? [p.page.hero, p.cover] : [p.cover];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        name: p.name,
        url,
        description: projectDescription(p),
        genre: p.category === 'Design Studies' ? 'Architecture concept design' : `${p.category} interior and architectural design`,
        keywords: [p.category, p.scope, p.city, 'interior design', 'Bay Area'].filter(Boolean).join(', '),
        dateCreated: p.year,
        image: [...new Set(photos.map((ph) => abs(ph.src)))],
        ...(p.city ? { locationCreated: { '@type': 'Place', name: `${p.city}, California` } } : {}),
        creator: { '@id': personId },
        isPartOf: { '@id': `${site.url}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
          { '@type': 'ListItem', position: 2, name: 'Selected Works', item: abs('/#work') },
          { '@type': 'ListItem', position: 3, name: p.name, item: url },
        ],
      },
    ],
  };
}

/** The home page's project list, in the order the site shows it. */
export function worksLd() {
  const listed = projects.filter((p) => p.listed !== false && projectHref(p));
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${site.url}/#works`,
    url: site.url,
    name: `${site.title} — Selected Works`,
    about: { '@id': businessId },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: listed.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: abs(projectHref(p)!),
        name: `${p.name} — ${[projectMeta(p), p.year].filter(Boolean).join(', ')}`,
      })),
    },
  };
}
