# deeprobin.de

Personal homepage of Robin Lindner – <https://deeprobin.de>.

Built with [Astro](https://astro.build) and [SolidJS](https://www.solidjs.com) islands
([Kobalte](https://kobalte.dev) for accessible UI primitives), deployed to Firebase Hosting.

## Requirements

- Node.js 24 (see `.nvmrc`)
- pnpm (version pinned via `packageManager`; `corepack enable` picks it up)

## Commands

| Command         | Action                                   |
| :-------------- | :--------------------------------------- |
| `pnpm install`  | Install dependencies                     |
| `pnpm dev`      | Start the dev server at `localhost:4321` |
| `pnpm lint`     | Lint and format check with Biome         |
| `pnpm lint:fix` | Apply Biome fixes and formatting         |
| `pnpm check`    | Type-check with `astro check`            |
| `pnpm build`    | Build the static site into `./dist/`     |
| `pnpm preview`  | Preview the production build locally     |
| `pnpm verify`   | `lint` + `check` + `build` (same as CI)  |

## Project structure

```text
public/                 static files (favicons, images, robots.txt, llms.txt, manifest)
src/
├── assets/             images processed by astro:assets
├── components/         Solid components, one folder per component (+ style.scss)
├── layouts/            MinimalLayout.astro (head, cookie dialog, tracking)
├── pages/              routes: index.astro, vita.astro
├── firebase.ts         Firebase Analytics/Performance (consent-gated)
├── clarity.ts          Microsoft Clarity (consent-gated)
├── local-storage.ts    persisted cookie-consent state
└── meta.ts             MetaBuilder for SEO metadata
```

## CI/CD

- `.github/workflows/ci.yml` – lint, type-check and build on every push and pull request.
- `.github/workflows/firebase-hosting-pull-request.yml` – preview deployment for pull requests.
- `.github/workflows/firebase-hosting-merge.yml` – production deployment on pushes to `main`.
- Dependabot keeps npm packages and GitHub Actions up to date.

## AI agents

`AGENTS.md` (also loaded via `CLAUDE.md`) describes the project, conventions and privacy rules for coding agents.
Claude Code additionally finds project skills in `.claude/skills/` and subagents in `.claude/agents/`.
The public site exposes an LLM-friendly summary at [`/llms.txt`](public/llms.txt).
