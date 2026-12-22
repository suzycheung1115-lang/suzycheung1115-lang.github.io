import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import Board, { BoardIntro } from '@/components/Board';
import Collage from '@/components/Collage';
import Cover from '@/components/Cover';
import HeroImage from '@/components/HeroImage';
import { DetailGrid, MaterialCollage, MaterialList, SampleRow } from '@/components/Materials';
import { PaletteSection } from '@/components/Palettes';
import Photo from '@/components/Photo';
import ProjectNav from '@/components/ProjectNav';
import { Overview, Room, Scatter } from '@/components/ProjectStory';
import ProjectSections from '@/components/ProjectSections';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import Spread from '@/components/Spread';
import WorksGrid from '@/components/WorksGrid';
import { toneVars } from '@/components/tones';
import { about, spreads } from '@/content/home';
import { photos as ph } from '@/content/photos';
import { nextProject, projectMeta, projects } from '@/content/projects';
import type { CollageItem, PaletteDisplay, PaletteStyle, Project, Section, ThemeName } from '@/content/types';
import homeStyles from '../page.module.css';
import workStyles from '../works/[slug]/page.module.css';
import styles from './page.module.css';

/**
 * Component library: every building block and its variants, rendered with
 * the site's own content. Not linked from the navigation and kept out of
 * search engines; open it at /library/.
 */
export const metadata: Metadata = {
  title: 'Component Library',
  description: 'Every component on the site and its variants, for review.',
  robots: { index: false, follow: false },
};

const REPO = 'https://github.com/suzycheung1115-lang/suzycheung1115-lang.github.io/blob/main';

/* ---------------------------------------------------------------- data -- */

type Variant = { label: string; note?: string; project?: Project; node: ReactNode };
type Entry = {
  id: string;
  name: string;
  file: string;
  about: string;
  props: string[];
  usedIn: string[];
  variants: Variant[];
};
type Group = { id: string; title: string; entries: Entry[] };

type Of<T extends Section['type']> = Extract<Section, { type: T }>;

// Built work only: the Design Studies pages are whole portfolio sheets, not editorial boards
const withPages = projects.filter((p) => p.page && p.category !== 'Design Studies');
const sections = withPages.flatMap((p) => p.page!.sections.map((s) => ({ project: p, s })));

/** The first section matching `pred`, with its project. */
function find<T extends Section['type']>(type: T, pred: (s: Of<T>) => boolean = () => true) {
  const hit = sections.find(({ s }) => s.type === type && pred(s as Of<T>));
  return hit ? { project: hit.project, s: hit.s as Of<T> } : undefined;
}

/** Names of the projects with a section matching `pred`. */
function usedBy<T extends Section['type']>(type: T, pred: (s: Of<T>) => boolean = () => true) {
  return [...new Set(sections.filter(({ s }) => s.type === type && pred(s as Of<T>)).map(({ project }) => project.name))];
}

const coverOf = (v: 'over' | 'behind' | 'split' | 'tall') => withPages.find((p) => p.page!.cover === v);

function coverDemo(p: Project | undefined, v: 'over' | 'behind' | 'split' | 'tall'): Variant[] {
  if (!p) return [];
  return [
    {
      label: v,
      note: `${p.name}`,
      project: p,
      node: (
        <Cover name={p.name} photo={p.page!.hero} variant={v} meta={projectMeta(p)} year={p.year} category={p.category} tagline={p.page!.tagline} />
      ),
    },
  ];
}

const opt = <T,>(x: T | undefined | false, f: (x: T) => Variant): Variant[] => (x ? [f(x)] : []);

const sageSky = withPages.find((p) => p.slug === 'sage-and-sky') ?? withPages[0];

/* Tokens and themes are read from globals.css at build time, so this page
   follows whatever the stylesheet holds. */
const css = fs.readFileSync(path.join(process.cwd(), 'app', 'globals.css'), 'utf8');
const rootBlock = css.match(/:root\s*{([^}]*)}/)?.[1] ?? '';
const tokens = [...rootBlock.matchAll(/(--[\w-]+)\s*:\s*([^;]+);(?:\s*\/\*\s*([^*]*?)\s*\*\/)?/g)]
  .map(([, name, value, comment]) => ({ name, value: value.trim(), comment }))
  .filter((t) => /^(#|rgb|hsl|oklch|color-mix)/i.test(t.value) || /^var\(--/.test(t.value))
  // The current-theme slots change with every .theme-* class; shown under Themes instead
  .filter((t) => !/^--(surface|on-surface|rule)$|^--on-surface-/.test(t.name));
// Each theme's own rule (".theme-x {" at the start of a line), in stylesheet order
const themes = [...new Set([...css.matchAll(/^\.theme-([\w-]+)\s*\{/gm)].map((m) => m[1]))];
// globals.css and the README point to docs/themes.md for the theme rules
const themesDoc = fs.existsSync(path.join(process.cwd(), 'docs', 'themes.md')) || /docs\/themes\.md/.test(css);

const aboutPanel = about.items.find((i): i is Extract<CollageItem, { kind: 'panel' }> => i.kind === 'panel');

const typeStyles = [
  { cls: 't-label', use: 'Corner marks, nav links, captions', sample: 'Selected Works · Residential · 2026' },
  { cls: 't-note', use: 'Signatures, sub-captions, footnotes', sample: 'Surfaces sampled from the finished rooms' },
  { cls: 't-title', use: 'Spaced section titles', sample: 'Material Board' },
  { cls: 't-body', use: 'Body copy', sample: aboutPanel?.body ?? '' },
  { cls: 't-mark', use: 'The YAN wordmark in header and footer', sample: 'YAN' },
];


/* ------------------------------------------------------------ palettes -- */

/** Every palette display (components/Palettes.tsx), its variants, and the
 *  project drawn when no page uses a variant yet. */
const PALETTES: { style: PaletteStyle; name: string; file: string; about: string; variants?: string[]; fallback: string }[] = [
  { style: 'chips', name: 'Palette', file: 'components/Materials.tsx', about: 'Colour cards beside the photo they were drawn from, an accent square over its corner. The default.', fallback: 'garden-light' },
  { style: 'field', name: 'PaletteField', file: 'components/Materials.tsx', about: 'A compact row of colour cards inside the board margins, widest first, numbered and named inside each card in ink or paper by contrast. Stacks as slim rows on phones.', fallback: 'cocoa-lounge' },
  { style: 'overlay', name: 'PaletteOverlay', file: 'components/Palettes.tsx', about: 'Colour cards over the full-bleed photo, name in spaced caps and hex in italic, each in ink or paper by contrast. A column on the left, right or centre, or a staggered cascade.', variants: ['left', 'right', 'centre', 'cascade'], fallback: 'quiet-drape' },
  { style: 'dots', name: 'PaletteDots', file: 'components/Palettes.tsx', about: "A centred row of circles on a ground of one of the project's own colours (`ground`, default the darkest), hex and name beneath each (`row`), or one small row of circles laid over the project photo with a numbered legend beneath (`photo`).", variants: ['row', 'photo'], fallback: 'quiet-walnut' },
  { style: 'strips', name: 'PaletteStrips', file: 'components/Palettes.tsx', about: "Tall strips side by side above a concept paragraph (`text`, else the page's opening lede) and a numbered legend. Flat colours, or the page's material crops alternating with its colours.", variants: ['flat', 'material'], fallback: 'soft-light' },
  { style: 'tags', name: 'PaletteTags', file: 'components/Palettes.tsx', about: 'Paint-chip hang tags: a punched hole, number, colour square, name and hex, in a row on the ground.', variants: ['grid'], fallback: 'soft-glow' },
  { style: 'proportion', name: 'PaletteProportion', file: 'components/Palettes.tsx', about: "One bar, each colour as wide as its share of the rooms (`swatch.share`, else most-used first), names in step beneath.", fallback: 'clean-lines' },
  { style: 'index', name: 'PaletteIndex', file: 'components/Palettes.tsx', about: "A numbered colour index: large numerals in the project's deep tone, a colour bar, name, hex and note.", fallback: 'modern-classic' },
  { style: 'column', name: 'PaletteColumn', file: 'components/Palettes.tsx', about: 'A column of colour blocks, sized by share, beside a tall photo. `flip` puts the photo on the right.', variants: ['plain', 'flip'], fallback: 'stone-and-water' },
];
const DEFAULT_VARIANT: Partial<Record<PaletteStyle, string>> = { overlay: 'left', dots: 'row', strips: 'flat', tags: 'grid' };

/** 'style/variant' of a palette section, with defaults filled in. */
const key = (s: PaletteDisplay) => {
  const style = s.style ?? 'chips';
  if (s.style === 'column') return `column/${s.flip ? 'flip' : 'plain'}`;
  return `${style}/${('variant' in s && s.variant) || DEFAULT_VARIANT[style] || ''}`;
};

/** A project's palette section, its material samples and its lede. */
function paletteOf(p: Project) {
  const ss = p.page!.sections;
  const s = ss.find((x): x is Of<'palette'> => x.type === 'palette')!;
  return {
    s,
    props: {
      marks: s.marks,
      heading: s.heading,
      intro: s.intro,
      swatches: s.swatches,
      photo: s.photo,
      materials: ss.find((x): x is Of<'materials'> => x.type === 'materials')?.items,
      text: ss.find((x): x is Of<'overview'> => x.type === 'overview')?.lede,
    },
  };
}

function paletteEntries(): Entry[] {
  return PALETTES.map((d) => {
    const variants = d.variants ?? [undefined];
    return {
      id: `palette-${d.style}`,
      name: d.name,
      file: d.file,
      about: `${d.about} A palette section with style '${d.style}'.`,
      props: ['marks', 'heading', 'intro', 'swatches { name, hex, note?, share? }[]', 'photo', 'materials', 'text', ...(d.variants ? ['variant'] : []), ...(d.style === 'dots' ? ['ground'] : []), ...(d.style === 'column' ? ['flip'] : [])],
      usedIn: variants.map((v) => {
        const names = usedBy('palette', (s) => key(s) === `${d.style}/${v ?? ''}`);
        return v ? `${v}: ${names.join(', ') || 'not used yet'}` : names.join(', ') || 'Not used yet';
      }),
      variants: variants.map((v): Variant => {
        const k = `${d.style}/${v ?? ''}`;
        const user = withPages.find((p) => key(paletteOf(p).s) === k);
        const project = user ?? withPages.find((p) => p.slug === d.fallback) ?? withPages[0];
        const { s, props } = paletteOf(project);
        const display = (user ? s : d.style === 'column' ? { style: 'column', flip: v === 'flip' } : { style: d.style, variant: v }) as PaletteDisplay;
        return {
          label: v ?? d.style,
          note: user ? project.name : `${project.name} (demo; not on its page)`,
          project,
          node: <PaletteSection display={display} {...props} />,
        };
      }),
    };
  });
}

/* --------------------------------------------------------------- groups -- */

const roomLeft = find('room', (s) => s.layout === 'left' && s.photos.length > 1);
const roomRight = find('room', (s) => s.layout === 'right');
const roomWide = find('room', (s) => s.layout === 'wide' && /^\d+ — /.test(s.label));
const roomOverlay = find('room', (s) => s.layout === 'overlay');
const roomDrawing = find('room', (s) => !/^\d+ — /.test(s.label));
/** The first project with a board in theme `t`, to show its tones. */
const toned = (t: ThemeName) => sections.find(({ s }) => 'tone' in s && s.tone === t);
const boardDeep = toned('deep');
const boardAccent = toned('accent');

/* The editorial text-and-image boards (components/Editorial.tsx), after
   the studio-website references Suzy shared. Each is shown everywhere it is
   used, drawn through ProjectSections so the project's defaults apply. */
type EditorialType = 'intro' | 'cropped' | 'index' | 'band' | 'split' | 'behind' | 'statement' | 'stacked';
const EDITORIAL: { type: EditorialType; name: string; about: string; props: string[] }[] = [
  { type: 'intro', name: 'StudioIntro', about: 'A studio opening page: a thin index row, a pale field with two small photos and an italic line, a short intro, and the name large at the foot with a meta line.', props: ['name? (project name)', 'text: string | string[]', 'photos: Photo[] (2)', 'meta? (city · scope · year)', 'index?: string[]', 'note?', 'marks?', 'tone?'] },
  { type: 'cropped', name: 'CroppedTitle', about: 'A giant word cut off by the board’s foot, a portrait photo top right and small columns of facts beside it.', props: ['word? (project name)', 'photo', 'facts? (the overview facts)', 'text?', 'kicker?', 'aside?: string[]', 'marks?', 'tone?'] },
  { type: 'index', name: 'IndexGrid', about: 'A numbered index like a calendar page: a giant title, then a ruled grid of numbered cells, some holding a photo with a room name.', props: ['title', 'sub?', 'text?', 'items { label, note?, photo }[] (up to 7; 4 or fewer make one row)', 'marks?', 'tone?'] },
  { type: 'band', name: 'BandDetails', about: 'A wide photo band, then a large two-line headline (second line italic) beside a hairline project-details table.', props: ['photo', 'headline: string[]', 'facts? (the overview facts)', 'text?', 'kicker? (year)', 'index?: string[]', 'marks?', 'tone?'] },
  { type: 'split', name: 'SplitThumbs', about: 'Half and half: a tall photo beside a two-line serif title, a small photo with an upright label and a short caption. The title, caption and main photo (whole, full width) fill one board; the small photo and the extras fill the next, in equal-height rows, or, with big, staggered: two large photos on alternate sides with the small ones beside them.', props: ['photo', 'thumbs?: Photo[] (up to 5, the gallery below)', 'title: string[]', 'inset?', 'text', 'kicker?', 'flip?', 'big?: Photo[] (two photos to enlarge, staggered)', 'marks?', 'tone?'] },
  { type: 'behind', name: 'TitleBehind', about: 'A giant headline with a centred photo laid over its lower third, a short text at left and a list at right.', props: ['word? (project name)', 'photo', 'text', 'list? (material names)', 'kicker?', 'listLabel?', 'marks?', 'tone?'] },
  { type: 'statement', name: 'StatementBlock', about: 'Three parts: a small photo (and facts), a statement with a list, and a full-height block of the project’s colour holding a photo. The block carries no text.', props: ['statement', 'text?', 'photo', 'list? (material names)', 'listLabel?', 'facts?', 'feature', "block?: ThemeName (default 'deep')", 'flip?', 'marks?', 'tone?'] },
  { type: 'stacked', name: 'StackedName', about: 'A giant light serif name stacked over three or four lines with the year, a small inset photo, a note and a short list, beside a tall photo.', props: ['lines? (the name’s words)', 'year? (project year)', 'inset?', 'photo', 'list?', 'note?', 'marks?', 'tone?'] },
];
const editorialEntries: Entry[] = EDITORIAL.map((d) => {
  const hits = sections.filter(({ s }) => s.type === d.type);
  const toneOf = (s: Section) => ('tone' in s && s.tone) || 'paper';
  return {
    id: `editorial-${d.type}`,
    name: d.name,
    file: 'components/Editorial.tsx',
    about: d.about,
    props: [`type: '${d.type}'`, ...d.props],
    usedIn: hits.length ? hits.map(({ project, s }) => `${project.name} (${toneOf(s)})`) : ['not used yet'],
    variants: hits.map(({ project, s }) => ({ label: toneOf(s), note: project.name, project, node: <ProjectSections project={project} sections={[s]} /> })),
  };
});
const scatters = withPages
  .map((p) => ({ project: p, s: p.page!.sections.find((s): s is Of<'scatter'> => s.type === 'scatter') }))
  .filter((x): x is { project: Project; s: Of<'scatter'> } => !!x.s)
  .sort((a, b) => b.s.items.length - a.s.items.length);
/** One scatter board per photo count: each count has its own grid layout. */
const scatterByCount = scatters.filter((x, i) => scatters.findIndex((y) => y.s.items.length === x.s.items.length) === i);
const overview = find('overview');
const collages = sections.filter(({ s }) => s.type === 'collage') as { project: Project; s: Of<'collage'> }[];
const list = find('materials', (s) => (s.style ?? 'list') === 'list');
const mcol = find('materials', (s) => s.style === 'collage' && !s.flip && !!s.concept);
const mflip = find('materials', (s) => s.style === 'collage' && !!s.flip);
const details = find('details');
const nextOf = projects[0] && nextProject(projects[0].slug);

const groups: Group[] = [
  {
    id: 'layout',
    title: 'Layout & chrome',
    entries: [
      {
        id: 'board',
        name: 'Board',
        file: 'components/Board.tsx',
        about: 'The paper panel every section sits on, with labels in its corners.',
        props: ['marks { topLeft, topRight, signature }', "variant: 'padded' | 'flush'", "tone: ThemeName (default 'paper'; see Themes)", 'reveal', 'id'],
        usedIn: ['Every page: wraps every section, spread and cover'],
        variants: [
          { label: 'padded · paper', note: 'Flowing content', node: <Board marks={{ topLeft: 'Top left', topRight: 'Top right', signature: 'Signature' }}><BoardIntro heading="Padded board" intro="104px above, 96px below, the page margin at the sides" /></Board> },
          { label: 'flush', note: 'Children place themselves; no padding', node: <Board variant="flush" marks={{ topLeft: 'Flush', signature: 'Yan' }}><div className={styles.flushFill}><Photo photo={ph.plaster} /></div></Board> },
          ...opt(boardDeep, ({ project }) => ({ label: 'tone · deep', note: `${project.name} tones`, project, node: <Board tone="deep" marks={{ topLeft: 'Deep', topRight: project.name, signature: 'Yan' }}><BoardIntro heading="Deep tone" intro="The project's darkest colour; text follows it" /></Board> })),
          ...opt(boardAccent, ({ project }) => ({ label: 'tone · accent', note: `${project.name} tones`, project, node: <Board tone="accent" marks={{ topLeft: 'Accent', topRight: project.name, signature: 'Yan' }}><BoardIntro heading="Accent tone" intro="The project's brightest colour" /></Board> })),
        ],
      },
      {
        id: 'board-intro',
        name: 'BoardIntro',
        file: 'components/Board.tsx',
        about: 'Centred spaced title and one-line intro at the top of a padded board.',
        props: ['heading', 'intro?'],
        usedIn: ['Selected Works', 'Palette (chips)', 'Material list', 'Details'],
        variants: [
          { label: 'with intro', node: <Board><BoardIntro heading="Selected Works" intro="Fourteen projects, residential and commercial" /></Board> },
          { label: 'heading only', node: <Board><BoardIntro heading="Concept" /></Board> },
        ],
      },
      {
        id: 'site-header',
        name: 'SiteHeader',
        file: 'components/SiteChrome.tsx',
        about: 'Wordmark and main navigation (content/site.ts).',
        props: ['none: reads content/site.ts'],
        usedIn: ['Every page (app/layout.tsx)'],
        variants: [{ label: 'default', node: <div className={styles.chrome}><SiteHeader /></div> }],
      },
      {
        id: 'site-footer',
        name: 'SiteFooter',
        file: 'components/SiteChrome.tsx',
        about: 'Wordmark, social links and the footer note.',
        props: ['none: reads content/site.ts'],
        usedIn: ['Every page (app/layout.tsx)'],
        variants: [{ label: 'default', node: <div className={styles.chrome}><SiteFooter /></div> }],
      },
      {
        id: 'project-nav',
        name: 'ProjectNav',
        file: 'components/ProjectNav.tsx',
        about: 'Back to all works, and on to the next project with a page.',
        props: ['next?: Project'],
        usedIn: ['Every project page, after its sections'],
        variants: [
          ...opt(nextOf, (n) => ({ label: 'with next', note: `Next is ${n.name}`, node: <div className={styles.chrome}><ProjectNav next={n} /></div> })),
          { label: 'without next', note: 'When only one project has a page', node: <div className={styles.chrome}><ProjectNav /></div> },
        ],
      },
      {
        id: 'photo',
        name: 'Photo',
        file: 'components/Photo.tsx',
        about: 'An image from public/img, or a labelled placeholder if the file is missing at build time.',
        props: ['photo { src, alt, position? }', 'className', 'style', 'eager', 'alt'],
        usedIn: ['Every component that shows a picture'],
        variants: [
          {
            label: 'image · placeholder',
            note: 'Left: a real photo. Right: the tile shown when a file isn’t in public/img yet.',
            node: (
              <Board>
                <div className={styles.photoPair}>
                  <figure><Photo photo={ph.sageSkyKitchen} /><figcaption className="t-label">{ph.sageSkyKitchen.src}</figcaption></figure>
                  <figure><Photo photo={{ src: '/img/not-added-yet.jpg', alt: 'Photo not added yet: shown as a placeholder tile' }} /><figcaption className="t-label">/img/not-added-yet.jpg (missing)</figcaption></figure>
                </div>
              </Board>
            ),
          },
        ],
      },
    ],
  },
  {
    id: 'covers',
    title: 'Covers & heroes',
    entries: [
      {
        id: 'cover',
        name: 'Cover',
        file: 'components/Cover.tsx',
        about: "A project page's opening, its name set large against the hero photo. Chosen with page.cover.",
        props: ['name', 'photo', "variant: 'over' | 'behind' | 'split' | 'tall'", 'meta', 'year', 'category', 'tagline?'],
        usedIn: (['over', 'behind', 'split'] as const).map((v) => `${v}: ${withPages.filter((p) => p.page!.cover === v).map((p) => p.name).join(', ') || 'not used yet'}`),
        variants: [...coverDemo(coverOf('over'), 'over'), ...coverDemo(coverOf('behind'), 'behind'), ...coverDemo(coverOf('split'), 'split'), ...coverDemo(coverOf('tall'), 'tall')],
      },
      {
        id: 'hero-image',
        name: 'HeroImage',
        file: 'components/HeroImage.tsx',
        about: 'Full-width framed photo with white type laid over it. Project pages fall back to it when page.cover is left out.',
        props: ['photo', 'top?', 'center?', 'bottomLeft?', 'bottomRight?', "shade: 'flat' | 'edges'", 'height'],
        usedIn: [withPages.filter((p) => !p.page!.cover).map((p) => p.name).join(', ') || 'Not used yet: every project page sets a cover'],
        variants: [
          {
            label: "shade · 'edges'",
            note: `As a project page without a cover would show it (${sageSky.name})`,
            project: sageSky,
            node: (
              <HeroImage
                photo={sageSky.page!.hero}
                height={680}
                shade="edges"
                top={<h2 className={workStyles.name}>{sageSky.name.toUpperCase()}</h2>}
                center={sageSky.page!.tagline ? <p className={workStyles.tagline}>{sageSky.page!.tagline}</p> : undefined}
                bottomLeft={projectMeta(sageSky)}
                bottomRight="Interior Design"
              />
            ),
          },
          {
            label: "shade · 'flat'",
            note: 'Even darkening, with a wordmark in the centre',
            node: (
              <HeroImage
                photo={spreads.cover.kind === 'cover' ? spreads.cover.photo : sageSky.page!.hero}
                height={560}
                top={<span className={`t-label text-light ${homeStyles.kicker}`}>Interior Design Studio</span>}
                center={
                  <>
                    <h2 className={homeStyles.wordmark}>YAN</h2>
                    <p className={homeStyles.tagline}>Spaces, considered.</p>
                  </>
                }
                bottomLeft="San Francisco Bay Area"
                bottomRight="Residential & Commercial"
              />
            ),
          },
        ],
      },
      {
        id: 'works-grid',
        name: 'WorksGrid',
        file: 'components/WorksGrid.tsx',
        about: 'Selected Works: a large card for the first project, square thumbnails for the rest.',
        props: ['projects: Project[]', 'year?'],
        usedIn: ['Home page'],
        variants: [{ label: 'default', note: `${projects.length} projects`, node: <WorksGrid projects={projects} year="2026" /> }],
      },
    ],
  },
  {
    id: 'sections',
    title: 'Project sections',
    entries: [
      {
        id: 'project-sections',
        name: 'ProjectSections',
        file: 'components/ProjectSections.tsx',
        about: "Draws a project's sections list in order, sending each section type to its board. The table shows where every type goes.",
        props: ['project: Project (fills the editorial boards’ defaults)', 'sections: Section[] (content/types.ts)'],
        usedIn: ['Every project page'],
        variants: [{ label: 'dispatch table', node: <DispatchTable /> }],
      },
      {
        id: 'overview',
        name: 'Overview',
        file: 'components/ProjectStory.tsx',
        about: 'Opening board: facts beside a lede and the description.',
        props: ['marks', 'lede', 'body: string[]', 'facts { label, value }[]'],
        usedIn: usedBy('overview'),
        variants: opt(overview, ({ project, s }) => ({ label: 'default', note: project.name, project, node: <Overview marks={s.marks} lede={s.lede} body={s.body} facts={s.facts} /> })),
      },
      {
        id: 'room',
        name: 'Room',
        file: 'components/ProjectStory.tsx',
        about: "One room: a numbered label ('01 — Kitchen' prints as a large numeral) and a caption beside or under its photos.",
        props: ['marks', 'label', 'caption?', 'photos: Photo[]', "layout: 'left' | 'right' | 'wide' | 'overlay'"],
        usedIn: (['left', 'right', 'wide', 'overlay'] as const).map((l) => `${l}: ${usedBy('room', (s) => s.layout === l).join(', ') || 'not used yet'}`),
        variants: [
          ...opt(roomLeft, ({ project, s }) => ({ label: 'left', note: `${project.name}, ${s.label}`, project, node: <Room {...s} /> })),
          ...opt(roomRight, ({ project, s }) => ({ label: 'right', note: `${project.name}, ${s.label}`, project, node: <Room {...s} /> })),
          ...opt(roomWide, ({ project, s }) => ({ label: 'wide', note: `${project.name}, ${s.label}`, project, node: <Room {...s} /> })),
          ...opt(roomOverlay, ({ project, s }) => ({ label: 'overlay', note: `${project.name}, ${s.label}`, project, node: <Room {...s} /> })),
          ...opt(roomDrawing, ({ project, s }) => ({ label: `${s.layout} · plain label`, note: `${project.name}, ${s.label}: a label without a number prints small`, project, node: <Room {...s} /> })),
        ],
      },
      ...editorialEntries,
      {
        id: 'scatter',
        name: 'Scatter',
        file: 'components/ProjectStory.tsx',
        about: 'Several rooms as photos of different sizes on a 12-column grid, with a large heading top left and a short text (up to five photos; one layout per count). The heading and text have their own cells, so no photo ever covers them, and the last photos close the board, so it has no empty foot. Pairs up on phones.',
        props: ['marks', 'heading', 'sub?', 'text: string[]', 'items { label, photo }[]'],
        usedIn: usedBy('scatter'),
        variants: [
          ...scatterByCount.map(({ project, s }) => ({ label: `${s.items.length} photos`, note: project.name, project, node: <Scatter {...s} /> })),
        ],
      },
      {
        id: 'collage',
        name: 'Collage',
        file: 'components/Collage.tsx',
        about: 'Freely placed photos, text, a colour panel and facts, in the canvas’s 1280-wide coordinates. Stacks on phones.',
        props: ['marks?', 'height', "items: photo (overlay?) | text (size: 'small'?) | panel (color?) | facts", 'id?'],
        usedIn: [...usedBy('collage'), 'Home · About'],
        variants: [
          ...collages.map(({ project, s }, i) => ({ label: `photos + text ${i + 1}`, note: `${project.name}, ${s.marks.topRight ?? ''}`, project, node: <Collage marks={s.marks} height={s.height} items={s.items} /> })),
          { label: 'panel + facts', note: 'Home · About', node: <Collage marks={{ topLeft: 'About', topRight: 'Education', signature: 'Yan' }} {...about} /> },
          {
            label: 'overlay word',
            note: 'Item options not used yet, shown with Sage & Sky photos',
            node: (
              <Collage
                marks={{ topLeft: 'Library', topRight: 'Collage options', signature: 'Yan' }}
                height={520}
                items={[
                  { kind: 'photo', photo: ph.sageSkyKitchen, x: 112, y: 80, w: 460, h: 360 },
                  { kind: 'photo', photo: ph.sageSkyPrimaryBath, x: 640, y: 80, w: 300, h: 360, overlay: 'Sage' },
                  { kind: 'text', x: 990, y: 120, w: 220, heading: 'Options', body: ['overlay prints a large word across the photo. Photos never take a paper mat or border.'], size: 'small' },
                ]}
              />
            ),
          },
        ],
      },
    ],
  },
  {
    id: 'materials',
    title: 'Materials & palette',
    entries: [
      ...paletteEntries(),
      {
        id: 'material-list',
        name: 'MaterialList',
        file: 'components/Materials.tsx',
        about: "Two columns of sample strips with a name and a note. A materials section with style 'list' (or no style).",
        props: ['marks', 'heading', 'intro', 'items { name, note?, photo }[]'],
        usedIn: usedBy('materials', (s) => (s.style ?? 'list') === 'list'),
        variants: opt(list, ({ project, s }) => ({ label: 'list', note: project.name, project, node: <MaterialList marks={s.marks} heading={s.heading} intro={s.intro} items={s.items} /> })),
      },
      {
        id: 'material-collage',
        name: 'MaterialCollage',
        file: 'components/Materials.tsx',
        about: "Numbered samples overlapping beside a concept photo, with a legend. A materials section with style 'collage'.",
        props: ['marks', 'heading', 'intro', 'items', 'concept?: Photo', 'flip?'],
        usedIn: [
          `concept: ${usedBy('materials', (s) => s.style === 'collage' && !s.flip).join(', ') || 'not used yet'}`,
          `flip: ${usedBy('materials', (s) => s.style === 'collage' && !!s.flip).join(', ') || 'not used yet'}`,
        ],
        variants: [
          ...opt(mcol, ({ project, s }) => ({ label: 'concept', note: project.name, project, node: <MaterialCollage marks={s.marks} heading={s.heading} intro={s.intro} items={s.items} concept={s.concept} /> })),
          ...opt(mflip, ({ project, s }) => ({ label: 'concept · flip', note: project.name, project, node: <MaterialCollage marks={s.marks} heading={s.heading} intro={s.intro} items={s.items} concept={s.concept} flip /> })),
          ...opt(mcol, ({ project, s }) => ({ label: 'no concept photo', note: `Not used yet; ${project.name} samples. The concept slot stays empty`, project, node: <MaterialCollage marks={s.marks} heading={s.heading} intro={s.intro} items={s.items} /> })),
        ],
      },
      {
        id: 'detail-grid',
        name: 'DetailGrid',
        file: 'components/Materials.tsx',
        about: 'One large photo beside a grid of captioned details.',
        props: ['marks', 'heading', 'intro', 'feature: Photo', 'items { caption, photo }[]'],
        usedIn: usedBy('details'),
        variants: opt(details, ({ project, s }) => ({ label: 'default', note: project.name, project, node: <DetailGrid marks={s.marks} heading={s.heading} intro={s.intro} feature={s.feature} items={s.items} /> })),
      },
      {
        id: 'sample-row',
        name: 'SampleRow',
        file: 'components/Materials.tsx',
        about: 'A row of square samples with a name under each.',
        props: ['marks?', 'heading', 'intro?', 'items { name, photo }[]'],
        usedIn: ['Not used yet'],
        variants: opt(list, ({ project, s }) => ({ label: 'default', note: `${project.name} samples`, project, node: <SampleRow marks={s.marks} heading="Samples" intro={s.intro} items={s.items} /> })),
      },
    ],
  },
  {
    id: 'spreads',
    title: 'Home spreads',
    entries: [
      {
        id: 'spread',
        name: 'Spread',
        file: 'components/Spread.tsx',
        about: 'A magazine-style spread on the home page. The kind is set in content/home.ts. Extra photos stand on their own, borderless and upright, never laid over the big photo: the cover puts two beside the wordmark photo, a split sets one in its colour panel, a backdrop puts two in a row under the photo beside the text, and the vertical spread sets its second photo under the lede.',
        props: ["spread: { kind: 'cover' | 'statement' | 'split' | 'backdrop' | 'vertical' | 'mosaic', … }", 'id?'],
        usedIn: Object.entries(spreads).map(([k, s]) => `${k} (${s.kind}${s.kind === 'split' ? ` ${s.side}` : ''})`),
        variants: spreadVariants(),
      },
    ],
  },
  {
    id: 'type',
    title: 'Typography & colour',
    entries: [
      {
        id: 'type-styles',
        name: 'Type styles',
        file: 'app/globals.css',
        about: 'Global classes. Use these instead of setting fonts inline.',
        props: typeStyles.map((t) => `.${t.cls}`).concat('.text-light'),
        usedIn: ['Every component'],
        variants: [
          ...typeStyles.map((t) => ({
            label: `.${t.cls}`,
            note: t.use,
            node: (
              <div className={styles.specimen}>
                <span className={t.cls} style={t.cls === 't-mark' ? { fontSize: 22 } : undefined}>{t.sample}</span>
              </div>
            ),
          })),
          {
            label: '.text-light',
            note: 'White type over photos (with .t-label or .t-note)',
            node: (
              <div className={`${styles.specimen} ${styles.specimenDark}`}>
                <span className="t-label text-light">Residential · 2026</span>
                <span className="t-note text-light">View project →</span>
              </div>
            ),
          },
        ],
      },
      {
        id: 'colour-tokens',
        name: 'Colour tokens',
        file: 'app/globals.css',
        about: 'The site colours, set once in :root.',
        props: tokens.map((t) => t.name),
        usedIn: ['Every page'],
        variants: [{ label: ':root', node: <TokenSwatches /> }],
      },
      {
        id: 'project-tones',
        name: 'Project tones',
        file: 'components/tones.ts',
        about: "toneVars(project): each project's deep and accent colours, from page.tones or its palette. Board tones and the editorial boards use them.",
        props: ['--deep', '--accent', '--on-accent'],
        usedIn: ['Every project page (app/works/[slug]/page.tsx)'],
        variants: [{ label: 'all projects', note: `${withPages.length} projects`, node: <ToneTable /> }],
      },
      ...(themes.length
        ? [
            {
              id: 'themes',
              name: 'Themes',
              file: 'app/globals.css',
              about: 'Theme classes: put one on a wrapper and everything inside takes its colours.',
              props: themes.map((t) => `.theme-${t}`),
              usedIn: [themesDoc ? 'Rules and contrast: docs/themes.md' : 'See app/globals.css', 'Board tone, editorial boards, split spreads'],
              variants: [{ label: `${themes.length} themes`, note: 'Outside a project page, deep falls back to ink and accent to walnut', node: <ThemePanels /> }],
            } satisfies Entry,
          ]
        : []),
    ],
  },
];

function spreadVariants(): Variant[] {
  const seen = new Set<string>();
  const out: Variant[] = [];
  for (const [key, s] of Object.entries(spreads)) {
    const kind = s.kind === 'split' ? `split · ${s.side}` : s.kind;
    if (seen.has(kind)) continue;
    seen.add(kind);
    const project = 'href' in s ? projects.find((p) => s.href.includes(`/${p.slug}/`)) : undefined;
    out.push({ label: kind, note: `Home · ${key}`, project, node: <Spread spread={s} /> });
  }
  return out;
}

/* ------------------------------------------------------- small renders -- */

function DispatchTable() {
  const rows: { type: string; option: string; to: string; anchor: string; used: string[] }[] = [
    { type: 'collage', option: '', to: 'Collage', anchor: 'collage', used: usedBy('collage') },
    ...PALETTES.flatMap((d) =>
      (d.variants ?? [undefined]).map((v) => ({
        type: 'palette',
        option: `style '${d.style}'${d.style === 'chips' ? ' (default)' : ''}${v ? `, variant '${v}'` : ''}`,
        to: d.name,
        anchor: `palette-${d.style}`,
        used: usedBy('palette', (s) => key(s) === `${d.style}/${v ?? ''}`),
      })),
    ),
    { type: 'materials', option: "style 'list' (default)", to: 'MaterialList', anchor: 'material-list', used: usedBy('materials', (s) => (s.style ?? 'list') === 'list') },
    { type: 'materials', option: "style 'collage', concept, flip", to: 'MaterialCollage', anchor: 'material-collage', used: usedBy('materials', (s) => s.style === 'collage') },
    { type: 'details', option: '', to: 'DetailGrid', anchor: 'detail-grid', used: usedBy('details') },
    { type: 'overview', option: '', to: 'Overview', anchor: 'overview', used: usedBy('overview') },
    ...(['left', 'right', 'wide', 'overlay'] as const).map((l) => ({ type: 'room', option: `layout '${l}'`, to: 'Room', anchor: 'room', used: usedBy('room', (s) => s.layout === l) })),
    { type: 'scatter', option: '', to: 'Scatter', anchor: 'scatter', used: usedBy('scatter') },
    ...EDITORIAL.map((d) => ({ type: d.type, option: '', to: d.name, anchor: `editorial-${d.type}`, used: usedBy(d.type) })),
  ];
  return (
    <Board marks={{ topLeft: 'content/types.ts', topRight: 'Section → component', signature: 'Yan' }}>
      <BoardIntro heading="Section types" intro={`${rows.length} section variants across ${withPages.length} project pages`} />
      <table className={styles.table}>
        <thead>
          <tr>
            <th className="t-label">type</th>
            <th className="t-label">option</th>
            <th className="t-label">draws</th>
            <th className="t-label">used by</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.type + r.option}>
              <td className={styles.code}>{r.type}</td>
              <td className="t-note">{r.option}</td>
              <td><a href={`#${r.anchor}`} className={styles.tableLink}>{r.to}</a></td>
              <td className={styles.small}>{r.used.length ? `${r.used.length} · ${r.used.join(', ')}` : <em>not used yet</em>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Board>
  );
}

function TokenSwatches() {
  return (
    <Board>
      <ul className={styles.swatches}>
        {tokens.map((t) => (
          <li key={t.name}>
            <div className={styles.swatch} style={{ background: `var(${t.name})` }} />
            <span className="t-label">{t.name}</span>
            <span className={`t-note ${styles.small}`}>{t.value}{t.comment ? ` · ${t.comment}` : ''}</span>
          </li>
        ))}
      </ul>
    </Board>
  );
}

function ToneTable() {
  return (
    <Board>
      <ul className={styles.tones}>
        {withPages.map((p) => {
          const v = toneVars(p);
          return (
            <li key={p.slug} style={v as CSSProperties}>
              <span className={styles.toneDeep}><span>{v['--deep']}</span></span>
              <span className={styles.toneAccent}><span>{v['--accent']}</span></span>
              <a href={`/works/${p.slug}/`} className="t-label">{p.name}</a>
            </li>
          );
        })}
      </ul>
    </Board>
  );
}

function ThemePanels() {
  return (
    <Board>
      <div className={styles.themes}>
        {themes.map((t) => (
          <div key={t} className={`theme-${t} ${styles.themePanel}`}>
            {t === 'photo' && (
              <>
                <Photo photo={ph.sageSkyKitchen} alt="" className={styles.themePhoto} />
                <div className={styles.themeShade} aria-hidden="true" />
              </>
            )}
            <span className="t-label">.theme-{t}</span>
            <h3 className="t-title">{t}</h3>
            <p className="t-body">Pale oak, soft bouclé and brass globe lights under new skylights, open to the garden.</p>
            <span className="t-note">Signature · Yan</span>
          </div>
        ))}
      </div>
      {themesDoc && (
        <p className={`t-note ${styles.themeDoc}`}>
          How to use them: <a href={`${REPO}/docs/themes.md`}>docs/themes.md</a>
        </p>
      )}
    </Board>
  );
}

/* ----------------------------------------------------------------- page -- */

export default function Library() {
  const components = groups.reduce((n, g) => n + g.entries.length, 0);
  const variants = groups.reduce((n, g) => n + g.entries.reduce((m, e) => m + e.variants.length, 0), 0);
  let no = 0;

  return (
    <div className={styles.lib}>
      <Board marks={{ topLeft: 'Component Library', topRight: 'For review · not in the navigation', signature: 'Yan' }} reveal={false}>
        <div className={styles.intro}>
          <h1 className={styles.title}>Component Library</h1>
          <p className={styles.count}>
            {components} components · {variants} variants
          </p>
          <p className="t-note">Every building block on the site, drawn with real projects and photos. Use the names below when asking for a page.</p>
        </div>
        <nav className={styles.index} aria-label="Components">
          {groups.map((g) => (
            <div key={g.id} className={styles.indexGroup}>
              <a href={`#group-${g.id}`} className={styles.indexHead}>
                {g.title}
                <span className="t-note">{g.entries.length} / {g.entries.reduce((m, e) => m + e.variants.length, 0)}</span>
              </a>
              <ol>
                {g.entries.map((e) => (
                  <li key={e.id}>
                    <a href={`#${e.id}`}>{e.name}</a>
                    <span className={styles.small}>{e.variants.length}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>
      </Board>

      {groups.map((g) => (
        <div key={g.id} className={styles.group}>
          <h2 id={`group-${g.id}`} className={styles.groupTitle}>
            <span className="t-label">Group</span>
            {g.title}
          </h2>
          {g.entries.map((e) => {
            no += 1;
            return (
              <article key={e.id} id={e.id} className={styles.entry}>
                <header className={styles.strip}>
                  <div className={styles.stripName}>
                    <span className={styles.no}>{String(no).padStart(2, '0')}</span>
                    <h3>{e.name}</h3>
                    <a className="t-label" href={`${REPO}/${e.file}`}>{e.file}</a>
                  </div>
                  <p className={`t-body ${styles.stripAbout}`}>{e.about}</p>
                  <dl className={styles.stripMeta}>
                    <div>
                      <dt className="t-label">Props</dt>
                      <dd>{e.props.map((p) => <code key={p}>{p}</code>)}</dd>
                    </div>
                    <div>
                      <dt className="t-label">Variants</dt>
                      <dd className="t-note">{e.variants.map((v) => v.label).join(' · ') || '—'}</dd>
                    </div>
                    <div>
                      <dt className="t-label">Used in</dt>
                      <dd className="t-note">{e.usedIn.length > 3 && e.usedIn.every((u) => !u.includes(':')) ? e.usedIn.join(', ') : e.usedIn.map((u) => <span key={u}>{u}</span>)}</dd>
                    </div>
                  </dl>
                </header>
                {e.variants.map((v) => (
                  <section key={v.label} className={styles.variant} aria-label={`${e.name}: ${v.label}`}>
                    <p className={styles.variantLabel}>
                      <span className="t-label">{e.name} · {v.label}</span>
                      {v.note && <span className="t-note">{v.note}</span>}
                    </p>
                    <div className={styles.demo} style={v.project ? (toneVars(v.project) as CSSProperties) : undefined}>
                      {v.node}
                    </div>
                  </section>
                ))}
              </article>
            );
          })}
        </div>
      ))}
    </div>
  );
}
