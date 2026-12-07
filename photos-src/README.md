# Original photos

Put full-size originals here, named to match `content/photos.ts`, then run:

```
npm run photos
```

Example: `photos-src/sage-and-sky/hero.jpg` becomes `public/img/sage-and-sky/hero.jpg`, resized to a 2000 px long edge.

Originals can be JPEG, PNG, BMP or TIFF. Export iPhone HEIC photos as JPEG first.

Material samples go in `<slug>/materials/` and come out at up to 1600 px:

- `<slug>/materials/trim/<name>.png`: a flat sample (stone, tile, wood) photographed as a board on white. It is trimmed to the sample's face, so no white surround, edge or shadow shows on the page.
- `<slug>/materials/<name>.png`: a product shot (pendant, faucet, hardware), kept whole. `npm run photos` prints its background colour for `product(...)` in `content/photos.ts`.

The originals in this folder stay on your computer. Git ignores them, so only the web-sized copies are committed.

Run `npm run photos` with nothing new in this folder to list the photos that are still missing.
