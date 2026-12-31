# First Law of Robotics — static landing page

Editorial Signal identity; one productised legal/compliance workflow service. The contract review note is explicitly fictional. No platform, client, performance or autonomous-advice claims. No prices published.

## Source

- `index.html`, `styles.css`: semantic, responsive marketing page; no runtime JavaScript or dependencies.
- `404.html`: branded error document, `noindex`; absolute asset URLs work on nested missing paths.
- `assets/`: supplied identity references and display font; generated SVG/PNG favicon, Apple touch icon and 1200×630 Open Graph image. The HTML/CSS wordmark reproduces the supplied mark without SVG font-substitution problems.
- `robots.txt`, `sitemap.xml`: production indexing files.
- `tests/`: local-only validation and asset-generation scripts.
- `brief/`, `reference/`: internal source material preserved locally and explicitly excluded by the root `.gitignore`. **Never commit or deploy these directories.** Do not publish either README or tests; use only the production allowlist below.

The original Hugo site is unchanged. This directory is an independent static site, not a Hugo theme or generated `public/` output.

## Preview and verify

From the repository root:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory landing
# Open http://127.0.0.1:4173/ (in another terminal):
python3 landing/tests/check-source.py
npm install --prefix /tmp/firstlaw-validation playwright @axe-core/playwright html-validate --no-audit --no-fund
NODE_PATH=/tmp/firstlaw-validation/node_modules node landing/tests/validate.cjs
```

Browser tests use installed Google Chrome (`channel: chrome`). Set `BASE_URL` to the temporary server URL if using a port other than 4173. Screenshots go to `/tmp/firstlaw-screenshots/` by default; override `SCREENSHOT_DIR` if needed. Tools are development-only and never required by visitors. Python’s preview server does not automatically use the custom 404; inspect `/404.html` directly.

Tests cover HTML validation, local source/asset references, unique IDs, anchors, mailto targets, SEO metadata, loaded font, no horizontal overflow at 360/768/1440px, axe WCAG 2.1 AA, console/network errors, skip link, keyboard focus, reduced motion, mobile 404, no-JS navigation, and font fallback. Automated accessibility checks are not a full accessibility certification. Desktop/mobile full-page and hero screenshots were also visually reviewed.

To regenerate the raster assets with the preview server running:

```sh
NODE_PATH=/tmp/firstlaw-validation/node_modules node landing/tests/generate-assets.cjs
```

## Package — no deployment performed

Make a clean, explicit allowlist package **outside this repository**:

```sh
OUT="$(mktemp -d /tmp/firstlaw-release.XXXXXX)"
mkdir "$OUT/assets"
cp landing/index.html landing/404.html landing/styles.css landing/robots.txt landing/sitemap.xml "$OUT/"
for f in lmsansdemicond10-regular.otf favicon.svg favicon-32.png apple-touch-icon.png og-image.png; do
  cp "landing/assets/$f" "$OUT/assets/"
done
printf 'Release directory: %s\n' "$OUT"
```

Serve this output at the domain root `https://firstlaw.io/`; metadata and the 404 assume root hosting. Do not copy the entire `landing/` tree. No bundler or build step is needed.

### Later deployment checklist (requires separate approval)

1. Review and commit the verified source. Record the commit SHA and clean package contents.
2. Inspect the existing web-server configuration. Back up `/opt/firstlaw-landing` **and its serving configuration** to a dated sibling directory before any changes.
3. Upload to a separate release directory; verify contents, permissions and local serving before switching. Keep the prior release intact. Prefer an atomic directory/symlink switch where the existing configuration supports it.
4. Configure a real error response, not an SPA fallback. For Nginx, adapt to the existing server block:

   ```nginx
   index index.html;
   location / { try_files $uri $uri/ =404; }
   error_page 404 /404.html;
   location = /404.html { internal; }
   ```

   Preserve existing TLS/domain configuration; validate server configuration before reload. Explicit `/404.html` returns the error document only as an internal error redirect in this example.
5. Serve `.otf` as `font/otf`, SVG as `image/svg+xml`, PNG as `image/png`. Use short/revalidation caching for HTML and non-fingerprinted assets; avoid immutable caching. No analytics, cookies, remote fonts or third-party scripts are used. If adding CSP, this site fits `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'none'`.
6. Externally verify HTTPS, homepage/assets, OG image, email links, mobile layout, and a nested nonexistent URL returning **HTTP 404** with the branded document. Check that `/brief/`, `/reference/` and `/tests/` are absent.
7. Roll back by restoring the previous directory/symlink and serving configuration, validate and reload, then recheck externally. Do not remove the backup until accepted.

## Anti-slop audit — self-assessment

**0/10 triggered tells (lower is better); 0 compositional tells.** This diagnostic counts triggered tells, not design quality points.

- Correct surface: decide/learn service page, not a dashboard or platform launch.
- No default feature-tile grid: workflow sequence, commercial rows, control ledger and qualification lists.
- No center-stack dependence: asymmetric typography, marginal scope note and varied editorial sections.
- No decorative stock imagery, gradients, glass, fake metrics, logos, testimonials or invented case studies.
- Concrete deliverables and human-review boundaries; fictional clause clearly labelled.
- Supplied palette and condensed font; rust reserved for signals, with darker rust text for AA contrast.
- Remaining trade-off: this is an explanation-led page with substantial mobile scroll; real, measured pilot evidence should replace or supplement the fictional note only when available.
