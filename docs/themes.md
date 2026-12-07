# Themes

A theme is a named pairing of a surface and the text that sits on it: ink on paper, paper on walnut, ink on yolk yellow. Each one is a `.theme-<name>` class in `app/globals.css`. Put the class on a section and its background, and every type style inside it (`.t-label`, `.t-title`, `.t-body`, `.t-note`, links), follow.

## Role tokens

The palette lives in `:root` in `app/globals.css`. Change a value there and every theme that uses it follows.

| Token | Value | Role |
| --- | --- | --- |
| `--ground` | `#e9e5df` | Page background |
| `--paper` | `#f5f3ef` | Board panels; text on dark surfaces |
| `--ink` | `#2e2a26` | Headings and labels; text on light surfaces |
| `--ink-soft` | `#4a433c` | Body copy |
| `--ink-mute` | `#5a524a` | Captions |
| `--accent` | `#7e4a2e` (walnut) | Accent. Project pages replace it with their own, from `tones.ts` |
| `--walnut` | alias of `--accent` | The house walnut. Stays walnut on project pages (statement italics, link hover) |

Supporting tokens: `--paper-soft` `#e4ded6` and `--paper-mute` `#d6cec4` (softer text levels on dark surfaces), `--rule-paper` `#ddd6cc` (hairlines on paper), and the colour blocks `--ochre` `#f4bb09`, `--cocoa` `#442e1d`, `--oak` `#c89e78`, `--sage` `#9ca781`, `--sky` `#6f8fa0`, all taken from the projects' palettes.

Each theme class sets five variables, and type styles read only these:

| Variable | Meaning |
| --- | --- |
| `--surface` | The background |
| `--on-surface` | Headings, labels, links |
| `--on-surface-soft` | Body copy |
| `--on-surface-mute` | Captions |
| `--rule` | Hairline rules |

Outside any theme they default to ink on the ground.

## The themes

Contrast is the WCAG ratio. Body text needs 4.5:1; large or spaced display titles need 3:1.

| Theme | Surface | Text | Soft text | Contrast (text / soft / mute) | Where it's used |
| --- | --- | --- | --- | --- | --- |
| `theme-paper` | paper `#f5f3ef` | ink `#2e2a26` | `#4a433c` | 12.8 / 8.8 / 6.9 | Every board (the `Board` default). Rule `#ddd6cc` in the project facts |
| `theme-ground` | ground `#e9e5df` | ink `#2e2a26` | `#4a433c` | 11.4 / 7.8 / 6.1 | The page itself, header and footer (the `:root` default) |
| `theme-walnut` | walnut `#7e4a2e` | paper `#f5f3ef` | `#e4ded6` | 6.5 / 5.4 / 4.6 | Home: the About panel (which sets pure white, 7.2:1) |
| `theme-ink` | ink `#2e2a26` | paper `#f5f3ef` | `#e4ded6` | 12.8 / 10.7 / 9.1 | Not used on its own yet; `theme-deep` falls back to it |
| `theme-deep` | project `--deep` | paper `#f5f3ef` | `#e4ded6` | 7.0 to 11.9 on the boards in use (captions 5.0 to 8.4) | Editorial boards: Charcoal & Brass (StackedName), Clean Lines (BandDetails), Quiet Drape (SplitThumbs); the colour block of Stone & Water's StatementBlock (no text) |
| `theme-accent` | project `--accent` | `--on-accent` (ink or paper) | same | 5.5 to 6.3 on the boards in use | Editorial boards: Garden Light (SplitThumbs), Sunlit Oak (TitleBehind), Soft Light (StackedName); the colour block of Sunny Side's StatementBlock (no text) |
| `theme-ochre` | `#f4bb09` | ink `#2e2a26` | ink | 8.1 | Home: Sunny Side split |
| `theme-oak` | `#c89e78` | ink `#2e2a26` | ink | 5.8 | Home: Garden Light split |
| `theme-cocoa` | `#442e1d` | paper `#f5f3ef` | `#e4ded6` | 11.5 / 9.5 / 8.2 | Home: Cocoa Lounge split; Cocoa Lounge's CroppedTitle board (`tone: 'cocoa'`, paper type on cocoa) |
| `theme-sage` | `#9ca781` | ink `#2e2a26` | ink | 5.6 | Not used yet (Sage & Sky palette) |
| `theme-sky` | `#6f8fa0` | ink `#2e2a26` | ink | **4.1: large type only** | Not used yet (Sage & Sky palette) |
| `theme-photo` | the photo (no background) | white `#fff` | white | depends on photo and shade | Home cover, project heroes, `over` covers, the featured works card, collage overlay words |

On the light colour blocks (ochre, oak, sage, sky) all three text levels are ink: the softer browns drop below 4.5:1 there (ochre mute 4.4, oak soft 4.0).

### Pairs that don't pass yet

Nothing below has been changed, so the site looks the same. Each is a proposal for Suzy.

- **Sky** with ink is 4.1:1, enough for a large title but not for body text; with paper it is 3.1:1. To use sky behind body copy, lighten it toward paper: `#8aa3b0` (20% paper) gives 5.4:1 with ink. Or darken it toward ink, `#55676f`, for 5.3:1 with paper.
- **Accent on paper as type.** The year on `split` covers is set in `--accent`. On Sage & Sky (2.7:1), Garden Light (2.2:1) and Sunlit Oak (2.0:1) it is below 3:1 even at its large size. Fix: set the year in `--deep`, or choose a darker `page.tones.accent`.
- **Accent boards on some projects.** `theme-accent` passes on every project that uses it now. On Cocoa Lounge (3.5:1), Soft Glow (3.3:1), Quiet Walnut (4.0:1) and Warm Shadow (4.4:1) the accent with ink is large-type only, so the small corner labels would fail. Before giving those projects an accent board with text, set a lighter `page.tones.accent`. (A StatementBlock's colour block carries no text, so it is safe on any project.)
- **Deep boards, captions.** `--paper-mute` on the deep tones of Sunlit Oak (4.2:1), Garden Light (4.3:1) and Sunny Side (4.5:1) is borderline. Those projects don't use deep boards today.
- ~~**Palette field bands**~~ Fixed: every word set on a palette colour now goes through `onColour()` in `components/tones.ts` (see "Text on a palette colour" below). Clean Lines "Oak", Warm Shadow "Pale oak" and "Timber" now take ink (4.6 to 4.7:1).

## Palette displays

A project's `palette` section can be drawn in nine ways, all of them straight (no fanned or tilted chips) (`components/Palettes.tsx`, plus `Palette` and `PaletteField` in `components/Materials.tsx`). Every display takes the same data, the section's `swatches` (`name`, `hex`, optional `note` and `share`) and `photo`, plus the page's material samples and opening lede, so any project can switch style with one line in `content/projects.ts`:

```ts
{ type: 'palette', style: 'overlay', variant: 'cascade', … }
```

| Style (`variant`) | Look | Best for | Used in |
| --- | --- | --- | --- |
| `chips` (default) | Five colour cards beside the source photo, an accent square over its corner | Pale, close palettes that need the photo to read | Garden Light |
| `field` | A compact row of colour cards (168px tall) inside the board margins, widest first, numbered and named inside; slim rows on phones | Strong, deep palettes | Cocoa Lounge |
| `overlay` (`left`, `right`, `centre`) | Colour cards stacked in a column over a full-bleed photo, name in spaced caps, hex in italic | A strong architectural or landscape photo | Charcoal & Brass (left), Soft Light (right); centre not used yet |
| `overlay` (`cascade`) | The same cards stepping down and across the photo | Dark, graphic interiors with depth | Warm Shadow |
| `dots` | Circles on a ground of one swatch (`ground`, default the darkest), hex and name beneath | Warm, compact palettes | Quiet Walnut |
| `strips` (`flat`) | Tall strips side by side, a concept paragraph (`text`, else the lede) and a legend | Palettes with a story to tell | Sunny Side (yolk, olive and oak as a breakfast plate) |
| `strips` (`material`) | Material crops alternating with flat colours | Projects whose character is texture (fabric, stone) | Quiet Drape |
| `tags` (`grid`) | Paint-chip hang tags with a punched hole, number, colour square, name and hex, on the ground | Soft, pastel or plaster palettes | Soft Glow |
| `dots` (`photo`) | A small row of circles over the project photo, numbered legend beneath | Photo-led pages that want the colour light | Sage & Sky |
| `proportion` | One bar, each colour as wide as its share (`share`, else most-used first) | Minimal palettes of few colours | Clean Lines |
| `index` | A numbered list: large numerals in the project's deep tone, a colour bar, name, hex, note | Classic, high-contrast palettes | Modern Classic |
| `column` (`flip`) | A column of colour blocks sized by share beside a tall photo; `flip` puts the photo on the right | Portrait photos; tonal ranges (oaks, creams) | Stone & Water; Sunlit Oak (flip, beside the portrait galley photo) |

No two neighbouring projects in Selected Works share a display (Sunlit Oak's column sits between Modern Classic's index and Clean Lines' proportion bar). The `fan` deck was removed in December 2026: Suzy asked to "always keep straight display". Every style and variant is drawn on `/library/` with real data.

### Text on a palette colour

`onColour(hex, size)` in `components/tones.ts` returns ink or paper, whichever contrasts more (WCAG ratio). Small text (labels, hex codes, notes) needs 4.5:1, large display type 3:1. On a mid-tone where neither passes, it deepens ink toward black (or lifts paper toward white) just far enough. `surfaceVars(hex)` turns a colour into a theme (`--surface`, `--on-surface…`, `--rule`) so the `.t-*` styles inside follow. Every palette display uses them; the lowest ratio on the site's palettes is 4.5:1 (Soft Glow "Pale wood", Cocoa Lounge "Oak" and "Copper", Stone & Water "Teak", which get a deepened ink).

## Using a theme

On a board, pass the theme as its tone:

```tsx
<Board tone="ochre">…</Board>
```

An editorial board in `content/projects.ts` (any of the eight takes a `tone`; a StatementBlock also takes a `block` for its colour field):

```ts
{ type: 'split', tone: 'deep', photo: ph.…, title: ['The', 'Showroom'], text: '…' }
```

A home page split, in `content/home.ts`:

```ts
{ kind: 'split', theme: 'cocoa', … }
```

Any other element:

```tsx
<div className="theme-walnut">…</div>
```

In a component's CSS, colour text with the theme variables, never with `--ink` or a hex value, so it follows whatever theme it lands in:

```css
.caption { color: var(--on-surface-mute); border-top: 1px solid var(--rule); }
```

Use `--ink`, `--paper` and the other role tokens directly only for something that keeps its own colour wherever it sits, such as the paper number tag on a material sample.

To add a theme, add its colour to `:root`, add a `.theme-<name>` block that sets all five variables, add the name to the shared background rule above the themes and to `ThemeName` in `content/types.ts`, check its contrast, and add a row to the table here.

## Per-project tones

`components/tones.ts` gives each project page two colours, set as CSS variables on the page wrapper:

- `--deep`: the darkest palette swatch, mixed 60% toward ink when it is pale. Used by `theme-deep` and for the large display type on paper: the `behind` and `split` cover names and the room numerals.
- `--accent`: the most colourful swatch. Used by `theme-accent` and the year on `split` covers. `--on-accent` is ink when the accent is light and paper when it is dark.

Set `page.tones: { deep: '#…', accent: '#…' }` on a project to choose them by hand. Off project pages, `--deep` is ink and `--accent` is walnut.

## Rules

- Paper is the default. Most boards stay `theme-paper`; colour is the exception that makes a page memorable.
- Use one, at most two, colourful blocks per page (a deep or accent editorial board, a StatementBlock's colour field, a colour split). On the home page, keep colour splits apart, with photo or paper spreads between them.
- Take colours from the project's own photographs and palette. Don't invent new ones.
- Keep the type: Cormorant Garamond for display, EB Garamond for text, spaced small-caps labels. A theme changes colour only, never fonts or spacing.
- Check contrast before using a theme for body text. On a colour block, keep the copy short and the type large.
- Keep everything upright. Suzy (December 2026) doesn't like tilted or crooked placements: photos, tags, cards and colour chips sit square to the page, and variety comes from size and position on a clear grid. The only `rotate()` allowed is `rotate(180deg)` with `writing-mode`, for vertical text.
- Don't lay small photos over a large photo, on project pages or on the home page. Extra photos stand on their own beside or below the big one, borderless, at varied sizes on a clear grid (see SplitThumbs, the home spreads and the Scatter board).
- No white or paper borders, frames or mats on any photo or colour chip ("I don't like any white borders", December 2026). Photos and chips sit edge to edge on the paper or the colour block. The paint-chip hang tags of the `tags` palette are white cards by design and stay. Soft drop shadows are not borders: the material-collage pieces, overlay palette cards, tags and the overlay room card keep theirs.
- `npm run check:layout` (`scripts/check-layout.mjs`) guards the two rules above: it fails on any rotate/skew other than the vertical-text 180deg, and on a white, `#fff` or `var(--paper)` border, outline or hard ring on a photo or chip selector. Allow-listed exceptions are listed at the top of the script.
- White type over a photo (`theme-photo`) always needs a shade under it, as `HeroImage`, `Cover` and the home cover have.
