import type { Photo } from './types';

/**
 * Every photo the site uses, in one place. Put a file at `src` (under
 * public/) and it appears; until then the site shows a labelled placeholder.
 * `npm run photos` resizes originals from photos-src/ into these paths.
 * `canvas` is the matching picture on the design canvas.
 */
const p = (src: string, alt: string, canvas: string, position?: string): Photo => ({
  src,
  alt,
  canvas,
  ...(position ? { position } : {}),
});

export const photos = {
  // Garden Light — San Jose
  gardenLightHero: p('/img/garden-light/hero.jpg', 'Garden Light — a rear addition with pale oak and soft bouclé', '0a165a479b206e13fe253dd0a7c3c7d6'),
  gardenLightLiving: p('/img/garden-light/living.jpg', 'Garden Light living room', '2aab0df992e804a3da81aa8a2e7cf0f7'),

  // Charcoal & Brass — San Mateo
  charcoalBrassKitchen: p('/img/charcoal-brass/kitchen.jpg', 'Charcoal and Brass kitchen', '49d8fac9206af6299ccb5ab6277715b5'),

  // Modern Classic — San Jose
  modernClassicDining: p('/img/modern-classic/dining.jpg', 'Modern Classic dining under a crystal chandelier', 'ae67b0aa31da47596817323ee94b82d2'),

  // Sunny Side — Santa Barbara
  sunnySide: p('/img/sunny-side/arch.jpg', 'Sunny Side restaurant with a yolk-yellow arch', 'cc2bca2f37ac4c45c5909d3c6b560393'),

  // Warm Shadow — Santa Clara
  warmShadow: p('/img/warm-shadow/office.jpg', 'Warm Shadow office', 'f3a9b9857fcf31c57cb1a686e7da64c1'),

  // Soft Light — Menlo Park
  softLight: p('/img/soft-light/fireplace.jpg', 'Soft Light — a vaulted addition around a marble fireplace', '7b79c701d2b9d49e4b672035967d6ea9'),

  // Sage & Sky — Cupertino
  sageSkyHero: p('/img/sage-and-sky/hero.jpg', 'Sage and Sky — kitchen with warm wood, sky-blue tile and a plaster hood', 'ecb42c504c8ecdea4d78dcc9265629d7', '50% 55%'),
  sageSkyKitchen: p('/img/sage-and-sky/kitchen.jpg', 'Kitchen with walnut, blue tile and a stone island', '1af22e30f5df0ed90aaea48573b59bdd'),
  sageSkyIsland: p('/img/sage-and-sky/island.jpg', 'Walnut island and linen stools', '509a023789a6c2969e7cde383e52546d'),
  sageSkyShower: p('/img/sage-and-sky/shower.jpg', 'Sage tile shower with brushed-brass fittings', '0c272e493ab875377e3392b4ee922122'),
  sageSkySecondBath: p('/img/sage-and-sky/second-bath.jpg', 'Second bath with oak vanity, sage tile and arched mirror', '117c3a74298c9e0f0945017423157ab6'),
  sageSkyPrimaryBath: p('/img/sage-and-sky/primary-bath.jpg', 'Primary bath with freestanding tub and arched shower', 'a53ea863524742c9ea033839244e038e'),
  sageSkyPendant: p('/img/sage-and-sky/pendant.jpg', 'Walnut pendant, plaster hood', '84bbc3f8ff1f8a9a744083afde1e4f43'),
  sageSkyNiche: p('/img/sage-and-sky/niche.jpg', 'A lit niche in sage tile', 'dc5d9c05a394d3a8d936beac725ebc9f'),
  sageSkyBrassTile: p('/img/sage-and-sky/brass-tile.jpg', 'Brass against glazed tile', 'abc6486cf0c90a64c50cf497ad418bba'),
  sageSkyMirror: p('/img/sage-and-sky/mirror.jpg', 'Arched mirror, glass sconces', '59a8005bec021e9f2efd35e110b6d870'),
  sageSkyTub: p('/img/sage-and-sky/tub.jpg', 'Tub, towel and walnut stool', 'e901444a7ac34d20eef73907d00e5c4b'),

  // Material samples
  walnut: p('/img/materials/walnut.jpg', 'Walnut veneer sample', 'efa2c2ef5d9e76f3dfe054f6305c1e25'),
  skyTile: p('/img/materials/sky-tile.jpg', 'Sky-blue glazed tile sample', '3538f44df192d97c818036ec2174c0e8'),
  sageTile: p('/img/materials/sage-tile.jpg', 'Sage glazed tile sample', '0e1cfc84035d31e4779ef0ddbe87b79e'),
  brass: p('/img/materials/brass.jpg', 'Brushed brass sample', '7ed6735faecf79bdad7ba51620de0f31'),
  quartzite: p('/img/materials/quartzite.jpg', 'Honed quartzite sample', '03cb88820c9d900480ce70c33dde2478'),
  whiteOak: p('/img/materials/white-oak.jpg', 'White oak sample', 'aa7b6717325478fd026a05193117a8bb'),
  plaster: p('/img/materials/plaster.jpg', 'Lime plaster sample', '39b02fbd3f1040032ddd389bfbd1be5e'),
  porcelain: p('/img/materials/porcelain.jpg', 'Porcelain floor sample', '6233ae75647e536fc29df946083e03bc'),
} satisfies Record<string, Photo>;
