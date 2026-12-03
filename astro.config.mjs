// @ts-check
import { defineConfig } from 'astro/config';

// Served from GitHub Pages at https://halflife7.github.io/portfolio/.
// With a custom domain: set `site` to it, remove `base`, and add public/CNAME.
export default defineConfig({
  site: 'https://halflife7.github.io',
  base: '/portfolio',
});
