---
name: upgrade-dependencies
description: Upgrade npm dependencies of the homepage safely, including major versions, following each library's official migration guide. Use when asked to update, bump or upgrade dependencies, or when Dependabot PRs need to be handled.
---

# Upgrade dependencies

1. Inventory: `pnpm outdated`. Group by ecosystem (Astro, Solid/Kobalte/icons, nanostores, Firebase, tooling).
2. For every **major** bump, read the official upgrade guide or changelog before changing code, e.g.
   - Astro: `https://raw.githubusercontent.com/withastro/docs/main/src/content/docs/en/guides/upgrade-to/v<N>.mdx`
   - Kobalte: `https://raw.githubusercontent.com/kobaltedev/kobalte/main/packages/core/CHANGELOG.md`
   - Others: the package's GitHub releases or `CHANGELOG.md`.

   Write down every breaking change that applies to this codebase.
3. Check peer dependencies before upgrading a framework (`npm view <pkg> peerDependencies`). Solid 2 is blocked
   until `lucide-solid` and `@nanostores/solid` declare support for it.
4. Check the `engines` field of new versions (Firebase 13 needs Node >= 24.12). Update `.nvmrc`,
   `package.json#engines` and CI if needed.
5. Upgrade with `pnpm add <pkg>@<version>` (or `-D`), apply the code changes, then run `pnpm verify`.
6. If pnpm reports ignored build scripts, decide explicitly in `pnpm-workspace.yaml#allowBuilds`.
7. Use the `verify-site` skill to check the rendered pages, the cookie dialog and the console.
8. In the PR description, list each major upgrade with the guide used and the changes made.
