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

export type Swatch = { name: string; hex: string };

export type Material = { name: string; note?: string; photo: Photo };

export type Detail = { caption: string; photo: Photo };

/** The blocks a project page is built from, in order. */
export type Section =
  | { type: 'collage'; marks: BoardMarks; height: number; items: CollageItem[] }
  | { type: 'palette'; marks: BoardMarks; heading: string; intro: string; swatches: Swatch[]; photo: Photo }
  | { type: 'materials'; marks: BoardMarks; heading: string; intro: string; items: Material[] }
  | { type: 'details'; marks: BoardMarks; heading: string; intro: string; feature: Photo; items: Detail[] }
  /** Opening board: a short lede, the description and the project facts. */
  | { type: 'overview'; marks: BoardMarks; lede: string; body: string[]; facts: { label: string; value: string }[] }
  /** One room: a numbered label, a caption and one or two photos at their
   *  own proportions. 'left'/'right' is the side the main photo sits on;
   *  'wide' runs it across the whole board with the text below. */
  | { type: 'room'; marks: BoardMarks; label: string; caption?: string; photos: Photo[]; layout: 'left' | 'right' | 'wide' }
  /** A single large sentence between rooms. */
  | { type: 'story'; marks?: BoardMarks; text: string };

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
    sections: Section[];
  };
};
