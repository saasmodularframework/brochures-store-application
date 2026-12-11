# brochures-store-application

A static retro-styled storefront of **50 brochure cards**, shown 10 per page in two
auto-scrolling rows. Each card is a mini "window" that links out to its own URL.
No framework and no runtime dependencies except three.js (loaded from a CDN) for the
hover spotlight effect.

## Features

- 50 brochure cards, 5 pages × 2 rows × 5 cards, with infinite marquee scrolling
  (top row left→right, bottom row right→left; pauses on hover).
- Window controls on every card: close, minimize / restore, full screen.
  A "Reopen closed (n)" button restores closed cards.
- Dark / light theme toggle (remembered in `localStorage`; follows the OS by default).
- Header ticker with a bookmark link to every brochure.
- Sitemap page (`sitemap.html`) listing all 50 brochures and the page/row each lives on.
- Deep links to a page: `index.html?page=3`.
- Responsive column count (5 / 3 / 2) and `prefers-reduced-motion` support.
- three.js spotlight on the icon of the hovered card.
- **Enlarged card video:** in full screen the card's gif is replaced by `light.mp4` or `dark.mp4`
  (matching the current theme, and switching live if the theme is toggled). If the file is
  missing the gif stays.
- **Intro page** (`intro.html`): `dark.mp4` background, animated, scroll-snapped titles.
- **404 page** (`404.html`): same striped background and working header (theme, links, ticker).
  Uses absolute asset paths so it works at any URL depth; Render serves it automatically.
- **Page-load spinner** with the brochure icon on every page.

## Project structure

```
.
├── build.js          # copies src/ → build/, generates sitemap.xml and robots.txt
├── package.json      # "npm run build"
├── render.yaml       # Render static-site config
└── src/
    ├── index.html    # main page
    ├── intro.html    # intro page
    ├── intro.js
    ├── 404.html      # not-found page
    ├── sitemap.html  # sitemap page
    ├── common.js     # data (URLs, colours), theme toggle, header ticker
    ├── app.js        # pages, rows, card windows, three.js effect
    ├── sitemap.js    # builds the sitemap list
    ├── style.css     # all styles and themes
    ├── example.gif   # placeholder image shown in each card
    └── favicon.svg
```

## Configuration (all in `src/common.js`)

### Brochure URLs

Each brochure has its own URL in the `URLS` array.

## Build and run

Requires Node.js (no `npm install` needed; there are no dependencies).

```bash
npm run build         
npx serve build       
```

`build.js` uses the site's public address for `sitemap.xml` and `robots.txt`, taken from
the `SITE_URL` environment variable, then `RENDER_EXTERNAL_URL`, then the default
`https://brochures-store.onrender.com`.

## Deploy (Render)

`render.yaml` defines a static site:

- Build command: `npm run build`
- Publish directory: `build`
