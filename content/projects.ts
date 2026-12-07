import { photos as ph } from './photos';
import type { Project } from './types';

/**
 * All projects, in the order they appear in Selected Works. The first one is
 * the large featured card. Give a project a `page` and it gets its own page at
 * /works/<slug>/; without one it appears in the grid only.
 *
 * Text and photos follow the "个人作品集网站 · AI优化图片版" canvas. Leave `city`
 * empty where it isn't known yet.
 */
export const projects: Project[] = [
  {
    slug: 'sage-and-sky',
    name: 'Sage & Sky',
    city: 'Cupertino',
    scope: 'Remodel & Addition',
    category: 'Residential',
    year: '2026',
    cover: ph.sageSkyHero,
    summary: 'Warm wood cabinetry, a sky-blue tile backsplash and a plaster hood in the kitchen, and a primary bath in sage-green tile, pale stone and brushed brass.',
    page: {
      tagline: 'Warm wood, sky & garden light',
      hero: ph.sageSkyHero,
      sections: [
        {
          type: 'collage',
          marks: { topLeft: 'Selected Works', topRight: 'Residential · 2026', signature: 'Sage & Sky' },
          height: 760,
          items: [
            { kind: 'photo', photo: ph.walnut, x: 112, y: 112, w: 210, h: 210 },
            { kind: 'photo', photo: ph.sageSkyIsland, x: 212, y: 178, w: 220, h: 264 },
            {
              kind: 'text',
              x: 112, y: 500, w: 380,
              heading: 'Form and Warmth',
              body: [
                'The remodel and addition give the kitchen a long stone island under a plaster range hood, with warm walnut cabinetry, a blue vertical-tile backsplash and windows onto the trees.',
                'The new primary bath carries the same calm into sage-green tile, a freestanding tub, an arched walk-in shower and brushed-brass fixtures.',
              ],
            },
            { kind: 'photo', photo: ph.sageSkyShower, x: 600, y: 0, w: 230, h: 300 },
            { kind: 'photo', photo: ph.sageSkyKitchen, x: 560, y: 318, w: 360, h: 270 },
            { kind: 'photo', photo: ph.sageSkySecondBath, x: 880, y: 150, w: 250, h: 330 },
            { kind: 'photo', photo: ph.sageTile, x: 1030, y: 430, w: 150, h: 150 },
            { kind: 'photo', photo: ph.brass, x: 760, y: 610, w: 150, h: 150 },
          ],
        },
        {
          type: 'palette',
          marks: { topLeft: 'Colour', topRight: 'Drawn from the rooms', signature: 'Sage & Sky' },
          heading: 'Palette',
          intro: 'Five tones taken from the photographs',
          swatches: [
            { name: 'Walnut', hex: '#7E4A2E' },
            { name: 'Sky Tile', hex: '#6F8FA0' },
            { name: 'Sage', hex: '#9CA781' },
            { name: 'Brass', hex: '#B38F4A' },
            { name: 'Plaster', hex: '#E4DCD3' },
          ],
          photo: { ...ph.sageSkyPrimaryBath, alt: 'Primary bath in sage tile, walnut and brass' },
        },
        {
          type: 'materials',
          marks: { topLeft: 'Interior Design', topRight: 'Materials', signature: 'Sage & Sky' },
          heading: 'Material Board',
          intro: 'Surfaces sampled from the finished rooms',
          items: [
            { name: 'Walnut veneer', note: 'Book-matched walnut runs floor to ceiling, with long brass pulls.', photo: ph.walnut },
            { name: 'Sage handmade tile', note: 'Glazed vertical tile with soft, uneven edges for the primary bath.', photo: ph.sageTile },
            { name: 'Sky-blue glazed tile', note: 'A vertical stack-bond backsplash that echoes the sky beyond the window.', photo: ph.skyTile },
            { name: 'Brushed brass', note: 'Fixtures, pulls and pendants in one warm, satin finish.', photo: ph.brass },
            { name: 'Honed quartzite', note: 'A long island top with pale, caramel veining.', photo: ph.quartzite },
            { name: 'Lime plaster', note: 'A softly rounded range hood finished by hand.', photo: ph.plaster },
          ],
        },
        {
          type: 'details',
          marks: { topLeft: 'Interior Design', topRight: 'Details', signature: 'Sage & Sky' },
          heading: 'Concept',
          intro: 'The small moments that hold the rooms together',
          feature: ph.sageSkyPrimaryBath,
          items: [
            { caption: 'Linen stools at the island', photo: ph.sageSkyIsland },
            { caption: 'Walnut pendant, plaster hood', photo: ph.sageSkyPendant },
            { caption: 'A lit niche in sage tile', photo: ph.sageSkyNiche },
            { caption: 'Brass against glazed tile', photo: ph.sageSkyBrassTile },
            { caption: 'Arched mirror, glass sconces', photo: ph.sageSkyMirror },
            { caption: 'Tub, towel and walnut stool', photo: ph.sageSkyTub },
          ],
        },
        {
          type: 'collage',
          marks: { topLeft: 'Interior Design', topRight: 'Second Bath', signature: 'Sage & Sky' },
          height: 700,
          items: [
            { kind: 'text', x: 112, y: 112, w: 340, heading: 'Design Selections', body: ['Oak, sage and stone'], size: 'small' },
            { kind: 'photo', photo: ph.whiteOak, x: 150, y: 230, w: 150, h: 190 },
            { kind: 'photo', photo: ph.porcelain, x: 260, y: 200, w: 120, h: 150 },
            { kind: 'photo', photo: ph.sageTile, x: 230, y: 360, w: 120, h: 120 },
            { kind: 'photo', photo: ph.plaster, x: 470, y: 210, w: 140, h: 110 },
            { kind: 'photo', photo: ph.brass, x: 470, y: 340, w: 90, h: 90 },
            {
              kind: 'text', x: 112, y: 540, w: 380,
              body: ['A floating white-oak vanity under an arched, backlit mirror; sage tile to dado height and a frameless shower finished in brushed brass.'],
            },
            { kind: 'photo', photo: ph.sageSkySecondBath, x: 810, y: 72, w: 430, h: 560 },
          ],
        },
      ],
    },
  },
  {
    slug: 'stone-and-water',
    name: 'Stone & Water',
    city: 'Los Altos',
    scope: 'Addition',
    category: 'Residential',
    year: '2026',
    cover: ph.stoneAndWaterHero,
    summary: 'Black stone with gold veining, dark walnut cabinetry and a wall of folding glass that opens the kitchen to the pool.',
    page: {
      hero: ph.stoneAndWaterHero,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Residential', topRight: 'Addition · 2026', signature: 'Stone & Water' },
          lede: 'A dark, quiet kitchen that opens completely to the water.',
          body: ['The addition extends the kitchen toward the backyard, where a wall of folding glass doors slides away to join the island to the pool terrace. Dark walnut cabinetry runs to the ceiling, and a black stone with fine gold veining wraps the counters, backsplash and waterfall island, warmed by brass fixtures and soft under-cabinet light.'],
          facts: [
            { label: 'Location', value: 'Los Altos, California' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Addition' },
            { label: 'Type', value: 'Residential' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Pool & garden', signature: 'Stone & Water' }, label: '01 — Pool & Garden', caption: 'White stucco, black-framed glazing and a dark roofline open onto a long pool terrace and an outdoor kitchen.', layout: 'wide', photos: [ph.stoneAndWaterPoolGarden] },
        { type: 'story', marks: { signature: 'Stone & Water' }, text: 'Materials were kept dark and few, so that the view to the pool and garden becomes the brightest thing in the room.' },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Kitchen', signature: 'Stone & Water' }, label: '02 — Kitchen', caption: 'A waterfall island in black stone with fine gold veining, under a linear pendant, beside a lounge with a long fireplace.', layout: 'wide', photos: [ph.stoneAndWaterKitchen] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Primary bath', signature: 'Stone & Water' }, label: '03 — Primary Bath', caption: 'Dark stone walls, warm walnut and brushed brass, with a double walk-in shower and a freestanding tub under a skylight.', layout: 'left', photos: [ph.stoneAndWaterPrimaryBath, ph.stoneAndWaterPrimaryBath2] },
        { type: 'room', marks: { topLeft: 'Drawings', topRight: 'Floor plan', signature: 'Stone & Water' }, label: 'Drawings — Floor Plan', layout: 'wide', photos: [ph.stoneAndWaterFloorPlan] },
        { type: 'room', marks: { topLeft: 'Drawings', topRight: 'Rear elevation', signature: 'Stone & Water' }, label: 'Drawings — Rear Elevation', layout: 'wide', photos: [ph.stoneAndWaterRearElevation] },
      ],
    },
  },
  {
    slug: 'quiet-walnut',
    name: 'Quiet Walnut',
    city: 'Hillsborough',
    scope: 'Remodel',
    category: 'Residential',
    year: '2026',
    cover: ph.quietWalnutHero,
    summary: 'Full-height walnut cabinetry and a long quartz island give the kitchen a calm, almost monolithic presence, lit by a single linear crystal pendant.',
    page: {
      hero: ph.quietWalnutHero,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Residential', topRight: 'Remodel · 2026', signature: 'Quiet Walnut' },
          lede: 'A home built from one material, so each room reads as a single quiet volume.',
          body: ['Full-height walnut panels conceal the refrigerator, pantry and wall ovens, leaving only the grain visible. A long quartz island anchors the room under a single linear crystal pendant, while a dramatically veined marble backsplash adds one moment of movement against the calm wood. The same walnut carries into the baths, set against pale stone, backlit mirrors and a glowing onyx powder room.'],
          facts: [
            { label: 'Location', value: 'Hillsborough, California' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Remodel' },
            { label: 'Type', value: 'Residential' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Kitchen', signature: 'Quiet Walnut' }, label: '01 — Kitchen', caption: 'A long walnut island under a crystal linear pendant, with full-height walnut storage and glass-front cabinets along the window wall.', layout: 'right', photos: [ph.quietWalnutKitchen] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Range & pantry wall', signature: 'Quiet Walnut' }, label: '02 — Range & Pantry Wall', caption: 'A stainless hood between black-framed glass cabinets; beside it, flush walnut panels conceal the refrigerator and pantry.', layout: 'left', photos: [ph.quietWalnutRangePantryWall, ph.quietWalnutRangePantryWall2] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Wall ovens', signature: 'Quiet Walnut' }, label: '03 — Wall Ovens', caption: 'Twin ovens set flush into the walnut wall, framed by the veined marble backsplash.', layout: 'left', photos: [ph.quietWalnutWallOvens, ph.quietWalnutWallOvens2] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Marble wall', signature: 'Quiet Walnut' }, label: '04 — Marble Wall', caption: 'A single dramatically veined slab rises behind the counter, the one moment of movement in the room.', layout: 'left', photos: [ph.quietWalnutMarbleWall] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Sink wall', signature: 'Quiet Walnut' }, label: '05 — Sink Wall', caption: 'The walnut run continues beneath twin windows, with the marble returning at the corner.', layout: 'left', photos: [ph.quietWalnutSinkWall, ph.quietWalnutSinkWall2] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Powder room', signature: 'Quiet Walnut' }, label: '06 — Powder Room', caption: 'A backlit onyx vanity and wall glow amber beneath three brass pendants.', layout: 'left', photos: [ph.quietWalnutPowderRoom, ph.quietWalnutPowderRoom2] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Guest bath', signature: 'Quiet Walnut' }, label: '07 — Guest Bath', caption: 'A walnut vanity and a backlit oval mirror against large-format gray stone.', layout: 'right', photos: [ph.quietWalnutGuestBath] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Primary bath', signature: 'Quiet Walnut' }, label: '08 — Primary Bath', caption: 'A frameless glass shower in pale gray stone, a lit mirror and a floating walnut vanity.', layout: 'left', photos: [ph.quietWalnutPrimaryBath, ph.quietWalnutPrimaryBath2] },
        { type: 'room', marks: { topLeft: 'Drawings', topRight: 'Floor plan', signature: 'Quiet Walnut' }, label: 'Drawings — Floor Plan', layout: 'wide', photos: [ph.quietWalnutFloorPlan] },
      ],
    },
  },
  {
    slug: 'garden-light',
    name: 'Garden Light',
    city: 'San Jose',
    scope: 'Addition & Remodel',
    category: 'Residential',
    year: '2026',
    cover: ph.gardenLightHero,
    summary: 'An addition that opens the house to the garden, with pale oak, soft bouclé and brass globe lights under new skylights.',
    page: {
      hero: ph.gardenLightHero,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Residential', topRight: 'Addition & Remodel · 2026', signature: 'Garden Light' },
          lede: 'Pale oak, soft textures and daylight from above.',
          body: ['The addition opens the rear of the house with full-height sliding doors and skylights over a new kitchen, dining and living room. White oak cabinetry with backlit shelving, cream bouclé seating and brass globe pendants keep the palette light, and the same materials continue into a calm primary bedroom.'],
          facts: [
            { label: 'Location', value: 'San Jose, California' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Addition & Remodel' },
            { label: 'Type', value: 'Residential' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Kitchen & dining', signature: 'Garden Light' }, label: '01 — Kitchen & Dining', caption: 'Skylights wash the kitchen and dining table in daylight, with white oak cabinetry and backlit open shelving.', layout: 'right', photos: [ph.gardenLightLiving] },
        { type: 'story', marks: { signature: 'Garden Light' }, text: 'The addition opens the rear of the house to the garden, joining kitchen, dining and living into one bright room under a row of skylights.' },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Living room', signature: 'Garden Light' }, label: '02 — Living Room', caption: 'Cream bouclé seating faces the garden through full-height sliding glass.', layout: 'left', photos: [ph.gardenLightLivingRoom, ph.gardenLightLivingRoom2] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Kitchen', signature: 'Garden Light' }, label: '03 — Kitchen', caption: 'A long oak island and a brass rail of globe lights, set against a soft marble backsplash.', layout: 'left', photos: [ph.gardenLightKitchen, ph.gardenLightKitchen2] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Primary bedroom', signature: 'Garden Light' }, label: '04 — Primary Bedroom', caption: 'A cove-lit ceiling, an upholstered bed and sheer curtains filtering light from the trees.', layout: 'left', photos: [ph.gardenLightPrimaryBedroom, ph.gardenLightPrimaryBedroom2] },
      ],
    },
  },
  {
    slug: 'charcoal-and-brass',
    name: 'Charcoal & Brass',
    city: 'San Mateo',
    scope: 'Remodel',
    category: 'Residential',
    year: '2026',
    cover: ph.charcoalBrassKitchen,
    summary: 'Charcoal base cabinets, white uppers and brushed-brass accents, opening onto a bright living room that runs straight out to the garden.',
    page: {
      hero: ph.charcoalBrassKitchen,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Residential', topRight: 'Remodel · 2026', signature: 'Charcoal & Brass' },
          lede: 'A crisp palette of white, charcoal and brass, carried through every room.',
          body: ['The remodel opens the kitchen, dining and living spaces to one another and to the garden. Charcoal base cabinets and white uppers set the tone in the kitchen, and the same contrast returns in the bathrooms with dark vanities, marble walls and matte black fixtures.'],
          facts: [
            { label: 'Location', value: 'San Mateo, California' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Remodel' },
            { label: 'Type', value: 'Residential' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Kitchen', signature: 'Charcoal & Brass' }, label: '01 — Kitchen', caption: 'Charcoal base cabinets and white uppers, with brushed-brass pulls and open shelving.', layout: 'right', photos: [ph.charcoalAndBrassKitchen] },
        { type: 'story', marks: { signature: 'Charcoal & Brass' }, text: 'The palette is deliberately restrained, so the few darker elements, the base cabinets, vanities and fixtures, give each room a clear sense of weight and order.' },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Living room', signature: 'Charcoal & Brass' }, label: '02 — Living Room', caption: 'Bouclé chairs, soft neutrals and warm wood, open to the kitchen and garden.', layout: 'wide', photos: [ph.charcoalAndBrassLivingRoom] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Study', signature: 'Charcoal & Brass' }, label: '03 — Study', caption: 'A quiet workspace tucked under the roof, lit by a single skylight.', layout: 'left', photos: [ph.charcoalAndBrassStudy] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Primary bath', signature: 'Charcoal & Brass' }, label: '04 — Primary Bath', caption: 'A black double vanity, marble walls, a glass shower and a freestanding tub.', layout: 'right', photos: [ph.charcoalAndBrassPrimaryBath] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Guest bath', signature: 'Charcoal & Brass' }, label: '05 — Guest Bath', caption: 'A warm stone counter and fluted wood vanity under brass globe lights.', layout: 'left', photos: [ph.charcoalAndBrassGuestBath] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Hall bath', signature: 'Charcoal & Brass' }, label: '06 — Hall Bath', caption: 'A marble-look tub surround, matte black fixtures and a scalloped brass mirror.', layout: 'right', photos: [ph.charcoalAndBrassHallBath] },
      ],
    },
  },
  {
    slug: 'modern-classic',
    name: 'Modern Classic',
    city: 'San Jose',
    scope: 'Remodel',
    category: 'Residential',
    year: '2026',
    cover: ph.modernClassicDining,
    summary: 'A two-story remodel that opens kitchen, dining and living into one bright run, anchored by a black island, herringbone tile and a crystal chandelier.',
    page: {
      hero: ph.modernClassicDining,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Residential', topRight: 'Remodel · 2026', signature: 'Modern Classic' },
          lede: 'A familiar palette, opened up and lit from every side.',
          body: ['This two-story remodel connects the kitchen, dining and living areas into one bright sequence: a white kitchen with a black island and herringbone backsplash, a crystal chandelier over the dining table, an oak-and-white bathroom, and a garage reworked into a game room.'],
          facts: [
            { label: 'Location', value: 'San Jose, California' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Remodel' },
            { label: 'Type', value: 'Residential' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Kitchen & dining', signature: 'Modern Classic' }, label: '01 — Kitchen & Dining', caption: 'A black island and white shaker cabinets, open to a round glass table under a crystal chandelier.', layout: 'left', photos: [ph.modernClassicKitchenDining, ph.modernClassicKitchenDining2] },
        { type: 'story', marks: { signature: 'Modern Classic' }, text: 'Walls came down to join kitchen, dining and living into one continuous room, and the former garage became a place for the family to gather.' },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Living room', signature: 'Modern Classic' }, label: '02 — Living Room', caption: 'Swivel chairs and a glass table under a second chandelier, facing the front garden.', layout: 'wide', photos: [ph.modernClassicLivingRoom] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Bathrooms', signature: 'Modern Classic' }, label: '03 — Bathrooms', caption: 'A floating oak vanity with twin oval mirrors, and a bright walk-in shower in white tile and matte black.', layout: 'left', photos: [ph.modernClassicBathrooms, ph.modernClassicBathrooms2] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Game room', signature: 'Modern Classic' }, label: '04 — Game Room', caption: 'The former garage, now a game room and lounge with a dark bar wall and swivel chairs.', layout: 'left', photos: [ph.modernClassicGameRoom, ph.modernClassicGameRoom2] },
      ],
    },
  },
  {
    slug: 'sunlit-oak',
    name: 'Sunlit Oak',
    city: 'San Jose',
    scope: 'Kitchen Remodel',
    category: 'Residential',
    year: '2026',
    cover: ph.sunlitOakHero,
    summary: 'White upper cabinets and a pale oak island with a waterfall quartz top, in a kitchen opened up to morning light from both sides.',
    page: {
      hero: ph.sunlitOakHero,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Residential', topRight: 'Kitchen Remodel · 2026', signature: 'Sunlit Oak' },
          lede: 'Pale oak and quartz, in a kitchen opened to the morning sun.',
          body: ['White upper cabinets and a pale oak island with a waterfall quartz top, in a kitchen opened up to light from both sides. Warm oak base cabinets and a travertine-toned counter carry the same palette along the galley.'],
          facts: [
            { label: 'Location', value: 'San Jose, California' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Kitchen Remodel' },
            { label: 'Type', value: 'Residential' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Galley', signature: 'Sunlit Oak' }, label: '01 — Galley', caption: 'Warm oak base cabinets and a waterfall quartz peninsula along the galley side.', layout: 'right', photos: [ph.sunlitOakGalley] },
        { type: 'story', marks: { signature: 'Sunlit Oak' }, text: 'A closed galley was opened to the rooms around it, so light now reaches the kitchen from both sides throughout the day.' },
      ],
    },
  },
  {
    slug: 'clean-lines',
    name: 'Clean Lines',
    city: 'San Jose',
    scope: 'Remodel',
    category: 'Residential',
    year: '2026',
    cover: ph.cleanLinesHero,
    summary: 'Flat white uppers, pale oak base cabinets and a tall oak pantry wall keep the kitchen quiet, with two copper pendants marking the island.',
    page: {
      hero: ph.cleanLinesHero,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Residential', topRight: 'Remodel · 2026', signature: 'Clean Lines' },
          lede: 'A simple kitchen, drawn with as few lines as possible.',
          body: ['Flat white uppers, pale oak base cabinets and a tall oak pantry wall keep the kitchen quiet. Two copper pendants mark the island, and black-framed windows bring in the garden.'],
          facts: [
            { label: 'Location', value: 'San Jose, California' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Remodel' },
            { label: 'Type', value: 'Residential' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Cooking wall', signature: 'Clean Lines' }, label: '01 — Cooking Wall', caption: 'Flat white uppers over pale oak drawers, with the refrigerator set into a tall oak wall.', layout: 'wide', photos: [ph.cleanLinesCookingWall] },
        { type: 'story', marks: { signature: 'Clean Lines' }, text: 'Two materials, white lacquer and pale oak, and nothing more, so that proportion and alignment do the work.' },
      ],
    },
  },
  {
    slug: 'sunny-side',
    name: 'Sunny Side',
    city: 'Santa Barbara',
    scope: 'Restaurant',
    category: 'Commercial',
    year: '2026',
    cover: ph.sunnySide,
    summary: 'A breakfast spot built around a yolk-yellow arch, an egg-shaped ceiling light and a patterned tile floor, softened with warm wood and green booth seating.',
    page: {
      hero: ph.sunnySide,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Commercial', topRight: 'Restaurant · 2026', signature: 'Sunny Side' },
          lede: 'A breakfast spot that takes its cue from the egg.',
          body: ['A yolk-yellow arch and an egg-shaped light mark the counter. Warm wood slats, a cloud-like light line and green booth seating fill the dining room, and the playful palette carries all the way into a yellow-tiled restroom.'],
          facts: [
            { label: 'Location', value: 'Santa Barbara, California' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Restaurant' },
            { label: 'Type', value: 'Commercial' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Dining room', signature: 'Sunny Side' }, label: '01 — Dining Room', caption: 'Oak slats, a cloud-like line of light and green booth seating.', layout: 'right', photos: [ph.sunnySideDiningRoom] },
        { type: 'story', marks: { signature: 'Sunny Side' }, text: 'The brand is translated into architecture: the egg becomes a ceiling light, the yolk an arch, and the menu a cheerful palette of yellow, sage and oak.' },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Entry', signature: 'Sunny Side' }, label: '02 — Entry', caption: 'Potted herbs set into arched niches beside a hand-wash counter.', layout: 'left', photos: [ph.sunnySideEntry] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Restroom', signature: 'Sunny Side' }, label: '03 — Restroom', caption: 'Yellow circle tile, sage walls and a softly backlit oval mirror.', layout: 'right', photos: [ph.sunnySideRestroom] },
      ],
    },
  },
  {
    slug: 'warm-shadow',
    name: 'Warm Shadow',
    city: 'Santa Clara',
    scope: 'Office Interior',
    category: 'Commercial',
    year: '2026',
    cover: ph.warmShadow,
    summary: 'An office organized around a dark timber core, with backlit shelving, a wood-lined ceiling and a black stone island that doubles as a meeting table.',
    page: {
      hero: ph.warmShadow,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Commercial', topRight: 'Office Interior · 2026', signature: 'Warm Shadow' },
          lede: 'A dark timber core inside a bright, quiet office.',
          body: ['Workspaces wrap around a dark-stained timber volume, with backlit shelving, a wood-lined ceiling and a black stone island for informal meetings. A material library and long desks line the perimeter under track lighting.'],
          facts: [
            { label: 'Location', value: 'Santa Clara, California' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Office Interior' },
            { label: 'Type', value: 'Commercial' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Work area', signature: 'Warm Shadow' }, label: '01 — Work Area', caption: 'Desks wrap around the dark timber core, with backlit shelving beyond.', layout: 'right', photos: [ph.warmShadowWorkArea] },
        { type: 'story', marks: { signature: 'Warm Shadow' }, text: 'The dark timber core holds storage, shelving and services, freeing the perimeter for bright, open workspace along the windows.' },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Material library', signature: 'Warm Shadow' }, label: '02 — Material Library', caption: 'Sample shelving and a long worktable under track lighting, open to the patio.', layout: 'wide', photos: [ph.warmShadowMaterialLibrary] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Consultation', signature: 'Warm Shadow' }, label: '03 — Consultation', caption: 'A quiet desk beside the sample wall, lit by daylight from the garden side.', layout: 'left', photos: [ph.warmShadowConsultation] },
      ],
    },
  },
  {
    slug: 'soft-glow',
    name: 'Soft Glow',
    city: '',
    scope: 'Tenant Improvement',
    category: 'Commercial',
    year: '2026',
    cover: ph.softGlowHero,
    summary: 'A spa reception wrapped in plaster and pale wood, with a terrazzo desk and cove lighting that keeps the room low, warm and quiet.',
    page: {
      hero: ph.softGlowHero,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Commercial', topRight: 'Tenant Improvement · 2026', signature: 'Soft Glow' },
          lede: 'Plaster, pale wood and soft light for a calm arrival.',
          body: ['A spa reception wrapped in plaster and pale wood, with a terrazzo desk, a built-in bench and cove lighting that keeps the room low, warm and quiet.'],
          facts: [
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Tenant Improvement' },
            { label: 'Type', value: 'Commercial' },
          ],
        },
      ],
    },
  },
  {
    slug: 'cocoa-lounge',
    name: 'Cocoa Lounge',
    city: '',
    scope: 'Tenant Improvement',
    category: 'Commercial',
    year: '2026',
    cover: ph.cocoaLoungeHero,
    summary: 'A chocolate shop with a lounge at its heart: curved bouclé seating, a coffered wood ceiling and backlit shelves of product.',
    page: {
      hero: ph.cocoaLoungeHero,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Commercial', topRight: 'Tenant Improvement · 2026', signature: 'Cocoa Lounge' },
          lede: 'A chocolate shop that invites you to stay.',
          body: ['A lounge sits at the heart of the shop: curved bouclé seating and soft armchairs under a coffered wood ceiling, framed by backlit shelves of product and a café counter.'],
          facts: [
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Tenant Improvement' },
            { label: 'Type', value: 'Commercial' },
          ],
        },
      ],
    },
  },
  {
    slug: 'quiet-drape',
    name: 'Quiet Drape',
    city: '',
    scope: 'Tenant Improvement',
    category: 'Commercial',
    year: '2026',
    cover: ph.quietDrapeHero,
    summary: 'A curtain showroom organized by sheer fabric partitions and movable shelving, so each sample is seen the way it hangs at home.',
    page: {
      hero: ph.quietDrapeHero,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Commercial', topRight: 'Tenant Improvement · 2026', signature: 'Quiet Drape' },
          lede: 'Fabric, shown the way it lives at home.',
          body: ['Sheer fabric partitions and movable shelving organize an open showroom into zones for browsing, consultation and events, so each sample is seen the way it hangs at home.'],
          facts: [
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Tenant Improvement' },
            { label: 'Type', value: 'Commercial' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Consultation', signature: 'Quiet Drape' }, label: '01 — Consultation', caption: 'Curtain fabrics hang floor to ceiling beside a consultation table.', layout: 'right', photos: [ph.quietDrapeConsultation] },
        { type: 'story', marks: { signature: 'Quiet Drape' }, text: 'Fabric is the primary material of the space. Curtains divide, soften and frame each area, and draw back to open the showroom for events.' },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Event space', signature: 'Quiet Drape' }, label: '02 — Event Space', caption: 'An open room for talks and workshops, framed by sheer curtains and ring lights.', layout: 'wide', photos: [ph.quietDrapeEventSpace] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Sample area', signature: 'Quiet Drape' }, label: '03 — Sample Area', caption: 'Round sample tables and long work desks under track lighting.', layout: 'left', photos: [ph.quietDrapeSampleArea] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Storefront', signature: 'Quiet Drape' }, label: '04 — Storefront', caption: 'A black fascia and full-height glass open the showroom to the concourse.', layout: 'right', photos: [ph.quietDrapeStorefront] },
      ],
    },
  },
  {
    slug: 'soft-light',
    name: 'Soft Light',
    city: 'Menlo Park',
    scope: 'Addition',
    category: 'Residential',
    year: '2026',
    cover: ph.softLight,
    summary: 'Interiors for a new addition, built around a marble fireplace wall, a beamed gallery and a window seat that pulls daylight deep inside.',
    page: {
      hero: ph.softLight,
      sections: [
        {
          type: 'overview',
          marks: { topLeft: 'Residential', topRight: 'Addition · 2026', signature: 'Soft Light' },
          lede: 'Light, wood and stone, layered quietly through a new addition.',
          body: ['Interiors for a new addition: a long gallery under exposed beams with a built-in window seat, a vaulted living room centered on a marble fireplace wall, a bedroom wrapped in oak shelving, and bathrooms finished in pale stone, brass and soft backlighting.'],
          facts: [
            { label: 'Location', value: 'Menlo Park, California' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Addition' },
            { label: 'Type', value: 'Residential' },
          ],
        },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Kitchen', signature: 'Soft Light' }, label: '01 — Kitchen', caption: 'Walnut cabinetry, a plaster range hood and black-framed glass cabinets on either side.', layout: 'right', photos: [ph.softLightKitchen] },
        { type: 'story', marks: { signature: 'Soft Light' }, text: 'The addition is organized around light. A long gallery connects old and new, and each room opens toward the garden through deep window seats and tall glazing.' },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Living room', signature: 'Soft Light' }, label: '02 — Living Room', caption: 'A vaulted room centered on a full-height marble fireplace wall, with walnut shelving and a built-in bar.', layout: 'wide', photos: [ph.softLightLivingRoom] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Gallery', signature: 'Soft Light' }, label: '03 — Gallery', caption: 'A beamed hallway with a built-in window seat, washed in daylight along its length.', layout: 'left', photos: [ph.softLightGallery] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Primary bath', signature: 'Soft Light' }, label: '04 — Primary Bath', caption: 'A freestanding tub and a marble walk-in shower, continuing the vanity\'s soft backlit palette.', layout: 'right', photos: [ph.softLightPrimaryBath] },
        { type: 'room', marks: { topLeft: 'Interior Design', topRight: 'Bedroom', signature: 'Soft Light' }, label: '05 — Bedroom', caption: 'Oak shelving wraps the fireplace wall, opposite a deep window seat over the trees.', layout: 'left', photos: [ph.softLightBedroom, ph.softLightBedroom2] },
      ],
    },
  },
];

export const projectsWithPages = () => projects.filter((p) => p.page);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The next project that has its own page, wrapping around. */
export const nextProject = (slug: string) => {
  const withPages = projectsWithPages();
  if (withPages.length < 2) return undefined;
  const i = withPages.findIndex((p) => p.slug === slug);
  return withPages[(i + 1) % withPages.length];
};

export const projectHref = (p: Project) => (p.page ? `/works/${p.slug}/` : undefined);

/** "City · Scope", leaving out whatever isn't known yet. */
export const projectMeta = (p: Project, sep = ' · ') => [p.city, p.scope].filter(Boolean).join(sep);
