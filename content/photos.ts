import type { Photo } from './types';

/**
 * Every photo the site uses, in one place. Put a file at `src` (under
 * public/) and it appears; until then the site shows a labelled placeholder.
 * `npm run photos` resizes originals from photos-src/ into these paths.
 * `canvas` is the matching picture's id on a design canvas: the first block
 * comes from "作品集 · 高奢排版方向", the project pages from
 * "个人作品集网站 · AI优化图片版".
 */
const p = (src: string, alt: string, canvas: string, position?: string): Photo => ({
  src,
  alt,
  canvas,
  ...(position ? { position } : {}),
});

/** One of Suzy's own material sample images (flat textures, trimmed to the
 *  sample's face by `npm run photos`). */
const sample = (src: string, alt: string): Photo => ({ src, alt });

/** A product shot on a plain background, shown whole (never cut off) on its
 *  own background colour, as printed by `npm run photos`. */
const product = (src: string, alt: string, ground: string): Photo => ({ src, alt, fit: 'contain', ground });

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
  plaster: p('/img/materials/plaster.jpg', 'Lime plaster sample', '39b02fbd3f1040032ddd389bfbd1be5e'),

  // stone-and-water
  stoneAndWaterHero: p('/img/stone-and-water/hero.jpg', 'Stone & Water — A dark, quiet kitchen that opens completely to the water', '6e97d8694d3c7dacc3252cd9a906027a', '60% 50%'),
  stoneAndWaterPoolGarden: p('/img/stone-and-water/pool-garden.jpg', 'Stone & Water — pool & garden', '859781f42dfc00636f8c1440bd026ec2'),
  stoneAndWaterKitchen: p('/img/stone-and-water/kitchen.jpg', 'Stone & Water — kitchen', '5654f5f1d70bf9bb4040e2ff9ded2a85'),
  stoneAndWaterPrimaryBath: p('/img/stone-and-water/primary-bath.jpg', 'Stone & Water — primary bath', '7601f5d9e2875ee2133a8e2f7bb0350b'),
  stoneAndWaterPrimaryBath2: p('/img/stone-and-water/primary-bath-2.jpg', 'Stone & Water — primary bath', 'b7abbc10416ebad333616ba39a5221ba'),
  stoneAndWaterFloorPlan: p('/img/stone-and-water/floor-plan.jpg', 'Stone & Water — floor plan', 'e4dc410ea6845798118adac146693cc2'),
  stoneAndWaterRearElevation: p('/img/stone-and-water/rear-elevation.jpg', 'Stone & Water — rear elevation', 'ab212879acef0fc3a735c53da886024b'),

  // quiet-walnut
  quietWalnutHero: p('/img/quiet-walnut/hero.jpg', 'Quiet Walnut — A home built from one material, so each room reads as a single quiet volume', '383fbb12c049ff745a32372943cc687e', '50% 55%'),
  quietWalnutKitchen: p('/img/quiet-walnut/kitchen.jpg', 'Quiet Walnut — kitchen', '3f709f86771446833ac3d7ac6a4c143f'),
  quietWalnutRangePantryWall: p('/img/quiet-walnut/range-pantry-wall.jpg', 'Quiet Walnut — range & pantry wall', '9f5baed5ac94b79df929fbf9e7f71065'),
  quietWalnutRangePantryWall2: p('/img/quiet-walnut/range-pantry-wall-2.jpg', 'Quiet Walnut — range & pantry wall', 'b25d0cbf9d34358ce82bb7f80a9380a7'),
  quietWalnutWallOvens: p('/img/quiet-walnut/wall-ovens.jpg', 'Quiet Walnut — wall ovens', '57291e41b7648ec9bdbbc4ddd3e844b4'),
  quietWalnutWallOvens2: p('/img/quiet-walnut/wall-ovens-2.jpg', 'Quiet Walnut — wall ovens', 'f99b0458b30205cc52af3c9d10b34d2c'),
  quietWalnutMarbleWall: p('/img/quiet-walnut/marble-wall.jpg', 'Quiet Walnut — marble wall', '7e382a50ad92cb293ff4cc2f700c50f2'),
  quietWalnutSinkWall: p('/img/quiet-walnut/sink-wall.jpg', 'Quiet Walnut — sink wall', '722f93d6467a6bfdc22440b344f0ab8f'),
  quietWalnutSinkWall2: p('/img/quiet-walnut/sink-wall-2.jpg', 'Quiet Walnut — sink wall', '7b5f2edf9010d96e96f21c816243468d'),
  quietWalnutPowderRoom: p('/img/quiet-walnut/powder-room.jpg', 'Quiet Walnut — powder room', '04c75c33b55973d23242bd6a2bdadb1e'),
  quietWalnutPowderRoom2: p('/img/quiet-walnut/powder-room-2.jpg', 'Quiet Walnut — powder room', '1c775c7816a96802fc128e91e612bc02'),
  quietWalnutGuestBath: p('/img/quiet-walnut/guest-bath.jpg', 'Quiet Walnut — guest bath', '88f384c6649918ee61f68a2aac58eb06'),
  quietWalnutPrimaryBath: p('/img/quiet-walnut/primary-bath.jpg', 'Quiet Walnut — primary bath', '919ee4c3053cb1eeded63cb93962e23c'),
  quietWalnutPrimaryBath2: p('/img/quiet-walnut/primary-bath-2.jpg', 'Quiet Walnut — primary bath', 'c531aadf4a690727d1014c104fa832b6'),
  quietWalnutFloorPlan: p('/img/quiet-walnut/floor-plan.jpg', 'Quiet Walnut — floor plan', 'c897680fec96f83a13be7ed4ed63e911'),

  // garden-light
  gardenLightLivingRoom: p('/img/garden-light/living-room.jpg', 'Garden Light — living room', '1aac2aa4942b5c4e635457945d43297a'),
  gardenLightLivingRoom2: p('/img/garden-light/living-room-2.jpg', 'Garden Light — living room', 'fc77d7671d0721f29d696d734cfd486c'),
  gardenLightKitchen: p('/img/garden-light/kitchen.jpg', 'Garden Light — kitchen', 'c85e9f41b9b7a07481dc6e3e73fc661e'),
  gardenLightKitchen2: p('/img/garden-light/kitchen-2.jpg', 'Garden Light — kitchen', '99f676fc795df911917ca22f2ef19a16'),
  gardenLightPrimaryBedroom: p('/img/garden-light/primary-bedroom.jpg', 'Garden Light — primary bedroom', 'dcfa4270a19b6ac132cf902f8636c747'),
  gardenLightPrimaryBedroom2: p('/img/garden-light/primary-bedroom-2.jpg', 'Garden Light — primary bedroom', '4325e7b1e8f9db66794074a4337e3bee'),

  // charcoal-and-brass
  charcoalAndBrassKitchen: p('/img/charcoal-and-brass/kitchen.jpg', 'Charcoal & Brass — kitchen', 'c4cf4d7caaec3a8db2f11433c2bbf363'),
  charcoalAndBrassLivingRoom: p('/img/charcoal-and-brass/living-room.jpg', 'Charcoal & Brass — living room', '64c5be60a1b094271878eda3c0cf8ea4'),
  charcoalAndBrassStudy: p('/img/charcoal-and-brass/study.jpg', 'Charcoal & Brass — study', 'afb872a3aa03be9375980324c5bf3c21'),
  charcoalAndBrassPrimaryBath: p('/img/charcoal-and-brass/primary-bath.jpg', 'Charcoal & Brass — primary bath', '2769f1769cf12b9d7bb07b8b453f107a'),
  charcoalAndBrassGuestBath: p('/img/charcoal-and-brass/guest-bath.jpg', 'Charcoal & Brass — guest bath', 'b1656f86827efd03f3fb0b179cfca644'),
  charcoalAndBrassHallBath: p('/img/charcoal-and-brass/hall-bath.jpg', 'Charcoal & Brass — hall bath', 'd9d7fb4db6cf8377434e4c285757273b'),

  // modern-classic
  modernClassicKitchenDining: p('/img/modern-classic/kitchen-dining.jpg', 'Modern Classic — kitchen & dining', '0c9f1241695a21e74bc5fb88840b9b99'),
  modernClassicKitchenDining2: p('/img/modern-classic/kitchen-dining-2.jpg', 'Modern Classic — kitchen & dining', '6c02c60481d2da025c04d0881476327e'),
  modernClassicLivingRoom: p('/img/modern-classic/living-room.jpg', 'Modern Classic — living room', '631efbfcba190c89923d74834be9c9f7'),
  modernClassicBathrooms: p('/img/modern-classic/bathrooms.jpg', 'Modern Classic — bathrooms', '709fb9ff04282d048187a22d9937917e'),
  modernClassicBathrooms2: p('/img/modern-classic/bathrooms-2.jpg', 'Modern Classic — bathrooms', 'f289a388275f22ead632013e56073bc3'),
  modernClassicGameRoom: p('/img/modern-classic/game-room.jpg', 'Modern Classic — game room', 'f40559ae1124639ba268daa8718255bf'),
  modernClassicGameRoom2: p('/img/modern-classic/game-room-2.jpg', 'Modern Classic — game room', 'c64370771f8e7a0df90ae12900fc1c8b'),

  // sunlit-oak
  sunlitOakHero: p('/img/sunlit-oak/hero.jpg', 'Sunlit Oak — Pale oak and quartz, in a kitchen opened to the morning sun', '85507b87fa7469cbe3f59c4c28614529', '50% 60%'),
  sunlitOakGalley: p('/img/sunlit-oak/galley.jpg', 'Sunlit Oak — galley', '0a7f6b8f19f76151aa1c48cbee158a66'),

  // clean-lines
  cleanLinesHero: p('/img/clean-lines/hero.jpg', 'Clean Lines — A simple kitchen, drawn with as few lines as possible', 'd00eb113b88aec7207eaf57a85dd12bb', '50% 55%'),
  cleanLinesCookingWall: p('/img/clean-lines/cooking-wall.jpg', 'Clean Lines — cooking wall', '6a5bde65d630c149814a6838e9520bff'),

  // sunny-side
  sunnySideDiningRoom: p('/img/sunny-side/dining-room.jpg', 'Sunny Side — dining room', '326f0a7fb812d144423f6c5f1284088d'),
  sunnySideEntry: p('/img/sunny-side/entry.jpg', 'Sunny Side — entry', '5939d25f6181516777a8a0e074c9b108'),
  sunnySideRestroom: p('/img/sunny-side/restroom.jpg', 'Sunny Side — restroom', 'c7c10d57762bf32bca662b0f687aa0fe'),

  // warm-shadow
  warmShadowWorkArea: p('/img/warm-shadow/work-area.jpg', 'Warm Shadow — work area', '071a8ea5db9fecd1598f6c9264bb73d3'),
  warmShadowMaterialLibrary: p('/img/warm-shadow/material-library.jpg', 'Warm Shadow — material library', '2334433246ad72a1aaeb7ea678a2e732'),
  warmShadowConsultation: p('/img/warm-shadow/consultation.jpg', 'Warm Shadow — consultation', '93f98cf3f11ed3df76f7bdd27a047dcf'),

  // soft-glow
  softGlowHero: p('/img/soft-glow/hero.jpg', 'Soft Glow — Plaster, pale wood and soft light for a calm arrival', '3dd3f9c4881ed86f956c52420bc28dc1', '50% 60%'),

  // cocoa-lounge
  cocoaLoungeHero: p('/img/cocoa-lounge/hero.jpg', 'Cocoa Lounge — A chocolate shop that invites you to stay', '722f9e4be6ccfd08a27cb1a89f7e6438', '50% 72%'),

  // quiet-drape
  quietDrapeHero: p('/img/quiet-drape/hero.jpg', 'Quiet Drape — Fabric, shown the way it lives at home', 'c31cb87bcfca3be32554bf0ec75f6400', '50% 55%'),
  quietDrapeConsultation: p('/img/quiet-drape/consultation.jpg', 'Quiet Drape — consultation', '2351a1f2e92f25e8f6887fa78ffe9636'),
  quietDrapeEventSpace: p('/img/quiet-drape/event-space.jpg', 'Quiet Drape — event space', 'e34cc37f9d8a1ea1b745628c27e06d02'),
  quietDrapeSampleArea: p('/img/quiet-drape/sample-area.jpg', 'Quiet Drape — sample area', 'bfd9261d644b517dd89ce3eef970953e'),
  quietDrapeStorefront: p('/img/quiet-drape/storefront.jpg', 'Quiet Drape — storefront', 'fda3ec834bea5a0a32b49fc8e254ee94'),

  // soft-light
  softLightKitchen: p('/img/soft-light/kitchen.jpg', 'Soft Light — kitchen', 'c0da8310beb5c82dc4e6e5453c47a3f2'),
  softLightLivingRoom: p('/img/soft-light/living-room.jpg', 'Soft Light — living room', '583557b33044de48f18550f900f2c69f'),
  softLightGallery: p('/img/soft-light/gallery.jpg', 'Soft Light — gallery', '85599c37098b3e9787d5fa588f8f9e05'),
  softLightPrimaryBath: p('/img/soft-light/primary-bath.jpg', 'Soft Light — primary bath', '25db0fcae79f7c69205a7009c2af5a1a'),
  softLightBedroom: p('/img/soft-light/bedroom.jpg', 'Soft Light — bedroom', 'bf184e8dae37cd5fc4795923456d2db3'),
  softLightBedroom2: p('/img/soft-light/bedroom-2.jpg', 'Soft Light — bedroom', '75a0fbf032009e6852513c6e796bee4e'),

  // Material samples cropped from each project's own photos (npm run photos).
  quietWalnutMatWalnut: p('/img/quiet-walnut/materials/walnut.jpg', 'Quiet Walnut — Walnut veneer sample', '7e382a50ad92cb293ff4cc2f700c50f2'),
  quietWalnutMatVeinedStone: p('/img/quiet-walnut/materials/veined-stone.jpg', 'Quiet Walnut — Veined feature stone sample', '7e382a50ad92cb293ff4cc2f700c50f2'),
  quietWalnutMatOnyx: p('/img/quiet-walnut/materials/onyx.jpg', 'Quiet Walnut — Backlit honey onyx sample', '1c775c7816a96802fc128e91e612bc02'),
  quietWalnutMatPorcelain: p('/img/quiet-walnut/materials/porcelain.jpg', 'Quiet Walnut — Grey porcelain sample', 'c531aadf4a690727d1014c104fa832b6'),
  quietWalnutMatQuartz: p('/img/quiet-walnut/materials/quartz.jpg', 'Quiet Walnut — White quartz sample', '57291e41b7648ec9bdbbc4ddd3e844b4'),
  quietWalnutMatOakFloor: p('/img/quiet-walnut/materials/oak-floor.jpg', 'Quiet Walnut — Oak floor sample', '7b5f2edf9010d96e96f21c816243468d'),
  gardenLightMatWhiteOak: p('/img/garden-light/materials/white-oak.jpg', 'Garden Light — White oak sample', 'c85e9f41b9b7a07481dc6e3e73fc661e'),
  gardenLightMatBoucle: p('/img/garden-light/materials/boucle.jpg', 'Garden Light — Cream bouclé sample', '1aac2aa4942b5c4e635457945d43297a'),
  gardenLightMatMarble: p('/img/garden-light/materials/marble.jpg', 'Garden Light — Soft marble sample', 'c85e9f41b9b7a07481dc6e3e73fc661e'),
  gardenLightMatRug: p('/img/garden-light/materials/rug.jpg', 'Garden Light — Woven wool rug sample', 'c85e9f41b9b7a07481dc6e3e73fc661e'),
  gardenLightMatOakFloor: p('/img/garden-light/materials/oak-floor.jpg', 'Garden Light — Light oak floor sample', 'dcfa4270a19b6ac132cf902f8636c747'),
  gardenLightMatSheer: p('/img/garden-light/materials/sheer.jpg', 'Garden Light — Sheer linen sample', 'dcfa4270a19b6ac132cf902f8636c747'),
  sunnySideMatYolk: p('/img/sunny-side/materials/yolk.jpg', 'Sunny Side — Yolk yellow sample', 'cc2bca2f37ac4c45c5909d3c6b560393'),
  sunnySideMatOakSlats: p('/img/sunny-side/materials/oak-slats.jpg', 'Sunny Side — Oak slats sample', '326f0a7fb812d144423f6c5f1284088d'),
  sunnySideMatOlive: p('/img/sunny-side/materials/olive.jpg', 'Sunny Side — Olive green sample', 'c7c10d57762bf32bca662b0f687aa0fe'),
  sunnySideMatDotTile: p('/img/sunny-side/materials/dot-tile.jpg', 'Sunny Side — Yellow circle tile sample', 'c7c10d57762bf32bca662b0f687aa0fe'),
  sunnySideMatFloor: p('/img/sunny-side/materials/floor.jpg', 'Sunny Side — Dotted floor tile sample', '5939d25f6181516777a8a0e074c9b108'),
  sunnySideMatStone: p('/img/sunny-side/materials/stone.jpg', 'Sunny Side — Stacked stone sample', 'cc2bca2f37ac4c45c5909d3c6b560393'),
  warmShadowMatDarkTimber: p('/img/warm-shadow/materials/dark-timber.jpg', 'Warm Shadow — Dark timber sample', '071a8ea5db9fecd1598f6c9264bb73d3'),
  warmShadowMatBlackStone: p('/img/warm-shadow/materials/black-stone.jpg', 'Warm Shadow — Black stone sample', 'f3a9b9857fcf31c57cb1a686e7da64c1'),
  warmShadowMatPaleOak: p('/img/warm-shadow/materials/pale-oak.jpg', 'Warm Shadow — Pale oak sample', '071a8ea5db9fecd1598f6c9264bb73d3'),
  warmShadowMatWoodCeiling: p('/img/warm-shadow/materials/wood-ceiling.jpg', 'Warm Shadow — Wood ceiling sample', '071a8ea5db9fecd1598f6c9264bb73d3'),
  warmShadowMatSamples: p('/img/warm-shadow/materials/samples.jpg', 'Warm Shadow — Stone library sample', '2334433246ad72a1aaeb7ea678a2e732'),
  warmShadowMatConcrete: p('/img/warm-shadow/materials/concrete.jpg', 'Warm Shadow — Polished concrete sample', '93f98cf3f11ed3df76f7bdd27a047dcf'),
  softGlowMatPlaster: p('/img/soft-glow/materials/plaster.jpg', 'Soft Glow — Lime plaster sample', '3dd3f9c4881ed86f956c52420bc28dc1'),
  softGlowMatTerrazzo: p('/img/soft-glow/materials/terrazzo.jpg', 'Soft Glow — Terrazzo sample', '3dd3f9c4881ed86f956c52420bc28dc1'),
  softGlowMatFluted: p('/img/soft-glow/materials/fluted.jpg', 'Soft Glow — Fluted plaster sample', '3dd3f9c4881ed86f956c52420bc28dc1'),
  softGlowMatPaleWood: p('/img/soft-glow/materials/pale-wood.jpg', 'Soft Glow — Pale wood sample', '3dd3f9c4881ed86f956c52420bc28dc1'),
  softGlowMatLinen: p('/img/soft-glow/materials/linen.jpg', 'Soft Glow — Linen upholstery sample', '3dd3f9c4881ed86f956c52420bc28dc1'),
  cocoaLoungeMatCoffered: p('/img/cocoa-lounge/materials/coffered.jpg', 'Cocoa Lounge — Coffered wood ceiling sample', '722f9e4be6ccfd08a27cb1a89f7e6438'),
  cocoaLoungeMatBoucle: p('/img/cocoa-lounge/materials/boucle.jpg', 'Cocoa Lounge — Bouclé sample', '722f9e4be6ccfd08a27cb1a89f7e6438'),
  cocoaLoungeMatHerringbone: p('/img/cocoa-lounge/materials/herringbone.jpg', 'Cocoa Lounge — Herringbone oak sample', '722f9e4be6ccfd08a27cb1a89f7e6438'),
  cocoaLoungeMatCocoa: p('/img/cocoa-lounge/materials/cocoa.jpg', 'Cocoa Lounge — Cocoa wood sample', '722f9e4be6ccfd08a27cb1a89f7e6438'),
  cocoaLoungeMatLimewash: p('/img/cocoa-lounge/materials/limewash.jpg', 'Cocoa Lounge — Limewash sample', '722f9e4be6ccfd08a27cb1a89f7e6438'),
  cocoaLoungeMatCopper: p('/img/cocoa-lounge/materials/copper.jpg', 'Cocoa Lounge — Copper and glass sample', '722f9e4be6ccfd08a27cb1a89f7e6438'),
  quietDrapeMatSheer: p('/img/quiet-drape/materials/sheer.jpg', 'Quiet Drape — Sheer fabric sample', 'c31cb87bcfca3be32554bf0ec75f6400'),
  quietDrapeMatLibrary: p('/img/quiet-drape/materials/library.jpg', 'Quiet Drape — Fabric library sample', '2351a1f2e92f25e8f6887fa78ffe9636'),
  quietDrapeMatOak: p('/img/quiet-drape/materials/oak.jpg', 'Quiet Drape — Pale oak shelving sample', '2351a1f2e92f25e8f6887fa78ffe9636'),
  quietDrapeMatStripe: p('/img/quiet-drape/materials/stripe.jpg', 'Quiet Drape — Striped sample tables sample', 'bfd9261d644b517dd89ce3eef970953e'),
  quietDrapeMatShades: p('/img/quiet-drape/materials/shades.jpg', 'Quiet Drape — Roman shade samples sample', 'bfd9261d644b517dd89ce3eef970953e'),
  quietDrapeMatConcrete: p('/img/quiet-drape/materials/concrete.jpg', 'Quiet Drape — Polished concrete sample', 'c31cb87bcfca3be32554bf0ec75f6400'),
  // Sage & Sky: Suzy's material samples, in her numbering (Drive, December 2026)
  sageSkyMatWhiteMarble: sample('/img/sage-and-sky/materials/white-marble.jpg', 'Sage & Sky — White Marble sample'),
  sageSkyMatWalnutCabinetVeneer: sample('/img/sage-and-sky/materials/walnut-cabinet-veneer.jpg', 'Sage & Sky — Walnut Cabinet Veneer sample'),
  sageSkyMatBlueGlazedTile: sample('/img/sage-and-sky/materials/blue-glazed-tile.jpg', 'Sage & Sky — Blue Glazed Tile sample'),
  sageSkyMatSageGreenTile: sample('/img/sage-and-sky/materials/sage-green-tile.jpg', 'Sage & Sky — Sage Green Tile sample'),
  sageSkyMatGreigeFloorTile: sample('/img/sage-and-sky/materials/greige-floor-tile.jpg', 'Sage & Sky — Greige Floor Tile sample'),
  sageSkyMatWalnutBrassLightingAndHardware: product('/img/sage-and-sky/materials/walnut-brass-lighting-and-hardware.jpg', 'Sage & Sky — Walnut Brass Lighting and Hardware sample', '#FEFEFE'),
  sageSkyMatLightOakFlooring: sample('/img/sage-and-sky/materials/light-oak-flooring.jpg', 'Sage & Sky — Light Oak Flooring sample'),
  // Stone & Water: Suzy's material samples, in her numbering (Drive, December 2026)
  stoneAndWaterMatBlackGoldIslandSlab: sample('/img/stone-and-water/materials/black-gold-island-slab.jpg', 'Stone & Water — Black Gold Island Slab sample'),
  stoneAndWaterMatBathroomGoldVeinStone: sample('/img/stone-and-water/materials/bathroom-gold-vein-stone.jpg', 'Stone & Water — Bathroom Gold Vein Stone sample'),
  stoneAndWaterMatWalnutVeneer: sample('/img/stone-and-water/materials/walnut-veneer.jpg', 'Stone & Water — Walnut Veneer sample'),
  stoneAndWaterMatBeigeFloorTile: sample('/img/stone-and-water/materials/beige-floor-tile.jpg', 'Stone & Water — Beige Floor Tile sample'),
  stoneAndWaterMatWoodLookShowerTile: sample('/img/stone-and-water/materials/wood-look-shower-tile.jpg', 'Stone & Water — Wood Look Shower Tile sample'),
  stoneAndWaterMatBrassRainShower: product('/img/stone-and-water/materials/brass-rain-shower.jpg', 'Stone & Water — Brass Rain Shower sample', '#F9F8F8'),
  stoneAndWaterMatAlabasterPendant: product('/img/stone-and-water/materials/alabaster-pendant.jpg', 'Stone & Water — Alabaster Pendant sample', '#F8F7F6'),
  stoneAndWaterMatExteriorMasonry: sample('/img/stone-and-water/materials/exterior-masonry.jpg', 'Stone & Water — Exterior Masonry sample'),
  stoneAndWaterMatCharcoalRoofTile: sample('/img/stone-and-water/materials/charcoal-roof-tile.jpg', 'Stone & Water — Charcoal Roof Tile sample'),
  stoneAndWaterMatIvoryStucco: sample('/img/stone-and-water/materials/ivory-stucco.jpg', 'Stone & Water — Ivory Stucco sample'),
  // Soft Light: Suzy's material samples, in her numbering (Drive, December 2026)
  softLightMatWalnutCabinetVeneer: sample('/img/soft-light/materials/walnut-cabinet-veneer.jpg', 'Soft Light — Walnut Cabinet Veneer sample'),
  softLightMatFlutedWalnutIsland: sample('/img/soft-light/materials/fluted-walnut-island.jpg', 'Soft Light — Fluted Walnut Island sample'),
  softLightMatDarkWalnutFlooring: sample('/img/soft-light/materials/dark-walnut-flooring.jpg', 'Soft Light — Dark Walnut Flooring sample'),
  softLightMatCreamKitchenStone: sample('/img/soft-light/materials/cream-kitchen-stone.jpg', 'Soft Light — Cream Kitchen Stone sample'),
  softLightMatGrayVeinedFireplaceAndShowerMarble: sample('/img/soft-light/materials/gray-veined-fireplace-and-shower-marble.jpg', 'Soft Light — Gray Veined Fireplace and Shower Marble sample'),
  softLightMatLightOakMillwork: sample('/img/soft-light/materials/light-oak-millwork.jpg', 'Soft Light — Light Oak Millwork sample'),
  softLightMatLightOakFlooring: sample('/img/soft-light/materials/light-oak-flooring.jpg', 'Soft Light — Light Oak Flooring sample'),
  softLightMatIvoryRibbedWallTile: sample('/img/soft-light/materials/ivory-ribbed-wall-tile.jpg', 'Soft Light — Ivory Ribbed Wall Tile sample'),
  softLightMatBeigeTerrazzoFloorTile: sample('/img/soft-light/materials/beige-terrazzo-floor-tile.jpg', 'Soft Light — Beige Terrazzo Floor Tile sample'),
  softLightMatBrassSquareRainShower: product('/img/soft-light/materials/brass-square-rain-shower.jpg', 'Soft Light — Brass Square Rain Shower sample', '#FEFEFE'),
  softLightMatSculpturalBrassPendant: product('/img/soft-light/materials/sculptural-brass-pendant.jpg', 'Soft Light — Sculptural Brass Pendant sample', '#FEFEFE'),
  softLightMatIvoryBoucleFabric: sample('/img/soft-light/materials/ivory-boucle-fabric.jpg', 'Soft Light — Ivory Boucle Fabric sample'),
  // Charcoal & Brass: Suzy's material samples, in her numbering (Drive, December 2026)
  charcoalAndBrassMatWhiteMarbleKitchenSlab: sample('/img/charcoal-and-brass/materials/white-marble-kitchen-slab.jpg', 'Charcoal & Brass — White Marble Kitchen Slab sample'),
  charcoalAndBrassMatCharcoalShakerCabinet: sample('/img/charcoal-and-brass/materials/charcoal-shaker-cabinet.jpg', 'Charcoal & Brass — Charcoal Shaker Cabinet sample'),
  charcoalAndBrassMatWarmWhiteShakerCabinet: sample('/img/charcoal-and-brass/materials/warm-white-shaker-cabinet.jpg', 'Charcoal & Brass — Warm White Shaker Cabinet sample'),
  charcoalAndBrassMatNaturalOakFlooring: sample('/img/charcoal-and-brass/materials/natural-oak-flooring.jpg', 'Charcoal & Brass — Natural Oak Flooring sample'),
  charcoalAndBrassMatFineVeinedShowerWallTile: sample('/img/charcoal-and-brass/materials/fine-veined-shower-wall-tile.jpg', 'Charcoal & Brass — Fine Veined Shower Wall Tile sample'),
  charcoalAndBrassMatBlackWhiteVeinVanityStone: sample('/img/charcoal-and-brass/materials/black-white-vein-vanity-stone.jpg', 'Charcoal & Brass — Black White Vein Vanity Stone sample'),
  charcoalAndBrassMatGreigeVanityStone: sample('/img/charcoal-and-brass/materials/greige-vanity-stone.jpg', 'Charcoal & Brass — Greige Vanity Stone sample'),
  charcoalAndBrassMatWarmBeigeVanityStone: sample('/img/charcoal-and-brass/materials/warm-beige-vanity-stone.jpg', 'Charcoal & Brass — Warm Beige Vanity Stone sample'),
  charcoalAndBrassMatCharcoalFlutedCabinet: sample('/img/charcoal-and-brass/materials/charcoal-fluted-cabinet.jpg', 'Charcoal & Brass — Charcoal Fluted Cabinet sample'),
  charcoalAndBrassMatOakFlutedCabinet: sample('/img/charcoal-and-brass/materials/oak-fluted-cabinet.jpg', 'Charcoal & Brass — Oak Fluted Cabinet sample'),
  charcoalAndBrassMatTaupeGrayFloorTile: sample('/img/charcoal-and-brass/materials/taupe-gray-floor-tile.jpg', 'Charcoal & Brass — Taupe Gray Floor Tile sample'),
  charcoalAndBrassMatBrassGlobeVanityLight: product('/img/charcoal-and-brass/materials/brass-globe-vanity-light.jpg', 'Charcoal & Brass — Brass Globe Vanity Light sample', '#FDFDFD'),
  // Modern Classic: Suzy's material samples, in her numbering (Drive, December 2026)
  modernClassicMatWhiteMarbleCountertop: sample('/img/modern-classic/materials/white-marble-countertop.jpg', 'Modern Classic — White Marble Countertop sample'),
  modernClassicMatCharcoalShakerCabinet: sample('/img/modern-classic/materials/charcoal-shaker-cabinet.jpg', 'Modern Classic — Charcoal Shaker Cabinet sample'),
  modernClassicMatWarmWhiteCabinet: sample('/img/modern-classic/materials/warm-white-cabinet.jpg', 'Modern Classic — Warm White Cabinet sample'),
  modernClassicMatWhiteHerringboneTile: sample('/img/modern-classic/materials/white-herringbone-tile.jpg', 'Modern Classic — White Herringbone Tile sample'),
  modernClassicMatNaturalOakFlooring: sample('/img/modern-classic/materials/natural-oak-flooring.jpg', 'Modern Classic — Natural Oak Flooring sample'),
  modernClassicMatIvoryWaveWallTile: sample('/img/modern-classic/materials/ivory-wave-wall-tile.jpg', 'Modern Classic — Ivory Wave Wall Tile sample'),
  modernClassicMatBeigeStoneFloorTile: sample('/img/modern-classic/materials/beige-stone-floor-tile.jpg', 'Modern Classic — Beige Stone Floor Tile sample'),
  modernClassicMatBrassGlassChandelier: product('/img/modern-classic/materials/brass-glass-chandelier.jpg', 'Modern Classic — Brass Glass Chandelier sample', '#FEFEFE'),
  modernClassicMatClearGlobePendant: product('/img/modern-classic/materials/clear-globe-pendant.jpg', 'Modern Classic — Clear Globe Pendant sample', '#FEFEFE'),
  // Sunlit Oak: Suzy's material samples, in her numbering (Drive, December 2026)
  sunlitOakMatOakCabinetVeneer: sample('/img/sunlit-oak/materials/oak-cabinet-veneer.jpg', 'Sunlit Oak — Oak Cabinet Veneer sample'),
  sunlitOakMatWarmWhiteCabinetDoor: sample('/img/sunlit-oak/materials/warm-white-cabinet-door.jpg', 'Sunlit Oak — Warm White Cabinet Door sample'),
  sunlitOakMatIvoryTravertineIsland: sample('/img/sunlit-oak/materials/ivory-travertine-island.jpg', 'Sunlit Oak — Ivory Travertine Island sample'),
  sunlitOakMatVeinCutBacksplash: sample('/img/sunlit-oak/materials/vein-cut-backsplash.jpg', 'Sunlit Oak — Vein Cut Backsplash sample'),
  sunlitOakMatOakFlooring: sample('/img/sunlit-oak/materials/oak-flooring.jpg', 'Sunlit Oak — Oak Flooring sample'),
  sunlitOakMatBrassCabinetHardware: product('/img/sunlit-oak/materials/brass-cabinet-hardware.jpg', 'Sunlit Oak — Brass Cabinet Hardware sample', '#FEFEFE'),
  // Clean Lines: Suzy's material samples, in her numbering (Drive, December 2026)
  cleanLinesMatOakCabinetDoor: sample('/img/clean-lines/materials/oak-cabinet-door.jpg', 'Clean Lines — Oak Cabinet Door sample'),
  cleanLinesMatMatteWarmWhitePanel: sample('/img/clean-lines/materials/matte-warm-white-panel.jpg', 'Clean Lines — Matte Warm White Panel sample'),
  cleanLinesMatIvorySpeckledCountertop: sample('/img/clean-lines/materials/ivory-speckled-countertop.jpg', 'Clean Lines — Ivory Speckled Countertop sample'),
  cleanLinesMatOakPlankFlooring: sample('/img/clean-lines/materials/oak-plank-flooring.jpg', 'Clean Lines — Oak Plank Flooring sample'),
  cleanLinesMatWoodCapPendant: product('/img/clean-lines/materials/wood-cap-pendant.jpg', 'Clean Lines — Wood Cap Pendant sample', '#FEFEFE'),
  cleanLinesMatBrushedNickelFaucet: product('/img/clean-lines/materials/brushed-nickel-faucet.jpg', 'Clean Lines — Brushed Nickel Faucet sample', '#FEFEFE'),
} satisfies Record<string, Photo>;
