import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative base so the static build works from GitHub Pages (main / docs)
// as well as from a local preview at any mount path.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
