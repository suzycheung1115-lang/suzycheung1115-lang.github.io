/** A photo in public/img. `canvas` is the id of the same picture on the
 *  design canvas, kept so the original can be traced. */
export type Photo = {
  src: string;
  alt: string;
  /** CSS object-position, e.g. '50% 55%' */
  position?: string;
  canvas?: string;
  /** 'contain' shows the whole picture inside its box instead of filling it,
   *  for product shots on a plain background (a pendant, a faucet) that must
   *  not be cut off. `ground` is that background's own colour, sampled from
   *  the picture by `npm run photos`, and fills the rest of the box. */
  fit?: 'contain';
  ground?: string;
};

/** Small labels printed in a board's corners. */
export type BoardMarks = {
  topLeft?: string;
  topRight?: string;
  /** Italic signature, bottom right */
  signature?: string;
};

/** A piece placed on a collage board. x, y, w, h are px on the 1280-wide
 *  canvas board; they scale with the board and stack on phones. */
type Placed = { x: number; y: number; w: number; h?: number };

export type CollageItem = Placed &
  (
    | { kind: 'photo'; photo: Photo; overlay?: string }
    | { kind: 'text'; heading?: string; body: string[]; size?: 'small' }
    | { kind: 'panel'; heading: string; body: string; color?: string }
    | { kind: 'facts'; facts: { label: string; value: string }[] }
  );

/** A named surface and the text on it: a `.theme-<name>` class in
 *  app/globals.css. 'deep' and 'accent' take the project's own tones.
 *  See docs/themes.md. */
export type ThemeName = 'paper' | 'ground' | 'walnut' | 'ink' | 'deep' | 'accent' | 'ochre' | 'oak' | 'sage' | 'sky' | 'cocoa';

/** A palette colour. `note` is an optional line about where it appears;
 *  `share` (any number) weights it in the proportion bar. */
export type Swatch = { name: string; hex: string; note?: string; share?: number };

/** How a palette section is displayed. Every style takes the same data
 *  (swatches, photo and the page's material samples), so any project can use
 *  any style. Table of looks: docs/themes.md, "Palette displays". */
export type PaletteDisplay =
  /** Colour cards beside the photo, an accent square over its corner. */
  | { style?: 'chips' }
  /** A compact row of colour cards, widest first, numbered and named inside each. */
  | { style: 'field' }
  /** Colour cards laid over the full-bleed photo: a column on the left,
   *  right or centre, or a staggered 'cascade'. */
  | { style: 'overlay'; variant?: 'left' | 'right' | 'centre' | 'cascade' }
  /** A centred row of circles on a ground of one of the swatches
   *  (`ground` is its index, default the darkest). */
  | { style: 'dots'; variant?: 'row' | 'photo'; ground?: number }
  /** Tall strips side by side above a concept paragraph (`text`, else the
   *  page's opening lede): 'flat' colours, or 'material' crops alternating
   *  with the colours. */
  | { style: 'strips'; variant?: 'flat' | 'material'; text?: string }
  /** Paint-chip hang tags with a punched hole: a 'grid' on paper, or
   *  'scatter'ed (upright, at staggered heights) over the photo. */
  | { style: 'tags'; variant?: 'grid' }
  /** One bar, each colour as wide as its share, with a legend beneath. */
  | { style: 'proportion' }
  /** A numbered index: large numerals, a colour bar, name, hex and note. */
  | { style: 'index' }
  /** A column of colour blocks beside a tall photo; `flip` puts the photo right. */
  | { style: 'column'; flip?: boolean };

export type PaletteStyle = NonNullable<PaletteDisplay['style']>;

export type Material = { name: string; note?: string; photo: Photo };

export type Detail = { caption: string; photo: Photo };

/** The blocks a project page is built from, in order. */
export type Section =
  /** One presentation sheet, whole, as laid out in the portfolio. */
  | { type: 'sheet'; photo: Photo; marks?: BoardMarks }
  | { type: 'collage'; marks: BoardMarks; height: number; items: CollageItem[] }
  /** The project's colours, shown in one of the palette displays (see
   *  PaletteDisplay above for the styles and their variants). */
  | ({ type: 'palette'; marks: BoardMarks; heading: string; intro: string; swatches: Swatch[]; photo: Photo } & PaletteDisplay)
  /** 'list' is two columns of strips; 'collage' overlaps numbered samples
   *  beside a concept photo, mirrored when `flip` is set. */
  | { type: 'materials'; marks: BoardMarks; heading: string; intro: string; items: Material[]; style?: 'list' | 'collage'; concept?: Photo; flip?: boolean }
  | { type: 'details'; marks: BoardMarks; heading: string; intro: string; feature: Photo; items: Detail[] }
  /** Opening board: a short lede, the description and the project facts. */
  | { type: 'overview'; marks: BoardMarks; lede: string; body: string[]; facts: { label: string; value: string }[]; plan?: Photo }
  /** One room: a numbered label, a caption and one or two photos at their
   *  own proportions. 'left'/'right' is the side the main photo sits on;
   *  'wide' runs it across the whole board with the text below;
   *  'overlay' runs it full width with the text on a card over its corner. */
  | { type: 'room'; marks: BoardMarks; label: string; caption?: string; photos: Photo[]; layout: 'left' | 'right' | 'wide' | 'overlay'; tone?: ThemeName; axo?: Photo }
  /** Several numbered rooms side by side on one board, photos uncropped. */
  | { type: 'rooms'; marks: BoardMarks; rooms: { label: string; caption?: string; photos: Photo[] }[]; tone?: ThemeName }
  /** Several rooms as photos of different sizes scattered over the board. */
  | { type: 'scatter'; marks: BoardMarks; heading: string; sub?: string; text: string[]; items: { label: string; photo: Photo }[] }
  /* ---- Editorial text-and-image boards (components/Editorial.tsx) ----
     Each takes words and photos from the project's own content. Left-out
     fields are filled from the project: `name`/`word`/`lines` from its
     name, `facts` from the overview (or city, year, scope, type), `meta`
     from city, scope and year, `list` from its material names. `tone` is
     the board's theme (docs/themes.md), paper by default. */
  /** A pale field with two small photos, a short intro, the name large at the foot. */
  | (EditorialBase & { type: 'intro'; name?: string; text: string | string[]; photos: Photo[]; meta?: string; index?: string[]; note?: string })
  /** A giant word cropped by the board's foot, a portrait photo and small fact columns. */
  | (EditorialBase & { type: 'cropped'; word?: string; photo: Photo; facts?: Fact[]; text?: string; kicker?: string; aside?: string[] })
  /** A giant title over a numbered grid of cells, some holding photos. */
  | (EditorialBase & { type: 'index'; title: string; sub?: string; text?: string; items: { label: string; note?: string; photo: Photo }[] })
  /** A wide photo band, a two-line headline and a ruled details table. */
  | (EditorialBase & { type: 'band'; photo: Photo; headline: string[]; facts?: Fact[]; text?: string; kicker?: string; index?: string[] })
  /** A tall photo beside a two-line title, a small photo and a caption, then the extra photos (`thumbs`) set apart below at varied sizes. */
  | (EditorialBase & { type: 'split'; photo: Photo; thumbs?: Photo[]; title: string[]; inset?: Photo; text: string; kicker?: string; flip?: boolean; big?: Photo[] })
  /** A giant word behind a centred photo, with text and a list either side. */
  | (EditorialBase & { type: 'behind'; word?: string; photo: Photo; text: string; list?: string[]; kicker?: string; listLabel?: string })
  /** A small photo and facts, a statement with a list, and a colour block holding a photo. */
  | (EditorialBase & { type: 'statement'; statement: string; text?: string; photo: Photo; list?: string[]; listLabel?: string; facts?: Fact[]; feature: Photo; block?: ThemeName; flip?: boolean })
  /** A light serif name stacked over three or four lines with the year, an inset photo, a list and a tall photo. */
  | (EditorialBase & { type: 'stacked'; lines?: string[]; year?: string; inset?: Photo; photo: Photo; list?: string[]; note?: string });

/** A label and its value, as in a project's facts. */
export type Fact = { label: string; value: string };

/** Corner marks and theme shared by the editorial boards. */
type EditorialBase = { marks?: BoardMarks; tone?: ThemeName };

export type Project = {
  slug: string;
  name: string;
  /** Leave empty until it's known; it's left out of captions. */
  city: string;
  scope: string;
  /** 'Design Studies' are concept designs, listed apart from built work. */
  category: 'Residential' | 'Commercial' | 'Design Studies';
  year: string;
  /** false keeps the project off the works index (its page still exists). */
  listed?: boolean;
  /** Square thumbnail and card image */
  cover: Photo;
  /** One sentence for listings */
  summary?: string;
  /** Full project page; projects without one show in the grid only. */
  page?: {
    /** Short line over the hero photo; leave out to show the name alone. */
    tagline?: string;
    hero: Photo;
    /** How the opening reads: 'over' sets a giant name inside the photo,
     *  'behind' prints it across the paper with the photo over its foot,
     *  'split' stacks it beside a tall photo, 'none' opens on the first section
     *  (the Design Studies, whose portfolio sheets carry their own titles),
     *  'overview' puts the name, the overview section and the hero photo on
     *  one opening board. */
    cover?: 'over' | 'behind' | 'split' | 'tall' | 'none' | 'overview';
    /** Dark and bright tones for coloured boards. Taken from the palette
     *  section when left out. */
    tones?: { deep?: string; accent?: string };
    sections: Section[];
  };
};

/** One spread on the home page. Each links to its project when `href` is
 *  set. A split's `theme` is its colour block, taken from that project's
 *  palette. */
export type Spread =
  /** Full-bleed photo, a giant wordmark and small prints laid on top. */
  | { kind: 'cover'; photo: Photo; title: string; kicker: string; line: string; insets?: Photo[]; /** A wall of colour tiles that turn over to show each room (TileWall) in place of the photo. */ tiles?: boolean | 'centre' }
  /** Lines of mixed-size type with a few small photos around them. */
  | { kind: 'statement'; lines: { text: string; style?: 'italic' | 'caps' | 'small' }[]; photos: Photo[] }
  /** A block of colour beside a full-height photo, a print over the seam. */
  | { kind: 'split'; href: string; name: string; meta: string; text: string; theme: ThemeName; photo: Photo; inset: Photo; side: 'left' | 'right' }
  /** A photo as the whole background, a giant title across it, prints on top. */
  | { kind: 'backdrop'; href: string; name: string; meta: string; text: string; photo: Photo; insets: Photo[] }
  /** The name set vertically beside overlapping photos and colour dots. */
  | { kind: 'vertical'; href: string; name: string; meta: string; text: string; photos: Photo[]; colors: string[] }
  /** Material samples in a mosaic with colour blocks between them. */
  | { kind: 'mosaic'; heading: string; text: string; items: Material[]; colors: { name: string; hex: string }[] };
