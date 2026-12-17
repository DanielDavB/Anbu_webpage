# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Spanish-language marketing site for ANBU, a music production studio ("Estudio de Producción Musical") — purple (`#774782`) accent on a near-black base, with Japanese decorative motifs (torii, sakura, seigaiha, asanoha). Live at **https://anbustudio.mx/**, hosted on shared cPanel hosting (hospedando.mx).

This repo was originally produced by an AI website-builder tool ("omelette") that generates no-build, browser-native React prototypes (global scripts loaded via Babel Standalone from CDN, no `import`/`export`). It has since been **fully migrated to a standard Vite + ES modules setup** — the old dual-build-system problem (broken Vite scaffold alongside working Babel-in-browser HTML files) no longer exists. There is a single, working build system.

## Build system: Vite + ES modules

- `index.html` (repo root) — real Vite entry for the main site. Contains `<div id="root">` and `<script type="module" src="/src/main.jsx">`.
- `src/main.jsx` → imports `App` from `src/app.jsx` and `tokens.css`, mounts to `#root`.
- `src/app.jsx` → `export default function App()`, composes the page: `Header`, `Hero`, `Works` (from `Tracks.jsx`), `Services`/`About`/`Clients` (from `Sections.jsx`), `Booking`/`Footer` (from `Booking.jsx`), plus the `TweaksPanel` edit-mode UI (color/theme/decoration sliders, driven by `useTweaks`).
- `promo.html` (repo root) — second Vite entry, for the standalone 1920×1080 promo-video scene (`src/promo-main.jsx` → `Stage` from `animations.jsx` wrapping `PromoVideo` from `VideoScenes.jsx`). Recorded via screen capture; not linked to from the main site.
- Every component file in `src/*.jsx` (except `main.jsx`/`promo-main.jsx`) uses real `export const` / `export default` / `export function` — no more `Object.assign(window, ...)` global-script pattern anywhere in the codebase.
- `vite.config.js` declares both HTML files as Rollup inputs (`main` and `promo`).

### Commands

```
npm run dev       # vite dev server — serves the real site at localhost, works as-is
npm run build     # vite build — outputs a self-contained dist/ (index.html, promo.html, assets/)
npm run preview   # vite preview — serve the dist/ build locally
```

No test suite, linter config, or CI in this repo.

The production build is fully self-contained: the ANBU logo/mark (`Logo.jsx`) and all Japanese decorative motifs (`Decor.jsx`) are inline SVG (path data embedded as JS strings), so there are no external image assets the build depends on.

## Directory structure

- `src/*.jsx`, `src/*.css`, `src/*.js` — all editable source.
  - Anbu-specific: `Header.jsx`, `Hero.jsx`, `Sections.jsx` (`Services`, `About`, `Clients`), `Tracks.jsx` (`Works`), `Booking.jsx` (`Booking`, `Footer`), `Logo.jsx` (`LogoMark`, `LogoFull`), `Decor.jsx` (Japanese motif components: `Seigaiha`, `RisingSun`, `Maru`, `KanjiColumn`, `Hanko`, `Asanoha`, `SakuraPetal`/`SakuraField`, `Torii`, plus the `useBP` responsive breakpoint hook), `VideoScenes.jsx` (`PromoVideo`).
  - Generic reusable scaffold (not Anbu-specific, part of the omelette starter kit, marked `@ds-adherence-ignore`): `tweaks-panel.jsx` (the `useTweaks`/`TweaksPanel`/`Tweak*` edit-mode UI system), `animations.jsx` (`Stage`/`Sprite`/`useTimeline`/`Easing` animation framework), `image-slot.js` (a `<image-slot>` custom element for drag-and-drop image placeholders; used once, in `Sections.jsx`'s `About` section, for the studio/producer photo). It persists dropped images via a `.image-slots.state.json` sidecar written through a `window.omelette.writeFile` host bridge — that bridge only exists inside the omelette tool's own runtime, so outside of it the slot is effectively read-only (the currently-persisted image lives under `uploads/`).
  - `tokens.css` — all design tokens as CSS custom properties: grayscale, the `--purple` accent (other purple shades derived via `color-mix()` so changing one value cascades), fonts (Syne/Outfit/Space Mono/Shippori Mincho via Google Fonts), type scale, 8px spacing grid, easing/duration. Dark is default; `[data-theme="light"]` overrides the grayscale. Imported directly by both `main.jsx` and `promo-main.jsx`.
- `assets/` — original exported ANBU logo SVGs (`anbu-logo.svg`, `anbu-mark.svg`). **Legacy/unreferenced** — `Logo.jsx` now inlines the same path data directly, so nothing in the build loads from this folder.
- `uploads/` — images dropped via `<image-slot>` (drag-and-drop persistence target: the About-section studio photo), plus a duplicate logo SVG.
- `screenshots/` — ad-hoc PNG captures taken during development/review (promo scenes, etc.); not referenced by any page.
- `dist/` — build output of `npm run build`. Gitignored. Not committed; regenerate with `npm run build` before every deploy.

## Deploying to production (hospedando.mx / cPanel)

The site is deployed as a static build, not via git push or CI:

1. `npm run build` → produces `dist/` containing `index.html`, `promo.html`, `assets/*.js`/`*.css`.
2. Zip the **contents** of `dist/` (not the folder itself — files need to land directly in `public_html`, not in a `public_html/dist/` subfolder).
3. Upload the zip via cPanel File Manager into `public_html`, then use "Extraer"/Extract there. Delete the old bundler-era files first if they're still present (an old omelette export `index.html` with a `__bundler_thumbnail` "Unpacking..." loader may still be sitting in `public_html` from before the migration).
4. hospedando.mx fronts requests through what appears to be an nginx-based full-page cache. It has been observed serving a stale cached copy of the bare `/` route for hours after `index.html` was correctly replaced on origin (confirmed via `Last-Modified` header and by comparing `/` vs `/index.html` vs `/?cachebust`). After deploying, if the live site doesn't reflect changes even in incognito, check cPanel for a **LiteSpeed Cache Manager** or **Cloudflare** purge tool before assuming the upload failed — verify first by requesting the URL with a random query string appended, which bypasses this cache.

There is no `.git` repository in this working directory (verified — plain filesystem, not version-controlled as of this writing).
