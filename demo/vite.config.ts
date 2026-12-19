import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "atelier-css/theme": path.resolve(__dirname, "../packages/themes/theme.js"),
      "atelier-css": path.resolve(__dirname, "../packages/themes"),
    },
  },
  server: {
    fs: {
      allow: [path.resolve(__dirname, "..")],
    },
  },
});
