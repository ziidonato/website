// @ts-check

import cloudflare from "@astrojs/cloudflare"
import mdx from "@astrojs/mdx"
import react from "@astrojs/react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ["vps"],
    },
    build: {
      rollupOptions: {
        // CF Workers Builds caps fds at 1024, below Rollup's default 1000 ops.
        maxParallelFileOps: 64,
      },
    },
  },
  integrations: [react(), mdx()],
  adapter: cloudflare(),
})
