# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Copilot, Cursor, …) working in this repository.

## Project

Personal homepage of Robin Lindner, served at <https://deeprobin.de> via Firebase Hosting.
Static site built with **Astro 7** and **SolidJS 1.9** islands, UI primitives from **Kobalte 0.13**.

- `src/pages/` – routes (`index.astro`, `vita.astro`, `privacy.astro`). Page metadata is built with `MetaBuilder` from `src/meta.ts`.
- `src/layouts/MinimalLayout.astro` – the only layout: `<head>`, favicons, cookie dialog, tracking scripts.
- `src/components/<Name>/<Name>.tsx` + `style.scss` – Solid components, one folder each.
- `src/local-storage.ts` – persisted cookie-consent atoms (nanostores).
- `src/firebase.ts`, `src/clarity.ts` – analytics; **must only start after consent** (see below).
- `public/` – static files served as-is, including `llms.txt` and `robots.txt`.

## Commands

Use **pnpm** (version pinned in `package.json#packageManager`) and **Node 24** (`.nvmrc`).

```sh
pnpm install --frozen-lockfile
pnpm dev          # dev server on http://localhost:4321
pnpm lint         # Biome lint + format check   (pnpm lint:fix to apply)
pnpm check        # astro check (TypeScript, strictest)
pnpm build        # static build into dist/
pnpm verify       # lint + check + build – run before every commit
```

CI (`.github/workflows/ci.yml`) runs the same three steps. Pushes to `main` deploy to Firebase Hosting; PRs get a
preview channel.

## Conventions

- Formatting and linting: Biome (`biome.json`). Do not add Prettier or ESLint.
- TypeScript is `astro/tsconfigs/strictest`; keep `pnpm check` at 0 errors / 0 warnings.
- Solid components use `class`, not `className`. Import Kobalte per component (`@kobalte/core/dialog`) and use the
  component itself as root (`<Dialog>`, not `<Dialog.Root>`).
- Icons: `lucide-solid` for UI icons; brand icons from `solid-icons/fa` (Lucide has no brand icons).
- Astro 7 uses a strict Rust compiler: close every non-void tag and keep HTML nesting valid (no `<div>` in `<p>`).
- Layout: never give sections a fixed `height`; use `min-height`. Images need `max-width: 100%`.
- Site copy is **English**. Keep `public/llms.txt` and the JSON-LD in `src/pages/index.astro` in sync with the
  visible content.
- Do not commit `dist/`, `.astro/` or `node_modules/`.

## Privacy and consent (important)

The site is operated from Germany (GDPR/TDDDG). Tracking code must not run before the visitor opts in:

- Firebase Analytics/Performance only when `performanceCookiesEnabledAtom` is `true`.
- Microsoft Clarity only when `functionalCookiesEnabledAtom` is `true`.
- New third-party scripts, fonts or embeds need a consent category **and** an update of the privacy policy in
  `src/pages/privacy.astro` (bump its `LAST_UPDATED`). Prefer self-hosting (e.g. Fontsource) over CDNs.
- The privacy policy lists the localStorage keys from `src/local-storage.ts`; keep both in sync.
- Visitors reopen the cookie dialog via any element with `data-cookie-settings` (`src/cookie-settings.ts`).
- The legal notice (Impressum) is hosted at lindnerit.io/legal-details.

The Firebase web config in `src/firebase.ts` is public by design and not a secret.

## Dependencies

- Major upgrades: follow the official upgrade guide of the library and note the steps in the PR.
- Solid stays on 1.x until `lucide-solid` and `@nanostores/solid` support Solid 2 (then also move to Kobalte 2
  and `@astrojs/solid-js` 8).
- `pnpm-workspace.yaml#allowBuilds` lists which dependencies may run install scripts.

## Agent resources

- Skills: `.claude/skills/` (`update-content`, `upgrade-dependencies`, `verify-site`).
- Subagents: `.claude/agents/` (`content-reviewer`, `site-auditor`).
