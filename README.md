# aurorapolaris.cc

The website of [Aurora Polaris](https://github.com/petkofff/aurora-polaris): one static page,
no build step, no third-party requests.

## Preview

```sh
python3 -m http.server -d . 8000
```

Then open <http://127.0.0.1:8000/>.

## Files

| File | What it is |
|---|---|
| `index.html` | The page. The logo lockup is inlined from `assets/logo/horizontal-light.svg` of the main repo, with its colours set in CSS |
| `style.css` | All styles. Dark only. The colours (the notebook's dark palette) and the exercise-book layout follow the tutors' notebook page (`shared/aurora/page/page.css`) |
| `site.js` | Copy buttons and the hero's animation. The page works without it |
| `fonts/` | Quicksand (headings) and Inter (text): self-hosted woff2 subsets from Google Fonts, under the SIL Open Font License (`OFL-*.txt`) |
| `favicon.*`, `*-icon*.png`, `icon-*.png`, `site.webmanifest` | Copied unchanged from `assets/logo/web/` of the main repo |
| `og.png` | The social card (1200×630), rendered from `og/card.html` by `og/render.sh` |
| `og/` | The card's source and the dark logo lockup it uses. Not linked from the site |
| `LICENSE` | All rights reserved, apart from the fonts and the logo |
| `CNAME` | The custom domain, for GitHub Pages |
| `.nojekyll` | Serve the files as they are |

The Content-Security-Policy in `index.html` allows only the site's own files: no inline styles or
scripts, so keep every style in `style.css` and every script in `site.js`.

When the logo changes in the main repo, copy the favicon files again and replace the lockup's
paths in `index.html`.

## Deploy (GitHub Pages)

1. Push this folder to its own **public** GitHub repository (Pages from a private repository
   needs a paid GitHub plan).
2. In the repository's **Settings → Pages**: source **Deploy from a branch**, `main`, `/ (root)`.
   Custom domain: `aurorapolaris.cc` (the `CNAME` file sets it too).
3. At the domain's DNS provider:
   - `A` records for `aurorapolaris.cc`: `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
   - `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`,
     `2606:50c0:8003::153`
   - `CNAME` for `www`: `petkofff.github.io`
4. Verify the domain under your GitHub account's **Settings → Pages** (a `TXT` record), so no
   other repository can claim it.
5. Once the certificate is issued, tick **Enforce HTTPS**.

Check GitHub's documentation on custom domains for current values before changing DNS.

## Social card

After changing the headline, the colours or the fonts, update `og/card.html` to match and render it
again, with the preview server running:

```sh
og/render.sh http://127.0.0.1:8000
```

Social sites cache the image; to refresh a shared link, re-scrape it in their debuggers or add a
query to the `og:image` URL (`og.png?v=2`).
