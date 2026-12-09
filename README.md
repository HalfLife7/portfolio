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

Then open http://localhost:4321/.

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

Set `featured: true` to show it in "Current work" instead, with optional `role`, `built`, `hardest` and `next` lines. A featured project needs a screenshot, or a code `snippet` to show until it has one (see `openvisit.md`); the build fails without either. A screenshot is set like this:

```yaml
screenshot: ../../assets/screenshots/vgm-list.png
screenshotAlt: VGM List search results for "boss theme"
```

Put screenshots in `src/assets/screenshots/`. Astro resizes them and serves modern formats at build time.

## Deploying

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to https://davidnguyen.work.

### One-time setup

Do these **before** the Astro rebuild first lands on `master`. Until then, Pages builds straight from the branch, and it would publish the repo's raw files.

1. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
2. On the same page, set **Custom domain** to `davidnguyen.work` (this replaces `www.davenguyen.ca`). Tick **Enforce HTTPS** once GitHub has issued the certificate.
3. At the DNS provider for `davidnguyen.work`, add `A` records for the apex pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a `CNAME` record for `www` pointing to `halflife7.github.io`.

The custom domain lives in Settings, not in a `CNAME` file, because Pages ignores that file when it deploys from Actions. If the domain changes, update it there and in `site` in `astro.config.mjs`.

## Still to fill in

- Re-export `public/resume.pdf` from the "Resume (Portfolio)" Google Doc whenever the résumé changes
- A screenshot for openvisit once the app has styling (it shows a code snippet until then)
