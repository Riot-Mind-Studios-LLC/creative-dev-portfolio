// @ts-check
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

import react from "@astrojs/react";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // GitHub Pages address: site = the domain, base = the repo folder every URL starts with
  site: "https://riot-mind-studios-llc.github.io",
  base: "/creative-dev-portfolio",

  integrations: [sitemap(), react()],

  vite: {
    plugins: [tailwindcss()]
  }
});