/** A photo in public/img. `canvas` is the id of the same picture on the
 *  design canvas, kept so the original can be traced. */
export type Photo = {
  src: string;
  alt: string;
  /** CSS object-position, e.g. '50% 55%' */
  position?: string;
  canvas?: string;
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
    | { kind: 'photo'; photo: Photo; framed?: boolean; overlay?: string }
    | { kind: 'text'; heading?: string; body: string[]; size?: 'small' }
    | { kind: 'panel'; heading: string; body: string; color?: string }
    | { kind: 'facts'; facts: { label: string; value: string }[] }
  );

/** A named surface and the text on it: a `.theme-<name>` class in
 *  app/globals.css. 'deep' and 'accent' take the project's own tones.
 *  See docs/themes.md. */
export type ThemeName = 'paper' | 'ground' | 'walnut' | 'ink' | 'deep' | 'accent' | 'ochre' | 'oak' | 'sage' | 'sky' | 'cocoa';

export type Swatch = { name: string; hex: string };

export type Material = { name: string; note?: string; photo: Photo };

export type Detail = { caption: string; photo: Photo };

/** The blocks a project page is built from, in order. */
export type Section =
  | { type: 'collage'; marks: BoardMarks; height: number; items: CollageItem[] }
  /** 'chips' sets small colour cards beside the photo; 'field' runs the
   *  colours edge to edge as tall bands of different widths. */
  | { type: 'palette'; marks: BoardMarks; heading: string; intro: string; swatches: Swatch[]; photo: Photo; style?: 'chips' | 'field' }
  /** 'list' is two columns of strips; 'collage' overlaps numbered samples
   *  beside a concept photo, mirrored when `flip` is set. */
  | { type: 'materials'; marks: BoardMarks; heading: string; intro: string; items: Material[]; style?: 'list' | 'collage'; concept?: Photo; flip?: boolean }
  | { type: 'details'; marks: BoardMarks; heading: string; intro: string; feature: Photo; items: Detail[] }
  /** Opening board: a short lede, the description and the project facts. */
  | { type: 'overview'; marks: BoardMarks; lede: string; body: string[]; facts: { label: string; value: string }[] }
  /** One room: a numbered label, a caption and one or two photos at their
   *  own proportions. 'left'/'right' is the side the main photo sits on;
   *  'wide' runs it across the whole board with the text below;
   *  'overlay' runs it full width with the text on a card over its corner. */
  | { type: 'room'; marks: BoardMarks; label: string; caption?: string; photos: Photo[]; layout: 'left' | 'right' | 'wide' | 'overlay' }
  /** Several rooms as photos of different sizes scattered over the board. */
  | { type: 'scatter'; marks: BoardMarks; heading: string; sub?: string; text: string[]; items: { label: string; photo: Photo }[] }
  /** A single large sentence between rooms. 'deep' sets it on the project's
   *  darkest tone, 'accent' on its brightest colour; any other theme works too. */
  | { type: 'story'; marks?: BoardMarks; text: string; tone?: ThemeName };

export type Project = {
  slug: string;
  name: string;
  /** Leave empty until it's known; it's left out of captions. */
  city: string;
  scope: string;
  category: 'Residential' | 'Commercial';
  year: string;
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
     *  'split' stacks it beside a tall photo. */
    cover?: 'over' | 'behind' | 'split';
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
  | { kind: 'cover'; photo: Photo; title: string; kicker: string; line: string; insets: Photo[] }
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
