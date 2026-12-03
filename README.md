# portfolio

My portfolio site, built with [Astro](https://astro.build). It builds to plain HTML and CSS with no JavaScript in the browser, and deploys to GitHub Pages.

The 2020 version (Vue.js + Vuetify) is in the git history before the Astro rebuild.

## Run it locally

Node is managed with [mise](https://mise.jdx.dev) (`mise.toml` pins Node 24).

```bash
mise install
npm install
npm run dev
```

Then open http://localhost:4321/portfolio/.

`npm run build` type-checks and builds to `dist/`; `npm run preview` serves that build.

## Where things live

| What | Where |
| --- | --- |
| Name, contact links, skills, experience | `src/data/site.ts` |
| Projects (one Markdown file each) | `src/content/projects/` |
| Project fields and their rules | `src/content.config.ts` |
| Page sections | `src/components/` |
| Colours, fonts, shared styles | `src/styles/global.css` |
| Favicons, résumé PDF | `public/` |

### Adding a project

Add a Markdown file to `src/content/projects/`. Frontmatter holds the card fields (`name`, `pitch`, `year`, `stack`, `links`, `order`); the body is the longer description shown when a "More projects" card is opened.

Set `featured: true` to show it in "Current work" instead, with `role`, `hardest` and a screenshot:

```yaml
screenshot: ../../assets/screenshots/vgm-list.png
screenshotAlt: VGM List search results for "boss theme"
```

Put screenshots in `src/assets/screenshots/`. Astro resizes them and serves modern formats at build time.

## Deploying

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to https://halflife7.github.io/portfolio/.

One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

To use a custom domain instead, set `site` in `astro.config.mjs` to it, remove `base`, add the domain to `public/CNAME`, and set it in **Settings → Pages**.

## Still to fill in

- `src/data/site.ts`: city, email, résumé link, experience, school
- `src/components/About.astro`: the About paragraph
- `src/content/projects/openvisit.md`: the `hardest` line, pitch, year, stack and links
- A screenshot (or two) for openvisit, the featured project
