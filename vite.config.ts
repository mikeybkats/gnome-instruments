import { defineConfig } from "vite";

/**
 * GitHub Pages serves a project site from `/<repo>/`, so the deploy
 * workflow sets BASE_PATH=/gnome-instruments/. Local dev stays at `/`.
 */
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  build: {
    target: "es2022",
  },
});
