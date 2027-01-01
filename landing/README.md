# First Law of Robotics — static landing page

Editorial Signal identity; custom automation around each client’s existing legal/compliance process. Compact homepage: quiet header → hero → custom contract-review offer → Show / Build / Approve → accountability → final email CTA. No platform, client, performance or autonomous-advice claims. No prices published.

The header invites visitors to **tell us about a workflow**; the hero, post-sequence midpoint and final section invite them to **request a 20-minute workflow call**. All use `mailto:robotics@firstlaw.io`, with an encoded subject. These are email requests, not a booking system. The hero and final section explain that email arranges the conversation; the final section asks visitors not to send sensitive material.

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

Browser tests use installed Google Chrome (`channel: chrome`). Set `BASE_URL` to the temporary server URL if using a port other than 4173. Screenshots and `metrics.json` go to `/tmp/firstlaw-validation/after/` by default; override `SCREENSHOT_DIR` if needed. Tools are development-only and never required by visitors. Python’s preview server does not automatically use the custom 404; inspect `/404.html` directly.

Tests cover HTML validation, local source/asset references, unique IDs, anchors, mailto targets and CTA labels, SEO metadata, loaded font, no horizontal overflow at 360/768/1440px, axe WCAG 2.1 AA, console/network errors, skip link, keyboard focus, reduced motion, mobile 404, no-JS navigation, and font fallback. They also assert the compact five-section main, a 35–45% height reduction from the measured baseline, hero CTA visibility within a 640px fold and a repeated CTA at a logical midpoint. Automated accessibility checks are not a full accessibility certification. Full-page and hero screenshots at all three widths were visually reviewed.

### Owner-feedback revision measurements

Measured locally in installed Google Chrome via Playwright, CSS pixels, device scale 1, 800px viewport height, font loaded; `document.documentElement.scrollHeight`. The unchanged baseline was validated and captured before editing. No remote deployment was involved.

| Viewport width | Before | After | Reduction | Hero CTA top–bottom | Midpoint CTA top | Final CTA top |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 360px | 7,278px | 4,524px | 37.84% | 446.92–503.52px | 2,898.97px | 4,166.63px |
| 768px | 5,237px | 3,150px | 39.85% | 480.53–541.13px | 2,105.47px | 2,799.72px |
| 1440px | 5,074px | 3,209px | 36.76% | 552.80–613.39px | 2,151.61px | 2,852.48px |

Header email CTA tops: 18px / 26.28px / 26.28px respectively. Midpoint means after the commercial sequence, about 64–67% through the page, before accountability. Removed the fictional contract example, fit/not-fit section, secondary workflow catalogue and Asimov origin section; retained only the one-line brand idea and compact service exclusions. Spacing and typography remain deliberately editorial, not miniaturised to force a shorter page.

To regenerate the raster assets with the preview server running:

```sh
NODE_PATH=/tmp/firstlaw-validation/node_modules node landing/tests/generate-assets.cjs
```

### Custom-implementation revision

The five-section structure is unchanged. Hero and SEO now say custom automation; the flagship distinguishes a custom build from a platform or advice-only engagement. The sequence covers showing the recurring process, designing/building/connecting it, and team testing/approval. Optional support remains a short, separately scoped line. No client metrics or autonomous legal decisions are claimed.

Measured against the compact source before editing, in Chrome at 800px viewport height:

| Width | Compact before | Revised height | Change | Hero CTA top–bottom |
| --- | ---: | ---: | ---: | ---: |
| 360px | 4,524px | 4,715px | +4.22% | 582.72–639.31px |
| 768px | 3,150px | 3,264px | +3.62% | 509.75–570.34px |
| 1440px | 3,209px | 3,133px | −2.37% | 476.92–537.52px |

Existing source and browser validation passed, with added custom-copy/SEO checks and a maximum 5% growth assertion against the compact baseline. Hero CTAs remain entirely above a 640px fold. Full-page and hero screenshots at all three widths were visually inspected; no clipping, overlap or new compositional tells. Artifacts: `/tmp/firstlaw-validation/custom-before/` and `/tmp/firstlaw-validation/custom-after/` (local only). Anti-slop self-assessment remains **0/10 triggered tells; 0 compositional tells**.

### AI and deployment-choice revision

Hero: **“Custom AI automation for the legal work your team repeats.”** Supporting copy remains: “We design and build a secure workflow around your documents, playbook, reviewers and existing tools. Start with one process and receive a working, human-reviewed pilot within 21 days of agreeing scope.”

Added one accountability ledger entry, **Model & deployment choice**: “Depending on workflow and data requirements, we can use approved hosted model APIs, private-cloud endpoints, or local/self-hosted models. We select the model and deployment with you based on confidentiality, capability, latency, cost and infrastructure constraints.” This is a conditional choice, not a promise of fully local/offline operation. Source-linked outputs and named human approval remain unchanged.

SEO title: “Custom AI automation: hosted & local/self-hosted | First Law”. Description (also OG/Twitter): “Custom AI automation around your documents, playbook, reviewers and tools. Hosted APIs, private-cloud or local/self-hosted models selected with you; human approval.” OG/Twitter titles match the hero.

Measured immediately before and after this revision in Chrome, at 800px viewport height:

| Width | Before | After | Growth | Hero CTA bottom |
| --- | ---: | ---: | ---: | ---: |
| 360px | 4,715px | 4,929px | 4.54% | 639.31px |
| 768px | 3,264px | 3,417px | 4.69% | 570.34px |
| 1440px | 3,133px | 3,240px | 3.42% | 537.52px |

Five sections retained. Desktop/tablet control-ledger row padding reduced from 20px to 12px; mobile typography and spacing unchanged. Source and browser tests require explicit custom AI, hosted and local/self-hosted messaging, conditional deployment selection and approval/source boundaries. Growth tests now compare against the immediately preceding source, strictly under 5%. All source, HTML, browser and axe checks pass. Full-page and hero screenshots at all three widths plus the mobile 404 visually inspected: no overlap, clipping, overflow or new decorative filler. Anti-slop self-assessment: **0/10 triggered tells; 0 compositional tells** (not an independent certification). Local artifacts: `/tmp/firstlaw-validation/ai-before/` and `/tmp/firstlaw-validation/ai-after/`. No push or deployment performed.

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

**0/10 triggered tells (lower is better); 0 compositional tells.** Self-assessment after screenshot review; this counts triggered tells, not design quality points or an independent certification.

| Trigger | Present? |
| --- | --- |
| Wrong surface (dashboard/platform launch instead of a service offer) | No |
| Default floating feature-card grid | No |
| Repeated centre-stack composition | No |
| Stock imagery or literal robot/circuit decoration | No |
| Generic AI gradients or glassmorphism | No |
| Invented metrics, logos, testimonials or case studies | No |
| Vague hype instead of concrete deliverables | No |
| Fake booking, demo UI or unavailable infrastructure | No |
| Generic identity replacing supplied typography/palette | No |
| Decorative/repetitive filler obscuring the offer or CTA | No |

Workflow rows, commercial sequence and control ledger preserve the editorial layout. Rust is reserved for signals, with darker rust text for AA contrast. Remaining trade-off: 4,929px on mobile is still an explanation-led service page; genuine pilot evidence can be added only when available, ideally replacing copy rather than extending it.
