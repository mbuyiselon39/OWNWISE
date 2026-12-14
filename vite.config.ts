import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import fs from "fs";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Cloudflare Rocket Loader rewrites <script type="module"> into a classic
 * script, which makes the whole app fail to start (blank page). Cloudflare skips
 * any script that carries data-cfasync="false", so tag every script in the
 * built page with it. Harmless on every other host.
 */
const keepCloudflareHandsOff = (): Plugin => ({
  name: "keep-cloudflare-hands-off",
  apply: "build",
  enforce: "post",
  closeBundle() {
    const file = path.resolve(__dirname, "dist/index.html");
    if (!fs.existsSync(file)) return;
    const html = fs.readFileSync(file, "utf8").replace(/^(\s*)<script(?![^>]*data-cfasync)(?=[\s>])/gm, '$1<script data-cfasync="false"');
    fs.writeFileSync(file, html);
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile(), keepCloudflareHandsOff()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
