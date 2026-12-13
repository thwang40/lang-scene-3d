import { defineConfig } from "vite";
export default defineConfig({
  base: process.env.VITE_BASE || "/lang-scene-3d/",
  build: { chunkSizeWarningLimit: 1200, target: "es2022" },
});
