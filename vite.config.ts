import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";
import { staticSeo } from "./seo-build.ts";

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwind(),
    staticSeo(loadEnv(mode, process.cwd()).VITE_SITE_URL),
  ],
  server: { watch: { ignored: ["**/.pnpm-backup/**"] } },
}));
