# YAN — Interior Design

Portfolio site, built with Next.js (App Router) as a static export and published by GitHub Actions to <https://suzycheung1115-lang.github.io>.

The look comes from the "作品集 · 高奢排版方向" design canvas.

## Run it

```
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run photos     # resize originals from photos-src/ into public/img/
```

## Where things live

| Folder | What's in it |
| --- | --- |
| `content/` | All words and data. Most edits happen here. |
| `content/projects.ts` | Every project. The first one is the featured card in Selected Works. A project with a `page` gets its own page at `/works/<slug>/`. |
| `content/home.ts` | Home page boards: studio collage, commercial, about, material samples. |
| `content/photos.ts` | Every photo, with its alt text. |
| `content/site.ts` | Name, navigation, social links, footer. |
| `components/` | Reusable building blocks (below). |
| `app/` | Pages: home, `works/[slug]`, 404. `globals.css` holds the colours, fonts and type styles. |
| `photos-src/` | Your full-size originals. They stay on your computer and aren't committed. |

## Components

- `Board`: the paper panel with corner labels. Every section sits on one.
- `Collage`: freely placed photos and text, using the canvas's coordinates. It scales with the screen and stacks on phones.
- `HeroImage`: full-width photo with white type laid over it.
- `WorksGrid`: the featured card plus thumbnails.
- `SampleRow`, `MaterialList`, `Palette`, `DetailGrid`: material and detail boards.
- `ProjectSections`: draws a project's `sections` list in order.
- `ProjectStory`: the overview, room and story boards used on most project pages.
- `Photo`: an image, or a labelled placeholder if the file isn't there yet.
- `SiteHeader`, `SiteFooter`, `ProjectNav`.

## Add a project page

1. Put its photos in `photos-src/<slug>/` and run `npm run photos`.
2. Add the photos to `content/photos.ts`.
3. In `content/projects.ts`, give the project a `page` with a `hero` and `sections`. Most pages use three section types: `overview` (opening sentence, description, facts), `room` (a numbered label, a caption and one or two photos, `left`, `right` or `wide`) and `story` (one large sentence). Copy Charcoal & Brass as a starting point. Sage & Sky shows the collage, palette, material and detail boards.

## Notes for this Windows PC

Windows Application Control blocks downloaded native modules here. The workarounds:

- `scripts/next.mjs` runs Next with its WebAssembly compiler and webpack instead of the native compiler and Turbopack.
- `scripts/photos.mjs` uses `jimp`, which is pure JavaScript, instead of `sharp`.

GitHub Actions runs the same commands on Linux.
