# alphaplate.kautiontape.com

Static landing + privacy policy for **Alphaplate**, a cooperative license-plate
spotting game for Android (package `com.kautiontape.alphaplate`). The app itself lives
in a separate repo; this is just the public web presence.

- `index.html` — product landing page
- `privacy/index.html` — privacy policy (the URL given to the Google Play listing)
- `style.css` — both pages. The look follows `docs/ui.md` in the app repo; amber is only for the Spotted button
- `plate.js` — the working plate at the top, and the example widget. Words and timings are copied from the app's `Celebration.kt` and `PlateParts.kt`
- `img/` — the app icon and the link preview picture. The page itself has no pictures: the four app screens are HTML,
  with made-up players, so redraw them by hand when the app changes
- `fonts/` — Barlow, the app's fonts, with their license

Cloudflare and browsers keep `style.css` and `plate.js` for 4 hours. When either one changes, raise the `?v=` number
on its links in both HTML pages, or visitors get the new page with the old styles.

"Get the app" sends people to the `alphaplate-testers` Google Group, then to the closed test's opt-in page. The closed test in
Play Console has to be set to that group, or step 2 turns them away. Once the app is public, replace both with the Play link.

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
