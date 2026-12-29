# alphaplate.kautiontape.com

Static landing + privacy policy for **Alphaplate**, a cooperative license-plate
spotting game for Android (package `com.kautiontape.alphaplate`). The app itself lives
in a separate repo; this is just the public web presence.

- `index.html` — product landing page
- `privacy/index.html` — privacy policy (the URL given to the Google Play listing)
- `style.css` — both pages. The look follows `docs/ui.md` in the app repo; amber is only for the Spotted button
- `plate.js` — the working plate at the top. Words and timings are copied from the app's `Celebration.kt` and `PlateParts.kt`
- `img/` — cropped from real app screens with made-up players, plus the app icon and the link preview picture
- `fonts/` — Barlow, the app's fonts, with their license

No build step. The host nginx serves this directory directly and terminates TLS, same
as the other static subdomains (e.g. glitterdelve). Pushing to `main` triggers
`.github/workflows/deploy.yml`, which `git pull`s into `/opt/services/alphaplate` on the
ktn runner.

## One-time wiring (on the ktn host, outside this repo)

1. `git clone` this repo to `/opt/services/alphaplate`.
2. Add an nginx server block for `alphaplate.kautiontape.com` whose root is
   `/opt/services/alphaplate`, with TLS (same pattern as glitterdelve.kautiontape.com).
3. Point the `alphaplate` DNS record at the host.

## Keeping the privacy policy in sync

The privacy policy is authored as Markdown in the app repo
(`docs/privacy-policy.md`). When it changes, update `privacy/index.html` here to match.
