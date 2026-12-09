// @ts-check
import { defineConfig } from 'astro/config';

// Served from GitHub Pages at the custom domain set in Settings → Pages.
// `site` must match that domain. The site is served from the domain's root, so there is no `base`.
export default defineConfig({
  site: 'https://davidnguyen.work',
});
