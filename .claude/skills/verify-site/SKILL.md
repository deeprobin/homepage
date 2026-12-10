---
name: verify-site
description: Build the homepage, serve it locally and check it in a real browser (screenshots on desktop and mobile, console errors, cookie dialog, horizontal overflow, consent). Use after visual, layout, content or dependency changes and before opening a PR.
---

# Verify the site in a browser

1. `pnpm verify` must pass (lint, type-check, build).
2. Start the preview server in the background: `pnpm preview --port 4321`.
3. With Playwright (Chromium), for `/` and `/vita/` at 1280×900 and 390×844:
   - collect `console` errors/warnings and `pageerror` events – there must be none;
   - screenshot with the cookie dialog open;
   - click **Decline everything**, confirm the dialog closes, take a full-page screenshot;
   - assert `document.documentElement.scrollWidth === innerWidth` (no horizontal overflow);
   - on `/`, hover a skill and confirm the hover card appears.
4. Look at the screenshots: no overlapping sections, readable text, images not distorted.
5. Consent check: before accepting cookies, no requests to `google-analytics.com`, Firebase logging or
   `clarity.ms` may be made (`page.on('request')`).
6. Stop the preview server you started (by its PID) and report the results with the screenshot paths.
