@AGENTS.md

# YAN portfolio

Static Next.js site, published to https://suzycheung1115-lang.github.io by `.github/workflows/deploy.yml` on every push to `main`. The README describes the folder layout and components.

- Edit words, projects and photos in `content/`. Layout and styling live in `components/` and `app/globals.css`.
- Check a change with `npm run check` (typecheck, layout check, build, photo check). The build writes `out/`. `check:layout` fails on tilted elements or white borders on photos; `check:photos` fails if a project photo is missing from its page.
- Suzy's standing instruction: push finished work straight to `main` (no pull request), after `npm run check` passes. A session's own working branch may be pushed too. Use normal pushes only, never force-push.
- Keep the look of the "作品集 · 高奢排版方向" design canvas: Cormorant Garamond and EB Garamond, the paper and ground colours in `globals.css`, spaced small-caps labels. Don't add a CSS framework.
- Photos: originals go in `photos-src/` (not committed), then `npm run photos`. Never change a photo's colour, crop or content in code. Retouching follows the picture-cleanup skill in `suzycheung-dot/suzy-ai`.
- On Suzy's Windows PC, Application Control blocks native modules. `scripts/next.mjs` and the jimp-based `scripts/photos.mjs` work around it. Don't swap in sharp or Turbopack.
- At every session start, `scripts/session-start.mjs` prints a project briefing: repo, live site, git state, photo and project status, and whether Suzy AI is loaded. In cloud sessions it runs `npm ci` first. Keep it fast, offline and non-failing.
- Cloud environments install Suzy AI through `scripts/cloud-setup.sh`, pasted into the environment's setup script, or through claude.ai/customize/plugins. Cloud sessions ignore the marketplace declared in `.claude/settings.json`.
- `.claude/settings.json` also enables the Suzy AI plugin (`suzycheung-dot/suzy-ai`). Use its skills where they apply. When Suzy gives feedback or a correction, record it and improve the relevant skill in that repo, following its `AGENTS.md`.
