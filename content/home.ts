import { photos as ph } from './photos';
import type { CollageItem, Material } from './types';

export const studio: { height: number; items: CollageItem[] } = {
  height: 760,
  items: [
    { kind: 'photo', photo: ph.walnut, x: 112, y: 112, w: 200, h: 200 },
    { kind: 'photo', photo: ph.charcoalBrassKitchen, x: 204, y: 176, w: 250, h: 250 },
    {
      kind: 'text',
      x: 112, y: 488, w: 400,
      heading: 'Material and Light',
      body: [
        'Homes and spaces across the Bay Area, shaped by daylight, honest materials and careful proportion.',
        'From kitchen and bath remodels to new additions, restaurants and offices, each project is carried from the first sketch through drawings and permits to the finished room.',
      ],
    },
    { kind: 'photo', photo: ph.gardenLightLiving, x: 600, y: 0, w: 300, h: 230 },
    { kind: 'photo', photo: ph.modernClassicDining, x: 920, y: 120, w: 230, h: 310 },
    { kind: 'photo', photo: { ...ph.sageSkyKitchen, alt: 'Sage and Sky kitchen' }, x: 640, y: 300, w: 330, h: 250 },
    { kind: 'photo', photo: ph.skyTile, x: 1010, y: 470, w: 140, h: 140 },
    { kind: 'photo', photo: ph.quartzite, x: 800, y: 610, w: 150, h: 150 },
  ],
};

export const commercial: { height: number; items: CollageItem[] } = {
  height: 720,
  items: [
    { kind: 'photo', photo: ph.sunnySide, x: 112, y: 88, w: 720, h: 520, overlay: 'SUNNY SIDE' },
    { kind: 'photo', photo: ph.warmShadow, x: 700, y: 400, w: 360, h: 220, framed: true },
    {
      kind: 'text',
      x: 900, y: 120, w: 280,
      heading: 'Form and Function',
      body: [
        'A breakfast spot in Santa Barbara built around a yolk-yellow arch and an egg-shaped light, and an office in Santa Clara organised around a dark timber core.',
      ],
      size: 'small',
    },
  ],
};

export const about: { height: number; items: CollageItem[] } = {
  height: 680,
  items: [
    {
      kind: 'panel',
      x: 112, y: 96, w: 420, h: 500,
      heading: 'Yan',
      body: 'Yan is a designer based in the San Francisco Bay Area, working across residential and commercial projects, from kitchen and bath remodels and home additions to restaurants, shops and offices, and carrying each one from first sketch to the finished space.',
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
    { kind: 'photo', photo: ph.plaster, x: 960, y: 380, w: 150, h: 110 },
  ],
};

export const samples: Material[] = [
  { name: 'Walnut', photo: ph.walnut },
  { name: 'Sky Tile', photo: ph.skyTile },
  { name: 'Sage Tile', photo: ph.sageTile },
  { name: 'Brass', photo: ph.brass },
  { name: 'Quartzite', photo: ph.quartzite },
  { name: 'White Oak', photo: ph.whiteOak },
];
