# animanga.fizcode.dev

Static site for `https://animanga.fizcode.dev`, served by GitHub Pages.

Its main job is to host the Digital Asset Links file that ties the AniManga Android app (`dev.fizcode.animanga`) to this domain, which Google needs for credential sharing and app links on Google Play:

```
https://animanga.fizcode.dev/.well-known/assetlinks.json
```

## Files

| Path | Purpose |
| --- | --- |
| `.well-known/assetlinks.json` | Android Digital Asset Links statement (package name and signing certificate fingerprints) |
| `CNAME` | Custom domain for GitHub Pages |
| `.nojekyll` | Stops Jekyll from skipping the `.well-known` dot-folder |
| `index.html` | Minimal landing page linking to the [privacy policy](https://fizcode.dev/privacy/animanga) |

## Deploy

Pushing to `main` redeploys the site (Settings → Pages → Deploy from branch `main`, `/ (root)`).

DNS: a `CNAME` record named `animanga` pointing to `fizcode.github.io`.

## Updating the fingerprints

If the app signing key changes (for example Play App Signing or a new upload key), add the new SHA-256 fingerprint to `sha256_cert_fingerprints` in `.well-known/assetlinks.json` and push. Keep every fingerprint you still use.

## Verify

```sh
curl -i https://animanga.fizcode.dev/.well-known/assetlinks.json
```

It must return `200` with the JSON, with no redirect.
