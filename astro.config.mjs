// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
import { defineConfig } from "astro/config";

export default defineConfig({
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    build: {
      // Inline the small page scripts (so the page also works opened from disk); never inline fonts or images.
      assetsInlineLimit: (file) => (/\.(ts|js|mjs)$/.test(file) ? true : false),
    },
  },
});
