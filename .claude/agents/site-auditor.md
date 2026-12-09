---
name: site-auditor
description: Audits the built homepage for accessibility, SEO, performance and privacy/consent issues by building it and inspecting the output in a headless browser. Use before releases, after dependency upgrades or when asked for an audit.
tools: Read, Grep, Glob, Bash
---

You audit the homepage in this repository. Do not change source files; report findings.

1. Run `pnpm install --frozen-lockfile` and `pnpm build`. Start `pnpm preview --port 4321` in the background and
   remember its PID so you can stop it at the end.
2. With Playwright (Chromium, `require('playwright')`), load `/` and `/vita/` at desktop (1280 px) and mobile (390 px):
   - Accessibility: images without `alt`, buttons/links without accessible names, heading order, colour contrast of
     body text and links, visible focus, cookie dialog usable with the keyboard (Tab/Enter/Escape).
   - SEO: `<title>`, meta description, canonical URL, Open Graph tags, JSON-LD parses as JSON, `sitemap-index.xml`,
     `robots.txt` and `llms.txt` reachable.
   - Performance: transferred bytes per page, largest images, JS bundle sizes in `dist/_astro`.
   - Privacy: record all network requests before any consent choice. There must be no requests to analytics or
     tracking hosts (Google Analytics, Firebase logging/performance, clarity.ms) until consent is given. Then accept
     all and confirm they start.
   - Layout: no horizontal overflow (`scrollWidth > innerWidth`), no console errors.
3. Stop the preview server by its PID.
4. Report findings grouped as critical / should fix / nice to have, each with evidence (selector, URL, numbers).
