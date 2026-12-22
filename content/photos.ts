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
  sageSkyGuestBath: { src: '/img/sage-and-sky/guest-bath.jpg', alt: 'Sage and Sky — guest bath with a navy glazed-tile shower and walnut vanity' },
  sageSkyEnsuiteBath: { src: '/img/sage-and-sky/ensuite-bath.jpg', alt: 'Sage and Sky — white bath with a patterned tile column, tub and double vanity' },
  stoneAndWaterTravertineBath: { src: '/img/stone-and-water/travertine-bath.jpg', alt: 'Stone & Water — travertine bath with a fluted stone wall, oval tub and oak vanity' },
  stoneAndWaterTravertineBath2: { src: '/img/stone-and-water/travertine-bath-2.jpg', alt: 'Stone & Water — travertine tub and walk-in shower beside a tall window' },
  sunnySideAxo: { src: '/img/sunny-side/axo.jpg', alt: 'Sunny Side — axonometric view of the restaurant: kitchen, counter, dining room and restroom' },
  sunnySideFloorPlan: { src: '/img/sunny-side/floor-plan.jpg', alt: 'Sunny Side — floor plan' },
  softGlowAxo: { src: '/img/soft-glow/axo.jpg', alt: 'Soft Glow — axonometric view of the spa: reception, three treatment rooms, staff room and restroom' },
  softGlowFloorPlan: { src: '/img/soft-glow/floor-plan.jpg', alt: 'Soft Glow — floor plan' },
  warmShadowAxo: { src: '/img/warm-shadow/axo.jpg', alt: 'Warm Shadow — axonometric view of the office: material library, kitchen showroom, meeting room and office' },
  warmShadowFloorPlan: { src: '/img/warm-shadow/floor-plan.jpg', alt: 'Warm Shadow — floor plan' },
  quietDrapeFloorPlan: { src: '/img/quiet-drape/floor-plan.jpg', alt: 'Quiet Drape — floor plan' },
  cocoaLoungeFloorPlan: { src: '/img/cocoa-lounge/floor-plan.jpg', alt: 'Cocoa Lounge — floor plan' },
  sageSkyPrimaryBathAxo: { src: '/img/sage-and-sky/primary-bath-axo.jpg', alt: 'Sage and Sky — axonometric view of the primary bath: arched sage-tile shower, tub and double vanity' },
  gardenLightPrimaryBath: { src: '/img/garden-light/primary-bath.jpg', alt: 'Garden Light — primary bath with a freestanding tub and fluted oak double vanity' },
  gardenLightHallBath: { src: '/img/garden-light/hall-bath.jpg', alt: 'Garden Light — bath under a skylight with a herringbone oak vanity' },
  gardenLightGuestBath: { src: '/img/garden-light/guest-bath.jpg', alt: 'Garden Light — guest bath with a framed glass shower and oak niche shelves' },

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
  charcoalAndBrassPrimaryVanity: { src: '/img/charcoal-and-brass/primary-vanity.jpg', alt: 'Charcoal & Brass — primary bath double vanity', position: '43% 50%' },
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
  softGlowHero: { src: '/img/soft-glow/hero.jpg', alt: 'Soft Glow — a white marble reception desk under a crystal ring chandelier' },
  softGlowReception: { src: '/img/soft-glow/reception.jpg', alt: 'Soft Glow — reception and lounge, with oak shelves and a travertine table' },
  softGlowLounge: { src: '/img/soft-glow/lounge.jpg', alt: 'Soft Glow — a curved bouclé sofa by the street window' },
  softGlowStorefront: { src: '/img/soft-glow/storefront.jpg', alt: 'Soft Glow — the green brick storefront with gold lettering' },
  softGlowReception2: { src: '/img/soft-glow/reception-2.jpg', alt: 'Soft Glow — the marble desk with orchids under the chandelier' },
  softGlowLoungeSun: { src: '/img/soft-glow/lounge-sun.jpg', alt: 'Soft Glow — afternoon sun on the bouclé sofa' },
  softGlowShelves: { src: '/img/soft-glow/shelves.jpg', alt: 'Soft Glow — lit floating shelves with prints, books and skincare' },
  softGlowTreatmentRoom: { src: '/img/soft-glow/treatment-room.jpg', alt: 'Soft Glow — treatment chair and grey oak-grain cabinetry' },
  softGlowFacialRoom: { src: '/img/soft-glow/facial-room.jpg', alt: 'Soft Glow — facial room with a treatment bed and track lights' },
  softGlowLaserSuite: { src: '/img/soft-glow/laser-suite.jpg', alt: 'Soft Glow — laser suite with a travertine side table and armchair' },
  // Soft Glow material board: no design-selection samples, so flat CC0
  // textures matched to the photos (ambientCG Marble005, Travertine009,
  // WoodFloor062, Fabric019; Poly Haven laminate_floor_02).
  softGlowMatWhiteMarble: sample('/img/soft-glow/materials/white-marble.jpg', 'Soft Glow — white marble with grey veining'),
  softGlowMatTravertine: sample('/img/soft-glow/materials/travertine.jpg', 'Soft Glow — vein-cut travertine'),
  softGlowMatIvoryBoucle: sample('/img/soft-glow/materials/ivory-boucle.jpg', 'Soft Glow — ivory bouclé'),
  softGlowMatGreigeWoodFloor: sample('/img/soft-glow/materials/greige-wood-floor.jpg', 'Soft Glow — greige wood-look plank floor'),
  softGlowMatWarmOak: sample('/img/soft-glow/materials/warm-oak.jpg', 'Soft Glow — warm oak'),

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
  sageSkyMatBeigeMarble: sample('/img/sage-and-sky/materials/beige-marble.jpg', 'Sage & Sky — Beige Marble sample'),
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
  // Quiet Walnut: Suzy's material samples, in her numbering (Drive, December 2026)
  quietWalnutMatWalnutCabinetVeneer: sample('/img/quiet-walnut/materials/walnut-cabinet-veneer.jpg', 'Quiet Walnut — Walnut Cabinet Veneer sample'),
  quietWalnutMatBrownWhiteBrecciaStone: sample('/img/quiet-walnut/materials/brown-white-breccia-stone.jpg', 'Quiet Walnut — Brown White Breccia Stone sample'),
  quietWalnutMatIvoryIslandStone: sample('/img/quiet-walnut/materials/ivory-island-stone.jpg', 'Quiet Walnut — Ivory Island Stone sample'),
  quietWalnutMatBacklitHoneyOnyx: sample('/img/quiet-walnut/materials/backlit-honey-onyx.jpg', 'Quiet Walnut — Backlit Honey Onyx sample'),
  quietWalnutMatWarmOakFlooring: sample('/img/quiet-walnut/materials/warm-oak-flooring.jpg', 'Quiet Walnut — Warm Oak Flooring sample'),
  quietWalnutMatGrayStoneWallTile: sample('/img/quiet-walnut/materials/gray-stone-wall-tile.jpg', 'Quiet Walnut — Gray Stone Wall Tile sample'),
  quietWalnutMatIvoryStoneFloorTile: sample('/img/quiet-walnut/materials/ivory-stone-floor-tile.jpg', 'Quiet Walnut — Ivory Stone Floor Tile sample'),
  quietWalnutMatLinearCrystalChandelier: product('/img/quiet-walnut/materials/linear-crystal-chandelier.jpg', 'Quiet Walnut — Linear Crystal Chandelier sample', '#FEFEFE'),
  quietWalnutMatTripleGlassGlobePendant: product('/img/quiet-walnut/materials/triple-glass-globe-pendant.jpg', 'Quiet Walnut — Triple Glass Globe Pendant sample', '#FEFEFE'),
  // Garden Light: Suzy's material samples, in her numbering (Drive, December 2026)
  gardenLightMatLightOakCabinetVeneer: sample('/img/garden-light/materials/light-oak-cabinet-veneer.jpg', 'Garden Light — Light Oak Cabinet Veneer sample'),
  gardenLightMatNaturalOakFlooring: sample('/img/garden-light/materials/natural-oak-flooring.jpg', 'Garden Light — Natural Oak Flooring sample'),
  gardenLightMatGoldVeinedMarbleBacksplash: sample('/img/garden-light/materials/gold-veined-marble-backsplash.jpg', 'Garden Light — Gold Veined Marble Backsplash sample'),
  gardenLightMatIvoryIslandStone: sample('/img/garden-light/materials/ivory-island-stone.jpg', 'Garden Light — Ivory Island Stone sample'),
  gardenLightMatCreamTravertine: sample('/img/garden-light/materials/cream-travertine.jpg', 'Garden Light — Cream Travertine sample'),
  gardenLightMatIvoryBoucleFabric: sample('/img/garden-light/materials/ivory-boucle-fabric.jpg', 'Garden Light — Ivory Boucle Fabric sample'),
  gardenLightMatBeigeLinenCurtains: sample('/img/garden-light/materials/beige-linen-curtains.jpg', 'Garden Light — Beige Linen Curtains sample'),
  gardenLightMatBrassFourGlobePendant: product('/img/garden-light/materials/brass-four-globe-pendant.jpg', 'Garden Light — Brass Four Globe Pendant sample', '#FEFEFE'),
  gardenLightMatMushroomTableLamp: product('/img/garden-light/materials/mushroom-table-lamp.jpg', 'Garden Light — Mushroom Table Lamp sample', '#FEFEFE'),
  // Sunny Side: Suzy's material samples, in her numbering (Drive, December 2026)
  sunnySideMatLightOakVeneer: sample('/img/sunny-side/materials/light-oak-veneer.jpg', 'Sunny Side — Light Oak Veneer sample'),
  sunnySideMatOakSlatWallPanel: sample('/img/sunny-side/materials/oak-slat-wall-panel.jpg', 'Sunny Side — Oak Slat Wall Panel sample'),
  sunnySideMatCreamGlazedCounterTile: sample('/img/sunny-side/materials/cream-glazed-counter-tile.jpg', 'Sunny Side — Cream Glazed Counter Tile sample'),
  sunnySideMatWhiteGoldVeinedMarble: sample('/img/sunny-side/materials/white-gold-veined-marble.jpg', 'Sunny Side — White Gold Veined Marble sample'),
  sunnySideMatOliveGreenSquareTile: sample('/img/sunny-side/materials/olive-green-square-tile.jpg', 'Sunny Side — Olive Green Square Tile sample'),
  sunnySideMatGreenWhiteHexMosaic: sample('/img/sunny-side/materials/green-white-hex-mosaic.jpg', 'Sunny Side — Green White Hex Mosaic sample'),
  sunnySideMatEggYolkYellowPaint: sample('/img/sunny-side/materials/egg-yolk-yellow-paint.jpg', 'Sunny Side — Egg Yolk Yellow Paint sample'),
  sunnySideMatOliveGreenPaint: sample('/img/sunny-side/materials/olive-green-paint.jpg', 'Sunny Side — Olive Green Paint sample'),
  sunnySideMatYellowWhiteCircleWallTile: sample('/img/sunny-side/materials/yellow-white-circle-wall-tile.jpg', 'Sunny Side — Yellow White Circle Wall Tile sample'),
  sunnySideMatRoundedSquareFloorTile: sample('/img/sunny-side/materials/rounded-square-floor-tile.jpg', 'Sunny Side — Rounded Square Floor Tile sample'),
  sunnySideMatYellowDomePendant: product('/img/sunny-side/materials/yellow-dome-pendant.jpg', 'Sunny Side — Yellow Dome Pendant sample', '#FEFEFE'),
  sunnySideMatFriedEggCeilingLight: product('/img/sunny-side/materials/fried-egg-ceiling-light.jpg', 'Sunny Side — Fried Egg Ceiling Light sample', '#FEFEFE'),
  // Warm Shadow: Suzy's material samples, in her numbering (Drive, December 2026)
  warmShadowMatLightOakVeneer: sample('/img/warm-shadow/materials/light-oak-veneer.jpg', 'Warm Shadow — Light Oak Veneer sample'),
  warmShadowMatDarkWalnutVeneer: sample('/img/warm-shadow/materials/dark-walnut-veneer.jpg', 'Warm Shadow — Dark Walnut Veneer sample'),
  warmShadowMatBlackWoodVeneer: sample('/img/warm-shadow/materials/black-wood-veneer.jpg', 'Warm Shadow — Black Wood Veneer sample'),
  warmShadowMatMatteCharcoalCabinet: sample('/img/warm-shadow/materials/matte-charcoal-cabinet.jpg', 'Warm Shadow — Matte Charcoal Cabinet sample'),
  warmShadowMatGoldVeinedMarble: sample('/img/warm-shadow/materials/gold-veined-marble.jpg', 'Warm Shadow — Gold Veined Marble sample'),
  warmShadowMatPolishedConcreteLookFlooring: sample('/img/warm-shadow/materials/polished-concrete-look-flooring.jpg', 'Warm Shadow — Polished Concrete Look Flooring sample'),
  warmShadowMatCaramelLeather: sample('/img/warm-shadow/materials/caramel-leather.jpg', 'Warm Shadow — Caramel Leather sample'),
  warmShadowMatBlackTrackSpotlight: product('/img/warm-shadow/materials/black-track-spotlight.jpg', 'Warm Shadow — Black Track Spotlight sample', '#FEFEFE'),
  warmShadowMatLinearPendantLight: product('/img/warm-shadow/materials/linear-pendant-light.jpg', 'Warm Shadow — Linear Pendant Light sample', '#FEFEFE'),
  smartPrefab03: { src: '/img/smart-prefab/page-03.jpg', alt: 'Smart Prefab — sheet 1' },
  smartPrefab04: { src: '/img/smart-prefab/page-04.jpg', alt: 'Smart Prefab — sheet 2' },
  smartPrefab05: { src: '/img/smart-prefab/page-05.jpg', alt: 'Smart Prefab — sheet 3' },
  smartPrefab06: { src: '/img/smart-prefab/page-06.jpg', alt: 'Smart Prefab — sheet 4' },
  smartPrefab08: { src: '/img/smart-prefab/page-08.jpg', alt: 'Smart Prefab — sheet 6' },
  smartPrefab09: { src: '/img/smart-prefab/page-09.jpg', alt: 'Smart Prefab — sheet 7' },
  smartPrefabMistyValley: { src: '/img/smart-prefab/renders/misty-valley.jpg', alt: 'Smart Prefab — misty valley' },
  sharedResidence10: { src: '/img/shared-residence/page-10.jpg', alt: 'Shared Residence — sheet 1' },
  sharedResidence11: { src: '/img/shared-residence/page-11.jpg', alt: 'Shared Residence — sheet 2' },
  sharedResidence12: { src: '/img/shared-residence/page-12.jpg', alt: 'Shared Residence — sheet 3' },
  sharedResidence13: { src: '/img/shared-residence/page-13.jpg', alt: 'Shared Residence — sheet 4' },
  sharedResidence14: { src: '/img/shared-residence/page-14.jpg', alt: 'Shared Residence — sheet 5' },
  sharedResidence16: { src: '/img/shared-residence/page-16.jpg', alt: 'Shared Residence — sheet 7' },
  sharedResidenceExterior: { src: '/img/shared-residence/renders/exterior.jpg', alt: 'Shared Residence — exterior' },
  sharedResidenceStairHall: { src: '/img/shared-residence/renders/stair-hall.jpg', alt: 'Shared Residence — stair hall' },
  bambooHub17: { src: '/img/bamboo-hub/page-17.jpg', alt: 'Bamboo Hub — sheet 1' },
  bambooHub18: { src: '/img/bamboo-hub/page-18.jpg', alt: 'Bamboo Hub — sheet 2' },
  bambooHub19: { src: '/img/bamboo-hub/page-19.jpg', alt: 'Bamboo Hub — sheet 3' },
  bambooHub20: { src: '/img/bamboo-hub/page-20.jpg', alt: 'Bamboo Hub — sheet 4' },
  bambooHub21: { src: '/img/bamboo-hub/page-21.jpg', alt: 'Bamboo Hub — sheet 5' },
  bambooHub22: { src: '/img/bamboo-hub/page-22.jpg', alt: 'Bamboo Hub — sheet 6' },
  bambooHubHarbour: { src: '/img/bamboo-hub/renders/harbour.jpg', alt: 'Bamboo Hub — harbour' },
  weatherCasted24: { src: '/img/weather-casted-msb/page-24.jpg', alt: 'Weather-Casted MSB — sheet 1' },
  weatherCasted25: { src: '/img/weather-casted-msb/page-25.jpg', alt: 'Weather-Casted MSB — sheet 2' },
  weatherCasted26: { src: '/img/weather-casted-msb/page-26.jpg', alt: 'Weather-Casted MSB — sheet 3' },
  weatherCasted27: { src: '/img/weather-casted-msb/page-27.jpg', alt: 'Weather-Casted MSB — sheet 4' },
  weatherCasted28: { src: '/img/weather-casted-msb/page-28.jpg', alt: 'Weather-Casted MSB — sheet 5' },
  weatherCasted29: { src: '/img/weather-casted-msb/page-29.jpg', alt: 'Weather-Casted MSB — sheet 6' },
  brickscape30: { src: '/img/brickscape-in-bloom/page-30.jpg', alt: 'Brickscape in Bloom — sheet 1' },
  brickscape31: { src: '/img/brickscape-in-bloom/page-31.jpg', alt: 'Brickscape in Bloom — sheet 2' },
  brickscape32: { src: '/img/brickscape-in-bloom/page-32.jpg', alt: 'Brickscape in Bloom — sheet 3' },
  machinaMatrix33: { src: '/img/machina-matrix/page-33.jpg', alt: 'Machina Matrix — sheet 1' },
  machinaMatrix34: { src: '/img/machina-matrix/page-34.jpg', alt: 'Machina Matrix — sheet 2' },
  machinaMatrix35: { src: '/img/machina-matrix/page-35.jpg', alt: 'Machina Matrix — sheet 3' },
  slopeSkyline36: { src: '/img/slope-skyline-tod/page-36.jpg', alt: 'Slope-Skyline TOD — sheet 1' },
  slopeSkyline37: { src: '/img/slope-skyline-tod/page-37.jpg', alt: 'Slope-Skyline TOD — sheet 2' },
  slopeSkylineAerial: { src: '/img/slope-skyline-tod/renders/aerial.jpg', alt: 'Slope-Skyline TOD — aerial' },
  pathways38: { src: '/img/pathways-of-tranquility/page-38.jpg', alt: 'Pathways of Tranquility — sheet 1' },
  pathways39: { src: '/img/pathways-of-tranquility/page-39.jpg', alt: 'Pathways of Tranquility — sheet 2' },
  pathways40: { src: '/img/pathways-of-tranquility/page-40.jpg', alt: 'Pathways of Tranquility — sheet 3' },
  pathways41: { src: '/img/pathways-of-tranquility/page-41.jpg', alt: 'Pathways of Tranquility — sheet 4' },
  pathwaysModel: { src: '/img/pathways-of-tranquility/renders/model.jpg', alt: 'Pathways of Tranquility — model' },
  boxedBeam42: { src: '/img/boxed-beam-extension/page-42.jpg', alt: 'Boxed Beam Extension — sheet 1' },
  boxedBeam43: { src: '/img/boxed-beam-extension/page-43.jpg', alt: 'Boxed Beam Extension — sheet 2' },
  boxedBeam44: { src: '/img/boxed-beam-extension/page-44.jpg', alt: 'Boxed Beam Extension — sheet 3' },
  boxedBeamModel: { src: '/img/boxed-beam-extension/renders/model.jpg', alt: 'Boxed Beam Extension — model' },
  boxedBeamFacade: { src: '/img/boxed-beam-extension/renders/facade.jpg', alt: 'Boxed Beam Extension — facade' },
  otherStudies45: { src: '/img/other-studies/page-45.jpg', alt: 'Other Studies — sheet 1' },
  weatherCastedSectionModel: { src: '/img/weather-casted-msb/renders/section-model.jpg', alt: 'Weather-Casted MSB — section model' },
  brickscapeBrickRoom: { src: '/img/brickscape-in-bloom/renders/brick-room.jpg', alt: 'Brickscape in Bloom — brick room' },
  machinaMatrixModel: { src: '/img/machina-matrix/renders/model.jpg', alt: 'Machina Matrix — model' },
  smartPrefab07: { src: '/img/smart-prefab/page-07.jpg', alt: 'Smart Prefab — sheet 5' },
  sharedResidence15: { src: '/img/shared-residence/page-15.jpg', alt: 'Shared Residence — sheet 6' },
  bambooHub23: { src: '/img/bamboo-hub/page-23.jpg', alt: 'Bamboo Hub — sheet 7' },
} satisfies Record<string, Photo>;
