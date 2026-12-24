import { defineConfig } from "vite";

/**
 * The live site is served from the custom domain root, so the deploy
 * workflow sets BASE_PATH=/. Local dev also stays at `/`.
 */
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  build: {
    target: "es2022",
  },
});
