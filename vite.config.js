import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
// No dev proxy: every call goes to the backend through an absolute URL in
// src/utils/server-config.js, so there is nothing for a proxy to do. The one
// that used to sit here pointed at the retired shared backend.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});