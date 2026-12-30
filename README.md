# Wodiom

The website for Wodiom, a studio building native Mac apps. It's live at [wodiom.com](https://wodiom.com).

The site is static: hand-written HTML, no framework and no bundler. GitHub Pages serves it straight from `main`. The Spyglass, Viaduct, Lector and Lampblack pages use plain CSS on the scroll-craft engine (see DESIGN.md, Motion).

## The apps

- **Viaduct** converts Chrome extensions into native Safari ones.
- **Spyglass** gives Quick Look proper previews for Markdown, code, notebooks, archives, apps, Google Drive files and more.
- **Lector** copies or translates the text in any part of the Mac's screen.
- **Lampblack** gives a dark icon to the apps macOS leaves bright in the Dark icon style.

## Structure

- `index.html` is the studio landing page.
- `spyglass/` holds the Spyglass product page and its legal pages (privacy, terms, license, security).
- `viaduct/` holds the Viaduct product page, its legal pages, `viaduct/extensions/`, a set of SEO guide pages with a hub index (one page per popular Chrome extension), and `viaduct/guides/`, the topic guides (the 7-day limit, .crx files, moving from Chrome or Arc and so on).
- `lector/` holds the Lector product page and its legal pages.
- `lampblack/` holds the Lampblack product page and its legal pages.
- `assets/` holds the shared scripts (`footer.js`, `attribution.js`, which tags buy links with where the visitor came from, `analytics.js`, which loads Umami and counts Buy and Download clicks, and `handoff.js`, which turns Download into Send to Mac on phones), `studio.css` for the studio pages (`/`, `/about/` and 404), the self-hosted webfonts (`fonts.css` and `fonts/`: Inter, JetBrains Mono, Cabinet Grotesk, and Switzer for the studio pages), the favicons, the web manifest, and `guides/`, the generator for the other products' guides.
- Lector, Spyglass, Lampblack, Lavaduct, Viaduct CLI and Lavaduct CLI each have guides at `/<app>/guides/<slug>/`, comparisons at `/<app>/vs/<competitor>/`, and a hub listing both at `/<app>/guides/`.
- Viaduct, Lector and Lavaduct have video pages at `/<app>/videos/<slug>/`, one video each, so Google can index the video. They come from the `videos` list in `assets/guides/data/<app>.mjs`.
- `DESIGN.md` covers the brand and visual rules. Read it before editing any page.
- `PRODUCT.md` explains what the site is for and how it converts.

## Local preview

Editing a page needs no build step. Serve the folder with any static server:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Generated files

Four things in the repo are generated, and each gets committed alongside the change that caused it.

### Extension guides, topic guides and the sitemap

The guides under `viaduct/extensions/` and `viaduct/guides/` come from templates. To change them, edit the `EXTENSIONS` or `GUIDES` list or the templates in `viaduct/extensions/build.js`, then regenerate:

```
cd viaduct/extensions
node build.js
```

That writes a `<slug>/index.html` for each extension, the general guide, the hub `index.html`, `viaduct/guides/<slug>/index.html` for each topic guide, and `sitemap.xml`, `llms.txt` and `apps.json` for the whole site. `apps.json` is the list the Mac apps load for More from Wodiom in their settings. It comes from `APPS` and `PRODUCTS` in `assets/footer.js`, so adding an app there and running the build puts it in every app. `llms.txt` is the index for AI agents: each app's line is its product page's meta description, so a new app also needs its folder in `APPS` there. The sitemap is generated, so don't edit it by hand: each `lastmod` comes from the last commit that touched the page, which means regenerating the files doesn't tell crawlers the content changed.

### Product guides and comparisons

Every `guides/` and `vs/` page outside `viaduct/` comes from one data file per product, `assets/guides/data/<app>.mjs`, rendered in a shared template (`assets/guides/build.mjs`, styled by `assets/guides/guides.css`). Edit the data file, then rebuild the pages and the sitemap:

```
node assets/guides/build.mjs
node viaduct/extensions/build.js
```

The first writes the pages, a hub per product and `assets/guides/urls.json`; the second adds those URLs to `sitemap.xml`. A page's "Updated" date is the `updated` field in its data entry, so change it when the facts change. A comparison names the date its competitor's facts were checked.

### Viaduct CLI and Lavaduct CLI docs

`viaduct-cli/docs/` and `lavaduct-cli/docs/` are rendered from the Viaduct-CLI and Lavaduct GitHub wikis. Edit the wiki, then rebuild the docs and the sitemap:

```
node assets/cli/build.mjs
node viaduct/extensions/build.js
```

The script clones both wikis into the system temp folder (or reads local checkouts named by `WIKI_VIADUCT_CLI` and `WIKI_LAVADUCT`). A new or changed Mermaid diagram needs `mermaid-isomorphic` with Playwright's Chromium (`npm i -g mermaid-isomorphic playwright && npx playwright install chromium`); unchanged ones are reused from each tool's `docs/_diagrams/`.

Each docs page is also written as Markdown (`docs/index.md`, `docs/cli-reference.md`, ...) with its wiki links made absolute, and the HTML page points to it with `<link rel="alternate" type="text/markdown">`. `llms.txt` lists these copies.

`robots.txt` is written by hand. It names the AI search crawlers, the agents that fetch pages for a person and the training crawlers in their own groups, and every group carries a `Content-Signal` line. All of them are allowed, training included.

## Analytics

Visits are counted with [Umami Cloud](https://cloud.umami.is), which uses no cookies, so the site has no consent banner. Every page loads `/assets/analytics.js` in its `<head>`. That file holds the website ID, loads Umami's tracker, and sends a `Buy` event for clicks on `gumroad.com/l/…` and `buy.polar.sh/…` links and a `Download` event for clicks on GitHub release links, each tagged with the product. A new Polar checkout link needs its product name in the file's `POLAR_CHECKOUTS` table. A new page needs the same `<script defer src="/assets/analytics.js"></script>` tag, and if it has a Content-Security-Policy, `https://cloud.umami.is` in `script-src` and `https://gateway.umami.is` in `connect-src`. The extension guides get both from `viaduct/extensions/build.js`.

Only `wodiom.com` is counted, so local previews send nothing. To stop counting your own visits on the live site, run `localStorage.setItem("umami.disabled", 1)` in that browser's console.

On phones and tablets `/assets/handoff.js` replaces Download with Send to Mac, which shares the product page's address with the visit's own `utm_*` tags on it, and sends a `Send to Mac` event with the product. A page with a Download button loads it after `attribution.js`.

`analytics.js` also loads the Google tag (container `GTM-PKW9ZDW9`) once the page has loaded and gone idle, and reports each Buy click to Google Ads as a conversion. Google sets cookies for this, and the site shows no consent banner. Like Umami it runs on `wodiom.com` only. Every page's CSP lists the Google hosts it needs: `www.googletagmanager.com`, `www.googleadservices.com`, `www.google.com` and `googleads.g.doubleclick.net` in `script-src`; those plus `ad.doubleclick.net` and `pagead2.googlesyndication.com` in `img-src` and `connect-src`; `www.googletagmanager.com` and `td.doubleclick.net` in `frame-src`. The guides take theirs from the `CSP` constant in `build.js`.

## Deployment

Pushing to `main` publishes automatically through GitHub Pages. The custom domain comes from the `CNAME` file (`wodiom.com`), and `.nojekyll` tells Pages to serve the files as-is instead of running them through Jekyll.
