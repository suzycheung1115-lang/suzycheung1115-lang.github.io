import { photos as ph } from './photos';
import type { Project } from './types';

/**
 * All projects, in the order they appear in Selected Works. The first one is
 * the large featured card. Give a project a `page` and it gets its own page at
 * /works/<slug>/; without one it appears in the grid only.
 */
export const projects: Project[] = [
  {
    slug: 'sage-and-sky',
    name: 'Sage & Sky',
    city: 'Cupertino',
    scope: 'Remodel & Addition',
    category: 'Residential',
    year: '2026',
    cover: ph.sageSkyHero,
    page: {
      tagline: 'Warm wood, sky & garden light',
      hero: ph.sageSkyHero,
      sections: [
        {
          type: 'collage',
          marks: { topLeft: 'Selected Works', topRight: 'Residential · 2026', signature: 'Sage & Sky' },
          height: 760,
          items: [
            { kind: 'photo', photo: ph.walnut, x: 112, y: 112, w: 210, h: 210 },
            { kind: 'photo', photo: ph.sageSkyIsland, x: 212, y: 178, w: 220, h: 264 },
            {
              kind: 'text',
              x: 112, y: 500, w: 380,
              heading: 'Form and Warmth',
              body: [
                'The remodel and addition give the kitchen a long stone island under a plaster range hood, with warm walnut cabinetry, a blue vertical-tile backsplash and windows onto the trees.',
                'The new primary bath carries the same calm into sage-green tile, a freestanding tub, an arched walk-in shower and brushed-brass fixtures.',
              ],
            },
            { kind: 'photo', photo: ph.sageSkyShower, x: 600, y: 0, w: 230, h: 300 },
            { kind: 'photo', photo: ph.sageSkyKitchen, x: 560, y: 318, w: 360, h: 270 },
            { kind: 'photo', photo: ph.sageSkySecondBath, x: 880, y: 150, w: 250, h: 330 },
            { kind: 'photo', photo: ph.sageTile, x: 1030, y: 430, w: 150, h: 150 },
            { kind: 'photo', photo: ph.brass, x: 760, y: 610, w: 150, h: 150 },
          ],
        },
        {
          type: 'palette',
          marks: { topLeft: 'Colour', topRight: 'Drawn from the rooms', signature: 'Sage & Sky' },
          heading: 'Palette',
          intro: 'Five tones taken from the photographs',
          swatches: [
            { name: 'Walnut', hex: '#7E4A2E' },
            { name: 'Sky Tile', hex: '#6F8FA0' },
            { name: 'Sage', hex: '#9CA781' },
            { name: 'Brass', hex: '#B38F4A' },
            { name: 'Plaster', hex: '#E4DCD3' },
          ],
          photo: { ...ph.sageSkyPrimaryBath, alt: 'Primary bath in sage tile, walnut and brass' },
        },
        {
          type: 'materials',
          marks: { topLeft: 'Interior Design', topRight: 'Materials', signature: 'Sage & Sky' },
          heading: 'Material Board',
          intro: 'Surfaces sampled from the finished rooms',
          items: [
            { name: 'Walnut veneer', note: 'Book-matched walnut runs floor to ceiling, with long brass pulls.', photo: ph.walnut },
            { name: 'Sage handmade tile', note: 'Glazed vertical tile with soft, uneven edges for the primary bath.', photo: ph.sageTile },
            { name: 'Sky-blue glazed tile', note: 'A vertical stack-bond backsplash that echoes the sky beyond the window.', photo: ph.skyTile },
            { name: 'Brushed brass', note: 'Fixtures, pulls and pendants in one warm, satin finish.', photo: ph.brass },
            { name: 'Honed quartzite', note: 'A long island top with pale, caramel veining.', photo: ph.quartzite },
            { name: 'Lime plaster', note: 'A softly rounded range hood finished by hand.', photo: ph.plaster },
          ],
        },
        {
          type: 'details',
          marks: { topLeft: 'Interior Design', topRight: 'Details', signature: 'Sage & Sky' },
          heading: 'Concept',
          intro: 'The small moments that hold the rooms together',
          feature: ph.sageSkyPrimaryBath,
          items: [
            { caption: 'Linen stools at the island', photo: ph.sageSkyIsland },
            { caption: 'Walnut pendant, plaster hood', photo: ph.sageSkyPendant },
            { caption: 'A lit niche in sage tile', photo: ph.sageSkyNiche },
            { caption: 'Brass against glazed tile', photo: ph.sageSkyBrassTile },
            { caption: 'Arched mirror, glass sconces', photo: ph.sageSkyMirror },
            { caption: 'Tub, towel and walnut stool', photo: ph.sageSkyTub },
          ],
        },
        {
          type: 'collage',
          marks: { topLeft: 'Interior Design', topRight: 'Second Bath', signature: 'Sage & Sky' },
          height: 700,
          items: [
            { kind: 'text', x: 112, y: 112, w: 340, heading: 'Design Selections', body: ['Oak, sage and stone'], size: 'small' },
            { kind: 'photo', photo: ph.whiteOak, x: 150, y: 230, w: 150, h: 190 },
            { kind: 'photo', photo: ph.porcelain, x: 260, y: 200, w: 120, h: 150 },
            { kind: 'photo', photo: ph.sageTile, x: 230, y: 360, w: 120, h: 120 },
            { kind: 'photo', photo: ph.plaster, x: 470, y: 210, w: 140, h: 110 },
            { kind: 'photo', photo: ph.brass, x: 470, y: 340, w: 90, h: 90 },
            {
              kind: 'text', x: 112, y: 540, w: 380,
              body: ['A floating white-oak vanity under an arched, backlit mirror; sage tile to dado height and a frameless shower finished in brushed brass.'],
            },
            { kind: 'photo', photo: ph.sageSkySecondBath, x: 810, y: 72, w: 430, h: 560 },
          ],
        },
      ],
    },
  },
  { slug: 'garden-light', name: 'Garden Light', city: 'San Jose', scope: 'Addition & Remodel', category: 'Residential', year: '2026', cover: ph.gardenLightLiving },
  { slug: 'charcoal-and-brass', name: 'Charcoal & Brass', city: 'San Mateo', scope: 'Remodel', category: 'Residential', year: '2026', cover: ph.charcoalBrassKitchen },
  { slug: 'modern-classic', name: 'Modern Classic', city: 'San Jose', scope: 'Remodel', category: 'Residential', year: '2026', cover: ph.modernClassicDining },
  { slug: 'sunny-side', name: 'Sunny Side', city: 'Santa Barbara', scope: 'Restaurant', category: 'Commercial', year: '2026', cover: ph.sunnySide },
  { slug: 'warm-shadow', name: 'Warm Shadow', city: 'Santa Clara', scope: 'Office', category: 'Commercial', year: '2026', cover: ph.warmShadow },
  { slug: 'soft-light', name: 'Soft Light', city: 'Menlo Park', scope: 'Addition', category: 'Residential', year: '2026', cover: ph.softLight },
];

export const projectsWithPages = () => projects.filter((p) => p.page);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The next project that has its own page, wrapping around. */
export const nextProject = (slug: string) => {
  const withPages = projectsWithPages();
  if (withPages.length < 2) return undefined;
  const i = withPages.findIndex((p) => p.slug === slug);
  return withPages[(i + 1) % withPages.length];
};

export const projectHref = (p: Project) => (p.page ? `/works/${p.slug}/` : undefined);

/** "City · Scope", leaving out whatever isn't known yet. */
export const projectMeta = (p: Project, sep = ' · ') => [p.city, p.scope].filter(Boolean).join(sep);
