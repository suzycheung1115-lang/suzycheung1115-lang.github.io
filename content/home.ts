import { photos as ph } from './photos';
import type { CollageItem, Spread } from './types';

export const about: { height: number; items: CollageItem[] } = {
  height: 680,
  items: [
    {
      kind: 'panel',
      x: 112, y: 96, w: 420, h: 500,
      heading: 'Yan',
      body: 'Yan is an architectural designer and design lead in the San Francisco Bay Area, with more than 40 residential and commercial projects across California: ground-up homes, additions and remodels, and tenant improvements for restaurants, shops, salons and showrooms. Each project runs from the first sketch and 3D studies through Revit permit and construction sets, city approval and site visits to the finished interior.',
    },
    { kind: 'photo', photo: ph.softLight, x: 600, y: 72, w: 400, h: 400 },
    {
      kind: 'facts',
      x: 600, y: 500, w: 560,
      facts: [
        { label: 'M.S. in Design', value: 'University of Pennsylvania' },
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
    tiles: true,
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
  body: 'Yan is an architectural designer and design lead in the San Francisco Bay Area, with more than 40 residential and commercial projects across California: ground-up homes, additions and remodels, and tenant improvements for restaurants, shops, salons and showrooms. Each project runs from the first sketch and 3D studies through Revit permit and construction sets, city approval and site visits to the finished interior.',
  photo: ph.softLightGallery,
  facts: [
    { label: 'M.S. in Design, Advanced Architectural Design', value: 'University of Pennsylvania' },
    { label: 'Bachelor of Architecture', value: 'Tianjin University' },
    { label: 'Exchange in Architecture', value: 'The University of Hong Kong' },
    { label: 'LEED Green Associate', value: 'Since 2025' },
  ],
};

/** Awards and publications, after About. `href` links out (or to a project page). */
export const recognition: { heading: string; items: { year: string; title: string; detail: string; links?: { label: string; href: string }[] }[] }[] = [
  {
    heading: 'Awards',
    items: [
      {
        year: '2025',
        title: 'MUSE Design Awards, three Silver Awards',
        detail: 'Team entries: Vertical Canvas, Leaned Out of Head and Clawed Building',
        links: [
          { label: 'Vertical Canvas', href: 'https://design.museaward.com/winners-info.php?id=33207' },
          { label: 'Leaned Out of Head', href: 'https://design.museaward.com/winners-info.php?id=33242' },
          { label: 'Clawed Building', href: 'https://design.museaward.com/winners-info.php?id=33251' },
        ],
      },
      {
        year: '2024',
        title: 'First Place, Outstanding Graduation Design',
        detail: 'National College Joint Final Year Project Design Exhibition',
        links: [{ label: 'Pathways of Tranquility', href: '/works/pathways-of-tranquility/' }],
      },
      {
        year: '2023',
        title: 'Merit Prize, 58th Central Glass International Architectural Design Competition',
        detail: 'Toolsheds for a New Life',
        links: [
          { label: 'Competition results', href: 'https://new-www.cgc-jp.com/kyougi/archive/58th/' },
          { label: 'Bamboo Hub', href: '/works/bamboo-hub/' },
        ],
      },
      {
        year: '',
        title: '8th Bauhaus Prize International Design Competition',
        detail: 'Slope-Skyline TOD, with Jia Yulin',
        links: [{ label: 'Slope-Skyline TOD', href: '/works/slope-skyline-tod/' }],
      },
    ],
  },
  {
    heading: 'Publications',
    items: [
      {
        year: '2026',
        title: 'Media Farm: Reinventing the Tetrad for Media Art Reinterpretation and Generation',
        detail: 'Co-author. Leonardo, MIT Press',
        links: [{ label: 'Read the article', href: 'https://doi.org/10.1162/leon.a.2764' }],
      },
      {
        year: '2024',
        title: 'Visitor perceptions of industrial heritage in Shanghai',
        detail: 'Industrial Construction. A study of 12,578 visitor photographs',
        links: [{ label: 'Read the paper (PDF)', href: 'https://www.sciengine.com/parse/pdf/1000-8993/92A29952ADB748FB80D66A5EE8E89C0A.pdf' }],
      },
      {
        year: '2022',
        title: 'Environmental psychology in the design of public facilities',
        detail: 'Co-author. Poster presented at the 53rd EDRA Annual Conference, Health in All Design, Greenville, SC',
      },
    ],
  },
];
