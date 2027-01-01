# First Law of Robotics — static landing page

Editorial Signal identity; custom automation around each client’s existing legal/compliance process. Compact homepage: quiet header → client-outcome hero → custom contract-review deliverables → Scope / Pilot / Approve → one-off chat / custom workflow comparison → final email CTA. No platform, client, performance or autonomous-advice claims. No prices published.

The header invites visitors to **discuss your workflow**; the hero, post-sequence midpoint and final section invite them to **request a 20-minute workflow call**. All use `mailto:robotics@firstlaw.io`, with an encoded subject. The comparison adds a nearby text CTA, **discuss whether a custom workflow fits**, using the same email address and the “Discuss your workflow” subject. These are email requests, not a booking system. The hero and final section explain that email arranges the conversation; the final section asks visitors not to send sensitive material.

## Owner naming correction

The homepage title suffix is **First Law of Robotics**. Model honesty uses accountable company voice: “We are not claiming to own a better model.” Full-name brand, accessible labels, site metadata and footer are preserved. Source checks reject standalone `First Law` unless immediately followed by `of Robotics` across decoded public copy, titles, metadata, accessible labels and links. Mutation checks confirmed shorthand rejection and full-name acceptance. The explicit end-of-pilot result, no-em-dash and no-sell-terms guards remain unchanged.

Validation: source checks and full Chrome suite passed at 360/768/1440px, including HTML, assets/fonts, anchors/mailto, overflow, axe AA, keyboard focus, reduced motion, console/network, mobile 404, no-JS and blocked-font fallback. Heights: 5,837 / 3,912 / 3,586px. Local artifacts: `/tmp/firstlaw-validation/after/`. No deployment.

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

Tests cover HTML validation, local source/asset references, unique IDs, anchors, mailto targets and CTA labels, SEO metadata, loaded font, no horizontal overflow at 360/768/1440px, axe WCAG 2.1 AA, console/network errors, skip link, keyboard focus, reduced motion, mobile 404, no-JS navigation, and font fallback. They also assert the compact five-section main, strictly under 12% page-height growth from the immediately preceding revision, exact outcome-led hero and comparison copy, the honest occasional-review qualification, concrete deliverables and client journey, conditional deployment choice, a maximum of three first-person tokens in source-body/rendered copy, hero/header CTA visibility within a 640px fold and a repeated CTA at a logical midpoint. No-JS and blocked-font fallback tests run at all three widths; fallback also receives an axe AA audit. Automated accessibility checks are not a full accessibility certification. Full-page and hero screenshots at all three widths were visually reviewed.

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

### Client-outcome revision (historical)

The earlier measurement tables above are historical. This revision leaves `styles.css` and the five-section architecture unchanged. SEO/OG/Twitter now lead with review-ready work and client control; the 404 header uses the same problem-led email CTA.

Exact hero copy:
- Descriptor: “Custom AI automation for legal and compliance teams.”
- Headline: “Get repetitive legal work review-ready—without giving up control.”
- Support: “In 21 days of agreed scope, your team gets a custom AI workflow that works with your documents, playbook, reviewers and existing tools.”
- Outcomes: “Structured intake · Consistent playbook checks · Source-linked findings · Human approval.”

Exact flagship deliverables:
- **Custom workflow & integrations** — “Structured intake and playbook checks for your documents, with one or two agreed integrations into your existing tools.”
- **Review summary & exception routing** — “A source-linked review summary to check each finding, with uncertainty and material exceptions routed to a named reviewer.”
- **Acceptance tests & staff handover** — “Agreed acceptance tests to assess the workflow before use, plus a staff handover for operating it and reviewing outputs.”

Client journey: **Get a scoped plan → Try your custom workflow → Approve & take ownership**. Removed the five-working-day scoping label to avoid a speed claim outside the scoped 21-day pilot. Controls: **Check every finding / Keep reviewers in charge / Choose your model & deployment / Set your data boundaries**.

Exact model-choice copy: “Use approved hosted model APIs, private-cloud endpoints, or local/self-hosted models, selected with your team based on confidentiality, capability, latency, cost and infrastructure constraints.” This is requirement-based selection, not a universal local/offline promise. Human review and the no-autonomous-legal-decision boundary remain explicit.

| Width | Before height | After height | Change | First-person before → after | Hero CTA bottom |
| --- | ---: | ---: | ---: | ---: | ---: |
| 360px | 4,929px | 5,049px | +2.43% | 14 → 1 | 603.03px |
| 768px | 3,417px | 3,363px | −1.58% | 14 → 1 | 543.95px |
| 1440px | 3,240px | 3,212px | −0.86% | 15 → 1 | 507.83px |

Chrome, device scale 1, 800px height, font ready; CTAs additionally checked at a real 640px viewport height. First-person count uses rendered `body.innerText` and whole-word we/us/our/ours/ourselves/I/me/my/mine/myself (including contractions); hidden mobile navigation is excluded. The source-body count, including desktop navigation, is 15 → 1. The sole remaining instance is accountable: “We build and test against your agreed controls.” The threshold is three, not zero.

Validation passed: dependency-free source checks; HTML validation for home/404; Chrome at 360/768/1440; SEO/OG/Twitter, copy, deliverables, journey, five sections and height guard; assets/font, anchors/mailto, overflow, console/network; axe WCAG 2.1 AA, keyboard skip/focus and reduced motion; mobile 404; no-JS navigation/email/CTA and blocked-font overflow/CTA/axe at every width. Home/hero, no-JS, fallback and 404 screenshots visually inspected. Automated accessibility is not certification. Local artifacts: `/tmp/firstlaw-validation/outcome-before/` and `/tmp/firstlaw-validation/outcome-after/`.

Anti-slop self-assessment: **0/10 triggered tells (lower is better); 0 compositional tells** using the checklist below, not an independent score. No invented savings, accuracy, client results or unsupported speed claims. No push or deployment.

### Clear problem and benefit revision (historical)

The five-section architecture remains unchanged. All production page copy, accessible labels and metadata now have **0 U+2014 em dashes** (`index.html`, `404.html` and the favicon SVG title). Historical notes in this README are not deployed page copy. No font sizes were reduced. Workflow-row spacing is modestly tighter; the mobile hero action margin is 18px instead of 22px.

Exact hero:
- Descriptor: “Custom AI automation for legal and compliance teams.”
- Headline: “Spend less time on repetitive legal review.”
- Support: “Your team repeatedly extracts the same terms, checks the same clauses and routes the same exceptions. Get a custom AI workflow that handles the repeatable first pass, links every finding to the source and sends exceptions to the right reviewer. Your team keeps the final decision.”
- Outcomes: “Less manual checking · More consistent reviews · Clear exceptions · Human approval.”
- CTA remains: “Request a 20-minute workflow call”.

Exact flagship introduction:
- Problem: “Recurring contract review consumes skilled time: your team repeatedly extracts terms, compares them with the same playbook and chases approvals.”
- Benefit: “At the end of the pilot, your team has a working custom AI workflow for the repeatable first pass. It produces source-linked findings and routes exceptions to reviewers for judgment. You receive:”

Concrete integrations, source-linked review summaries, exception routing, acceptance tests and staff handover remain. The platform/advice-only distinction is now in the custom-workflow deliverable. Scope / Pilot / Approve, conditional hosted/private-cloud/local-self-hosted model choice, source links and human approval remain. No guaranteed savings, accuracy percentages, turnaround promises or client results were added.

SEO title: “Spend less time on repetitive legal review | First Law”. OG/Twitter title: “Spend less time on repetitive legal review.” All three descriptions: “Spend less time on repetitive legal review with custom AI automation. Structure the first pass with source-linked findings and human approval. A 21-day pilot from agreed scope; hosted APIs, private-cloud or local/self-hosted models selected with your team.”

Chrome, device scale 1, 800px viewport height, display font ready. CTA visibility additionally checked at a real 640px viewport height. Baselines captured from the immediately preceding commit before edits.

| Width | Before height | After height | Growth | Hero CTA bottom | No-JS height | Fallback before → after |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 360px | 5,049px | 5,239px | +3.76% | 633.33px | 5,239px | 4,944 → 5,135px (+3.86%) |
| 768px | 3,363px | 3,518px | +4.61% | 547.78px | 3,518px | 3,293 → 3,448px (+4.71%) |
| 1440px | 3,212px | 3,328px | +3.61% | 567.20px | 3,328px | 3,203 → 3,319px (+3.62%) |

Validation: dependency-free source/reference/metadata/copy checks; HTML validation for home and 404; Chrome at 360/768/1440; exact hero and flagship copy; five sections; growth strictly under 5% in normal, no-JS and blocked-font modes; CTA entirely above 640px; font/assets, overflow, anchors/mailto, console/network, axe WCAG 2.1 AA, keyboard skip/focus and reduced motion; mobile 404; no-JS navigation/email; font-fallback accessibility. Dedicated em-dash guards cover h1/h2/h3, CTAs, eyebrows, display copy, metadata titles, all visible body text and accessible labels. Source parsing also rejects numeric HTML entities. Eight temporary mutation checks confirmed rejection in h1/h2/h3, CTA, SEO/OG/Twitter titles and eyebrow text, without modifying production source.

Hero, full-page, no-JS, blocked-font and 404 screenshots visually inspected. No clipping, overlap or overflow found. Local artifacts: `/tmp/firstlaw-validation/problem-before/` and `/tmp/firstlaw-validation/problem-after/`. Anti-slop self-assessment: **0/10 triggered design tells; 0 compositional tells** using the checklist below, not independent certification. Automated prohibited-copy triggers: **0/5** (revolutionise, cutting-edge, seamless, unlock, transform your business). First-person tokens remain **1**. No push or deployment.

### ChatGPT / custom workflow comparison (current)

Owner wording rule: public copy must not use “sell”, “selling”, “sells” or “sold”; use “offer” or “offering” if needed. The source regression check rejects these whole words case-insensitively in both `index.html` and `404.html`, including decoded visible text, titles, metadata, accessible labels and encoded email subjects. Current production copy needs no changes.

Replaced the fourth section, Accountability, with `#comparison`. Five main sections remain. The hero, pilot deliverables, journey, identity, font sizes, colours and final conversion section are unchanged. Retained data controls and service exclusions in the comparison, without repeating a separate control ledger. SEO is unchanged: its problem-led title and descriptions already support the preserved hero and model choices.

Exact new section copy:

- Eyebrow: “03 / One-off help or a team process?”
- Headline: “More than a prompt. A workflow your team can rely on.”
- Introduction: “ChatGPT can help an individual review one document. A custom workflow makes that assistance a repeatable team process.”
- Distinction: “ChatGPT answers a prompt. Your custom workflow applies your rules, produces a defined output, connects to your tools and routes exceptions to the right person.”
- Table caption: “What changes around the model”

| One-off chat with ChatGPT | Your custom workflow |
| --- | --- |
| You supply context and ask for checks in each conversation. | Your playbook and review rules are built in, with source-linked findings to check. |
| You ask for a format and move the result where it is needed. | A defined output structure and agreed integrations put results into your systems. |
| You manage follow-up and decide who needs to review the answer. | Exceptions go to named reviewers for human approval, with a review trail and clear responsibility. |

- Model honesty: “First Law is not claiming to own a better model. The implementation may use OpenAI/ChatGPT or another approved hosted, private-cloud or local/self-hosted model, chosen with your team. The value is the controlled operating workflow around the model.”
- Data controls: “Choose deployment for confidentiality, capability, latency, cost and infrastructure constraints. Agree access, vendors, review records, retention and deletion before implementation; test against those rules.”
- Qualification: “When ChatGPT may be enough. If document review is occasional and you do not need consistency, integrations or auditability, ordinary ChatGPT may be enough. Custom automation is valuable when work repeats, several people perform it, company-specific rules matter, documents are sensitive, results must enter another system, or your organisation needs a review trail and clear responsibility.”
- New text CTA: “Discuss whether a custom workflow fits ↗”, linking to `mailto:robotics@firstlaw.io?subject=Discuss%20your%20workflow`.
- Retained scope boundary: “No autonomous legal advice or decisions. No recruitment, credit, insurance, eligibility, patient-data or litigation-prediction workflows.”

The table uses semantic column headers and a caption, not feature cards. Comparison-only padding is 32px; table cells have 8px vertical padding. All font sizes are preserved. The existing final email CTA follows immediately after this section and still says “Email to arrange the call.” No booking service, model superiority, universal automation need or unsupported security claim is implied.

Chrome, device scale 1, 800px viewport height, display font ready. Baseline captured from `7ae0097` before editing. Hero visibility also checked at a real 640px height, in all modes.

| Width | Before | After / no-JS | Growth | Hero CTA bottom | Fallback before | Fallback after | Fallback growth |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 360px | 5,239px | 5,811px | +10.92% | 633.33px | 5,135px | 5,736px | +11.70% |
| 768px | 3,518px | 3,912px | +11.20% | 547.78px | 3,448px | 3,842px | +11.43% |
| 1440px | 3,328px | 3,558px | +6.91% | 567.20px | 3,319px | 3,549px | +6.93% |

Validation passed: dependency-free source/reference checks; exact comparison headline, individual/team distinction, both table columns, model honesty and occasional-review qualification; preserved hero, pilot and journey; metadata; decoded em-dash guards for visible copy, title, metadata, accessible labels and email subjects; HTML validation for home/404; Chrome assets/font, overflow, anchors/mailto, console/network, axe WCAG 2.1 AA, keyboard skip/focus, reduced motion and mobile 404; no-JS navigation/email/CTA and blocked-font overflow/CTA/axe at every width. Normal, no-JS and blocked-font growth each remain strictly under 12%. Twelve temporary mutation checks confirmed rejection of altered distinction, qualification and model honesty, plus em dashes in headings, CTA, eyebrow, title, OG metadata, accessible label and an encoded email subject. Production source was not modified by those checks. Automated accessibility checks are not certification.

Home/hero, comparison, no-JS, blocked-font and 404 screenshots visually inspected. No production clipping, overlap or overflow found. Local artifacts: `/tmp/firstlaw-validation/chat-before/` and `/tmp/firstlaw-validation/chat-after/`. Anti-slop self-assessment: **0/10 triggered design tells; 0 compositional tells** using the checklist below, not independent certification. Automated prohibited-copy triggers: **0/5**. First-person tokens: **0**. Production em dashes: **0**. No push or deployment.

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

Workflow rows, commercial sequence and comparison table preserve the editorial layout. Rust is reserved for signals, with darker rust text for AA contrast. Remaining trade-off: 5,811px on mobile is still an explanation-led service page; genuine pilot evidence can be added only when available, ideally replacing copy rather than extending it.
