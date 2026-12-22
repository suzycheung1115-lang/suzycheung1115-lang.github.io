import { photos as ph } from './photos';
import type { CollageItem, Spread } from './types';

export const about: { height: number; items: CollageItem[] } = {
  height: 680,
  items: [
    {
      kind: 'panel',
      x: 112, y: 96, w: 420, h: 500,
      heading: 'Yan',
      body: 'Yan is an architectural and interior designer based in the San Francisco Bay Area, working on residential and commercial projects: home additions and remodels, kitchens and baths, restaurants, shops and offices. Each project runs from the first sketch through permit drawings and city approval to the finished interior.',
    },
    { kind: 'photo', photo: ph.softLight, x: 600, y: 72, w: 400, h: 400 },
    {
      kind: 'facts',
      x: 600, y: 500, w: 560,
      facts: [
        { label: 'Master of Architecture', value: 'University of Pennsylvania' },
        { label: 'Bachelor of Architecture', value: 'Tianjin University' },
      ],
    },
    { kind: 'photo', photo: ph.plaster, x: 1032, y: 292, w: 136, h: 180 },
  ],
};

/** The home page, top to bottom: magazine-style spreads around the works index. */
export const spreads: Record<string, Spread> = {
  cover: {
    kind: 'cover',
    photo: ph.stoneAndWaterHero,
    title: 'YAN',
    kicker: 'Architecture & Interior Design',
    line: 'Spaces, considered. Residential and commercial architecture and interiors in the San Francisco Bay Area.',
  },
  statement: {
    kind: 'statement',
    lines: [
      { text: 'Homes and spaces shaped by' },
      { text: 'daylight,', style: 'italic' },
      { text: 'honest materials' },
      { text: 'and careful proportion.', style: 'italic' },
      { text: 'From first sketch and permit to the finished space', style: 'caps' },
      { text: 'Kitchen and bath remodels, new additions, restaurants, shops and offices, each carried through drawings and permits to the last detail.', style: 'small' },
    ],
    photos: [ph.sageSkyPrimaryBath, ph.sageSkyHero, ph.sageSkyShower, ph.sageSkyEnsuiteBath],
  },
  sunnySide: {
    kind: 'split',
    href: '/works/sunny-side/',
    name: 'Sunny Side',
    meta: 'Santa Barbara · Restaurant',
    text: 'A breakfast spot built around a yolk-yellow arch, an egg-shaped ceiling light and a patterned tile floor.',
    theme: 'ochre',
    photo: ph.sunnySideDiningRoom,
    inset: ph.sunnySideEntry,
    side: 'left',
  },
  warmShadow: {
    kind: 'backdrop',
    href: '/works/warm-shadow/',
    name: 'Warm Shadow',
    meta: 'Santa Clara · Office',
    text: 'An office organized around a dark timber core, with backlit shelving and a black stone island.',
    photo: ph.warmShadowWorkArea,
    insets: [ph.warmShadowMaterialLibrary, ph.warmShadowConsultation],
  },
  stoneAndWater: {
    kind: 'vertical',
    href: '/works/stone-and-water/',
    name: 'Stone & Water',
    meta: 'Los Altos · Addition',
    text: 'Black stone with gold veining, dark walnut and a wall of folding glass that opens the kitchen to the pool.',
    photos: [ph.stoneAndWaterPrimaryBath2, ph.stoneAndWaterPoolGarden],
    colors: ['#514A41', '#82523B', '#69563E', '#9E7E5E', '#BDAB9E'],
  },
  quietWalnut: {
    kind: 'backdrop',
    href: '/works/quiet-walnut/',
    name: 'Quiet Walnut',
    meta: 'Hillsborough · Remodel',
    text: 'A home built from one material, with a glowing onyx powder room and a dramatic veined stone wall.',
    photo: ph.quietWalnutMarbleWall,
    insets: [ph.quietWalnutPowderRoom2, ph.quietWalnutKitchen],
  },
  gardenLight: {
    kind: 'split',
    href: '/works/garden-light/',
    name: 'Garden Light',
    meta: 'San Jose · Addition & Remodel',
    text: 'Pale oak, soft bouclé and brass globe lights under new skylights, open to the garden.',
    theme: 'oak',
    photo: ph.gardenLightKitchen,
    inset: ph.gardenLightPrimaryBedroom2,
    side: 'left',
  },


  sharedResidence: {
    kind: 'split',
    href: '/works/shared-residence/',
    name: 'Shared Residence',
    meta: 'Design Study · Tianjin',
    text: 'Continuous corridors, red steel stairs and terraces that turn circulation into shared living space.',
    theme: 'ink',
    photo: ph.sharedResidenceExterior,
    inset: ph.sharedResidenceStairHall,
    side: 'right',
  },

  boxedBeam: {
    kind: 'vertical',
    href: '/works/boxed-beam-extension/',
    name: 'Boxed Beam Extension',
    meta: 'Design Study · Facade Structure',
    text: 'Folded and perforated steel box beams that give a residential facade structure, depth and light.',
    photos: [ph.boxedBeamModel, ph.boxedBeamFacade],
    colors: ['#1A1A18', '#3C3835', '#64615E', '#B6B8B7', '#DBE4E7'],
  },
  materials: {
    kind: 'mosaic',
    heading: 'Material Library',
    text: 'Surfaces sampled from the finished rooms',
    items: [
      { name: 'Honey onyx', photo: ph.quietWalnutMatBacklitHoneyOnyx },
      { name: 'Black stone', photo: ph.stoneAndWaterMatBlackGoldIslandSlab },
      { name: 'Yolk tile', photo: ph.sunnySideMatYellowWhiteCircleWallTile },
      { name: 'Fluted oak', photo: ph.charcoalAndBrassMatOakFlutedCabinet },
      { name: 'Sage tile', photo: ph.sageSkyMatSageGreenTile },
      { name: 'Bouclé', photo: ph.gardenLightMatIvoryBoucleFabric },
      { name: 'Marble', photo: ph.softLightMatGrayVeinedFireplaceAndShowerMarble },
      { name: 'Feature stone', photo: ph.quietWalnutMatBrownWhiteBrecciaStone },
      { name: 'Travertine', photo: ph.sunlitOakMatIvoryTravertineIsland },
      { name: 'Dark timber', photo: ph.warmShadowMatDarkWalnutVeneer },
      { name: 'Dot floor', photo: ph.sunnySideMatGreenWhiteHexMosaic },
      { name: 'Leather', photo: ph.warmShadowMatCaramelLeather },
    ],
    colors: [
      { name: 'Honey onyx', hex: '#DAB684' },
      { name: 'Black stone', hex: '#272624' },
      { name: 'Yolk tile', hex: '#E8CFA1' },
      { name: 'Fluted oak', hex: '#AF865D' },
      { name: 'Sage tile', hex: '#7B8869' },
    ],
  },
};

/** The About board on the home page: one photo, the bio and education. */
export const aboutYan = {
  name: 'Yan',
  lede: 'Spaces shaped by daylight, honest materials and careful proportion.',
  body: 'Yan is an architectural and interior designer based in the San Francisco Bay Area, working on residential and commercial projects: home additions and remodels, kitchens and baths, restaurants, shops and offices. Each project runs from the first sketch through permit drawings and city approval to the finished interior.',
  photo: ph.softLightGallery,
  facts: [
    { label: 'Master of Architecture', value: 'University of Pennsylvania' },
    { label: 'Bachelor of Architecture', value: 'Tianjin University' },
  ],
};
