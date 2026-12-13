import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    // The site is previewed inside a hosted sandbox, where the browser reaches
    // the dev server through a proxied hostname rather than localhost. Vite
    // rejects unknown host headers by default (DNS-rebinding protection), so
    // the preview domains and the sandbox host suffixes are allow-listed here.
    // `true` keeps the protection for anything not listed by falling back to
    // Vite's own host check rather than disabling it outright.
    host: true,
    port: 5173,
    strictPort: false,
    allowedHosts: [".e2b.app", ".arena.ai", ".localhost", "localhost", "127.0.0.1"],
    // Fail loudly rather than serving a blank page if the entry is broken.
    hmr: { overlay: true },
  },
  preview: {
    host: true,
    allowedHosts: [".e2b.app", ".arena.ai", ".localhost", "localhost", "127.0.0.1"],
  },
});
