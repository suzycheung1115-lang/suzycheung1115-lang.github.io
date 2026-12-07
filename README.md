# YAN — Interior Design

Portfolio site, built with Next.js (App Router) as a static export and published by GitHub Actions to <https://suzycheung1115-lang.github.io>.

The look comes from the "作品集 · 高奢排版方向" design canvas.

## Run it

```
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run photos     # resize originals from photos-src/ into public/img/
npm run check:photos  # after a build: every photo in public/img/ is on its project's page
npm run check:layout  # nothing tilted, no white or paper borders on photos or colour chips
npm run check        # typecheck, check:layout, build and check:photos in one go
```

## Where things live

| Folder | What's in it |
| --- | --- |
| `content/` | All words and data. Most edits happen here. |
| `content/projects.ts` | Every project. The first one is the featured card in Selected Works. A project with a `page` gets its own page at `/works/<slug>/`. |
| `content/home.ts` | Home page: the magazine-style spreads (cover, statement, colour-block splits, photo backdrops, vertical name, material mosaic) and the about board. `components/Spread.tsx` draws them. |
| `content/photos.ts` | Every photo, with its alt text. |
| `content/site.ts` | Name, navigation, social links, footer. |
| `components/` | Reusable building blocks (below). |
| `app/` | Pages: home, `works/[slug]`, 404. `globals.css` holds the colours, themes, fonts and type styles. |
| `docs/themes.md` | The colour themes (ink on paper, paper on walnut, yolk yellow and so on): what each pairs, where it's used, its contrast, and how to apply one. |
| `photos-src/` | Your full-size originals. They stay on your computer and aren't committed. |

## Components

- `Board`: the paper panel with corner labels. Every section sits on one.
- `Collage`: freely placed photos and text (photos never take a paper mat), using the canvas's coordinates. It scales with the screen and stacks on phones.
- `HeroImage`: full-width photo, edge to edge of its board (no paper frame), with white type laid over it.
- `WorksGrid`: the featured card plus thumbnails.
- `SampleRow`, `MaterialList`, `Palette`, `DetailGrid`: material and detail boards.
- `Palettes`: the palette displays (overlay, dots, strips, tags, proportion, index, column, plus chips and field). See "Palette displays" in [docs/themes.md](docs/themes.md).
- `ProjectSections`: draws a project's `sections` list in order.
- `ProjectStory`: the overview, room and scatter boards used on most project pages.
- `Editorial`: eight text-and-image boards after editorial studio websites, one per project page: `StudioIntro` (`intro`), `CroppedTitle` (`cropped`), `IndexGrid` (`index`), `BandDetails` (`band`), `SplitThumbs` (`split`), `TitleBehind` (`behind`), `StatementBlock` (`statement`) and `StackedName` (`stacked`). Fields they leave out (name, facts, year, material list) are filled from the project by `ProjectSections`.
- `Cover`: a project page's opening, with its name set large: `over` (inside the photo), `behind` (across the paper, under the photo) or `split` (stacked beside a tall photo).
- `tones.ts`: each project's deep and accent colours, taken from its palette, for coloured boards and display type.
- `Photo`: an image, or a labelled placeholder if the file isn't there yet.
- `SiteHeader`, `SiteFooter`, `ProjectNav`.

Colours come in named themes, `.theme-paper`, `.theme-walnut`, `.theme-ochre` and others, each a surface with its text. See [docs/themes.md](docs/themes.md).

Every component and its variants, drawn with real projects, is on one review page at `/library/` (`app/library/page.tsx`). It isn't linked from the site and isn't indexed by search engines.

## Add a project page

1. Put its photos in `photos-src/<slug>/` and run `npm run photos`.
2. Add the photos to `content/photos.ts`.
3. In `content/projects.ts`, give the project a `page` with a `hero` and `sections`. Most pages use three section types: `overview` (opening sentence, description, facts), `room` (a numbered label, a caption and one or two photos, `left`, `right` or `wide`) and one editorial board (`intro`, `cropped`, `index`, `band`, `split`, `behind`, `statement` or `stacked`: words and photos together, see `content/types.ts`). Copy Charcoal & Brass as a starting point. Sage & Sky shows the collage, palette, material and detail boards.
   Give each project its own character: choose a `cover`, a `palette` style (`chips`, `field`, `overlay`, `dots`, `strips`, `tags`, `proportion`, `index` or `column`; see docs/themes.md), a `materials` style (`collage` with a `concept` photo, optionally `flip`), an editorial board and its tone (`paper`, `deep` or `accent`), `overlay` rooms and a `scatter` board for groups of smaller rooms. Vary the mix from project to project.
   Material samples are Suzy's own sample images where she has them (her "Material Samples - <project>" folders in Drive), named after the file without its number and kept in her numbering order: flat samples photographed as a board on white go in `photos-src/<slug>/materials/trim/<name>.png` (`npm run photos` trims them to the sample's face, so no white surround shows), product shots such as pendants and faucets in `photos-src/<slug>/materials/<name>.png` (kept whole; register them with `product(...)` in `content/photos.ts`, using the background colour `npm run photos` prints, so they show uncut). Both come out at up to 1600 px. Projects without her samples use crops of the project's own photos (600x400). A collage board places six samples beside the concept photo; any more follow in a row of squares under it. Palette colours are sampled from the project photos.
4. Every photo of a project must appear on that project's page. After `npm run build`, run `npm run check:photos` (`scripts/check-photos.mjs`): it reads `out/works/*/index.html` and fails, listing the files, if any image under `public/img/<folder>/` is missing from `/works/<folder>/`. Two folders map to another slug: `charcoal-brass` to `charcoal-and-brass`, and the top-level `materials` to `sage-and-sky` (the `ALIAS` list in the script). Extra photos can go in a room's `photos`, a `scatter` board or an editorial board's `thumbs`.

## Notes for this Windows PC

Windows Application Control blocks downloaded native modules here. The workarounds:

- `scripts/next.mjs` runs Next with its WebAssembly compiler and webpack instead of the native compiler and Turbopack.
- `scripts/photos.mjs` uses `jimp`, which is pure JavaScript, instead of `sharp`.

GitHub Actions runs the same commands on Linux.

## Layout rules the checks guard

Suzy's standing rules (December 2026): nothing tilted or rotated (vertical text with `writing-mode` is fine), no small photo laid over a big one, and no white or paper borders, frames or mats on photos or colour chips. `npm run check:layout` (`scripts/check-layout.mjs`, offline, under a second) scans the stylesheets in `components/` and `app/` and fails on a rotate/skew other than the vertical-text `rotate(180deg)`, or on a white/`#fff`/`var(--paper)` border, outline or hard ring on a photo or chip selector. The paint-chip hang tags are allow-listed in the script. Run `npm run check` before pushing.
