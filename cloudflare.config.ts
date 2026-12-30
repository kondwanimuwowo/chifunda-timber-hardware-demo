import { defineConfig } from "cf/config"

// A static site: the Worker only serves the built files, and unknown paths fall back to the app.
export default defineConfig({
  worker: {
    name: "chifunda-timber-hardware-demo",
    compatibilityDate: "2026-12-01",
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
})
