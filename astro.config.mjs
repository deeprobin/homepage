// @ts-check
import sitemap from "@astrojs/sitemap";
import solidJs from "@astrojs/solid-js";
import compress from "astro-compress";
import { defineConfig } from "astro/config";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: "https://deeprobin.de",
  // Keep the HTML-aware whitespace handling of Astro <= 6 (Astro 7 defaults to "jsx").
  compressHTML: true,
  // Built-in replacement for the deprecated @astrojs/prefetch integration.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  integrations: [
    solidJs(),
    sitemap(),
    // Must be the last integration so it sees the final build output.
    compress(),
  ],
});
