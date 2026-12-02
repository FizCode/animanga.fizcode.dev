# animanga.fizcode.dev

The website of **AniManga Info**, the Android app (`dev.fizcode.animanga`). It is a landing page for the app, its [privacy policy](https://animanga.fizcode.dev/privacy/) (the URL listed on Google Play), and it hosts the Digital Asset Links file that ties the app to this domain (Google needs it for credential sharing and app links):

```
https://animanga.fizcode.dev/.well-known/assetlinks.json
```

Built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions. It shares its design language with [fizcode.dev](https://fizcode.dev): the same tokens, shapes, glass header, bottom dock and five color themes in light and dark, with the app's own indigo as the default.

## Project structure

The same layering as the fizcode.dev portfolio: content and facts in `data/`, pure helpers in `lib/`, presentation in `components/`, behaviour in `scripts/`.

```text
/
├── public/
│   ├── .well-known/assetlinks.json   # Android Digital Asset Links (package name + signing fingerprints)
│   ├── CNAME                         # Custom domain for GitHub Pages
│   ├── .nojekyll
│   ├── favicon.png                   # Tab icon, 96 px on a white tile
│   ├── apple-touch-icon.png          # iPhone home screen icon, 180 px
│   └── og-image.png                  # Link preview image, 1200 × 630
├── src/
│   ├── assets/                       # App icon and phone screenshots (optimized to WebP at build)
│   ├── components/
│   │   ├── ui/                       # Small reusable pieces (Button, Icon, PhoneFrame, TagList, …)
│   │   ├── layout/                   # Glass header, bottom dock, footer, ambient shapes, fonts
│   │   ├── home/                     # Sections of the landing page
│   │   └── privacy/                  # Parts of the privacy policy page
│   ├── data/                         # site.ts (app facts and links), landing.ts and privacy.ts (page copy), screens.ts, icons.ts
│   ├── layouts/Layout.astro
│   ├── lib/                          # Theme, shape and SEO helpers
│   ├── pages/                        # index, privacy, 404, robots.txt, sitemap.xml
│   ├── scripts/                      # Theme switching, header/dock on scroll, scroll spy, shape morph
│   └── styles/                       # tokens.css, base.css
├── astro.config.mjs
└── package.json
```

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the site to `./dist/`                 |
| `npm run preview` | Preview the build locally                   |

## Editing

- **Copy and links**: app facts, the Play Store link and the privacy policy link are in `src/data/site.ts`; the tour, features, privacy points and FAQ are in `src/data/landing.ts`.
- **Screenshots**: replace the files in `src/assets/screens/` (portrait, about 1080×2400) and update the alt text in `src/data/screens.ts`.
- **Colors and type**: `src/styles/tokens.css`.
- **Privacy policy**: the text is in `src/pages/privacy.astro`; the summary cards, data table and services are in `src/data/privacy.ts`. It must match what the app really does (check the app's dependencies and manifest) and the Data safety form on Google Play. Change `lastUpdated` whenever the practices change, before that app version ships.

## Shared links

The app shares titles as links like `https://animanga.fizcode.dev/details/tv/5114`. With the app installed, Android opens them in the app (verified by `assetlinks.json`). Without it they reach this site, which has no such page, so GitHub Pages serves `404.html`. For addresses that match `sharedLinkPath` in `src/data/site.ts`, that page shows a "get the app" version instead of "Page not found", and on Android it opens Google Play after a second. Every other missing address still shows the normal 404.

## Deploy

Pushing to `main` builds and deploys the site with `.github/workflows/deploy.yml`. In the repository, **Settings → Pages → Source** must be **GitHub Actions**.

DNS: a `CNAME` record named `animanga` pointing to `fizcode.github.io`.

## Updating the fingerprints

If the app signing key changes (for example Play App Signing or a new upload key), add the new SHA-256 fingerprint to `sha256_cert_fingerprints` in `public/.well-known/assetlinks.json` and push. Keep every fingerprint you still use.

## Verify

```sh
curl -i https://animanga.fizcode.dev/.well-known/assetlinks.json
```

It must return `200` with the JSON, with no redirect.
