# First Law of Robotics: static service website

## Current public offering

Owner-authorized rebuild: **managed preparation for recurring legal and compliance-adjacent work, supported by reusable AI workflow infrastructure**. The client sends one agreed type of recurring work through a permitted route. We prepare and check the repeatable first pass from approved sources, link findings to evidence, identify unresolved questions and exceptions, and return a review-ready packet with status and a named approval handoff.

The owner's explicit repositioning/publication decision supersedes the planning files' earlier publication deferral. It does **not** establish measured savings, client uptake, accepted pilots, accuracy, profitability or maintained-queue demand. None is claimed. This website describes current scoped undertakings, not historical results. Lawful exact activity, funded scope, permitted data and reviewer readiness remain prerequisites to real work.

Read for this rebuild in `/Users/eatera/Projects/firstlaw-video-analysis/output/`: `REPOSITIONING_PLAN.md`, `WEBSITE_REWRITE_PLAN.md`, `COPY_DECK.md`, `PILOT_GATED_REWRITE_SPEC.md`, `STAGE0_REWRITE_SPEC.md`, `REPOSITIONING_ONE_PAGER.md`, `WEBSITE_AND_OFFER_DELTA.md`. The source and tests, rather than older planning or revision descriptions, define current public copy. No planning files were published or changed.

## Exact structure

### Homepage: six main sections

Header: supplied wordmark, Sound familiar? anchor, The offering link and email invitation. Footer: full entity name, email and back to top.

1. **Hero**: purchased result, concrete outputs, pain-led email CTA, review-ready definition and compact responsibility sidebar.
2. **`#symptoms`**: six ruled symptoms covering repeated preparation, evidence hunting, scattered approved answers, review queues, inconsistent reuse and mixed exceptions.
3. **`#discovery`**: “We prepare. You review and decide.” Paid discovery first; three rows: Agree the job / Prepare & check / Review & correct. Secondary `/offering/` link and primary email CTA.
4. **`#workflow`**: “One packet, ready for your reviewer.” Draft or summary / Evidence & open items / Review handoff. Questionnaire preparation is explicitly one example. Our checks and defects remain our responsibility.
5. **`#comparison`**: “Preparation is not always the right option.” ChatGPT, approved incumbent, implementation/handover or no engagement; visible `/offering/#implementation` alternative. Compact model/data/professional boundaries.
6. **`#contact`**: “Where does the work get stuck?” Non-sensitive outline, email CTA, detailed-offering link and safe intake instructions.

### Exact homepage hero

- Descriptor: **Managed preparation for recurring legal and compliance-adjacent work.**
- H1: **Send the recurring work. Get a review-ready first pass.**
- Support: **Send one agreed type of recurring work through an approved route. We prepare a draft or summary from approved sources, with evidence links, unresolved questions, review status and a named approval handoff.**
- CTA: **Tell us what is slowing your team down**
- CTA note: **Email to start a conversation. No booking system.**
- Boundary: **Review-ready means ready for your named reviewer to inspect, correct and decide. It does not mean legally acceptable, certified, fully answered or approved for external use.**

All primary CTAs use `mailto:robotics@firstlaw.io?subject=What%20is%20slowing%20our%20team%20down`. No runtime JavaScript, booking, forms, upload or dispatch interface.

### `/offering/`: six main sections

1. **Offering introduction**: “A prepared first pass. A clear review handoff.” Five anchor links to discovery, pilot, later batches, implementation and controls.
2. **`#discovery`**: paid, defined decision package. Four ledger rows: Map the work / Compare options / Check readiness / Define the decision. Written fixed scope and fee; no automatic next purchase.
3. **`#pilot`**: bounded managed preparation. Prominent purchased result and review-ready definition; agreed input → prepare/check → review packet → client decision. Six ledger rows: One initial example / Exact inputs / Exact outputs / Checking & acceptance / Commercial limits / Readiness & timing. Five explicit exclusions.
4. **`#continuation`**: optional per-batch or capped continuation and scoped approved-context maintenance. Visible **`#implementation`** alternative with working capability, tests, documentation, staff handover and separately confirmed integrations. **`#production`** distinguishes operational security/access/integrations/monitoring/recovery/adoption and technical support from preparation.
5. **`#boundaries`**: our accountability, client factual/external authority, qualified professional's advice, model/deployment choice, data controls and professional exclusions. Four “What is not implied” items.
6. **`#contact`**: safe email invitation and return-to-home link.

The initial questionnaire example is one product/unit, English XLSX, up to two questionnaires with **100 question rows total**, one input/output path, approved evidence bank, one named reviewer and one preparation-correction cycle. Other jobs receive their own scope. Each scope agrees fixed fee, volume cap, source-cleanup allowance, correction cycle, review window and status cadence. No unvalidated price bands.

The optional scoped **21-day window** appears only in the detailed readiness row, never the hero. It starts only after scope, payment, approved data route, usable approved sources and reviewer availability are confirmed. Recorded start, reserved review slots and agreed blocker/change/remedy rules govern timing; we remain responsible for delays we create.

## Professional and data boundaries

- Not an Estonian law firm / advokaadibüroo; no independent legal advice or reserved legal services.
- We are accountable for preparation/source checks and technical controls. Client approval does not excuse our defects.
- Client evidence owner verifies factual sources and controls; authorized team approves consequential decisions, external commitments and external use. An appropriately qualified professional handles legal advice where required; no partner is invented.
- No privilege promise. Initial email excludes contracts, privileged material and sensitive personal data. Permitted route is agreed before sharing.
- No implied portal entry, dispatch, certification, control verification, unlimited updates, production connectors, immediate response, universal local/offline operation or guaranteed outcomes.
- Reusable generic infrastructure does not authorize confidential cross-client reuse or model training. Source upkeep and later cases require their own caps.

Full company name appears only in branding, metadata, accessible brand labels and footer. Body uses accountable “we”. Decoded public copy, metadata, labels and email subjects contain no shorthand, em dash or sell/selling/sells/sold terms. SEO leads with managed preparation and review-ready outputs.

## Source and preview

`index.html`, `offering/index.html`, `styles.css`, `404.html`, `robots.txt`, `sitemap.xml`, `assets/` are static production sources. Hugo and its generated `public/` remain untouched. Supplied Editorial Signal font, rust/navy/ivory palette and ruled editorial layout remain; no generic SaaS cards or invented social proof.

`tests/`, this README and `assets/README.md` are local-only. `brief/` and `reference/` are private ignored material: never commit or deploy them. Dependencies and screenshots live outside the repository.

```sh
python3 landing/tests/serve.py --port 4173
# Another terminal:
python3 landing/tests/check-source.py
npm install --prefix /tmp/firstlaw-validation playwright @axe-core/playwright html-validate --no-audit --no-fund
NODE_PATH=/tmp/firstlaw-validation/node_modules node landing/tests/validate.cjs
```

Uses installed Google Chrome, headless. `BASE_URL` overrides the server URL. `SCREENSHOT_DIR` defaults to `/tmp/firstlaw-validation/managed-after/`. The preview helper returns the actual branded **HTTP 404** on nested nonexistent paths; ordinary `python -m http.server` does not, so it is not sufficient for the complete suite.

## Validation and measurements

Passed source/HTML/full Chrome checks locally for both pages at **360/768/1440px in normal, no-JS and blocked-font modes**. Coverage: exact fixtures and purchased result, metadata/canonical/sitemap, asset/font loading, source/uncertainty and professional boundaries, implementation alternative, all internal links/anchors/mailto, horizontal overflow, console/network, skip link, keyboard/focus, reduced motion, real nested mobile HTTP 404, and home → offering → home navigation. Header/hero CTAs are entirely above a real 640px fold in all modes. Normal and fallback axe WCAG 2.1 AA audits have zero violations; no-JS cannot run axe's injected frame, so it receives semantic HTML, layout, navigation and keyboard checks instead. Accessibility automation is not certification.

Homepage zero-growth ceilings are retained from the previous compact version, not relaxed to fit this rebuild. Offering depth is opt-in and has no artificial height cap.

Chrome, device scale 1, 800px viewport height, font ready; document scroll height in CSS pixels:

| Width | Home normal / no-JS | Home fallback | Offering normal / no-JS | Offering fallback | Hero CTA bottom normal / fallback |
| --- | ---: | ---: | ---: | ---: | ---: |
| 360 | 5,314 | 5,262 | 10,181 | 10,073 | 556.56 / 556.56 |
| 768 | 3,541 | 3,483 | 6,733 | 6,733 | 539.16 / 490.20 |
| 1440 | 3,341 | 3,332 | 5,541 | 5,541 | 506.33 / 506.33 |

Screenshots inspected: all home/offering normal/no-JS/fallback widths, all normal 640px heroes, mobile 404 and full-resolution mobile offering reading strips. No clipping, overlap or new decorative filler observed. The detailed mobile offering is intentionally long; anchor navigation and ruled subsections make it scannable. Logs/metrics/screenshots: `/tmp/firstlaw-validation/managed-after/` and `/tmp/firstlaw-validation/managed.log`.

## Release allowlist: no deployment

Exactly **11 files**, unchanged from the prior release shape:

```sh
OUT="$(mktemp -d /tmp/firstlaw-release.XXXXXX)"
mkdir "$OUT/assets" "$OUT/offering"
cp landing/index.html landing/404.html landing/styles.css landing/robots.txt landing/sitemap.xml "$OUT/"
cp landing/offering/index.html "$OUT/offering/"
for f in lmsansdemicond10-regular.otf favicon.svg favicon-32.png apple-touch-icon.png og-image.png; do
  cp "landing/assets/$f" "$OUT/assets/"
done
printf 'Release directory: %s\n' "$OUT"
python3 landing/tests/serve.py --directory "$OUT" --port 4174
# In another terminal, validate the exact package:
BASE_URL=http://127.0.0.1:4174/ SCREENSHOT_DIR=/tmp/firstlaw-validation/managed-release NODE_PATH=/tmp/firstlaw-validation/node_modules node landing/tests/validate.cjs
```

The exact allowlist package was created at `/tmp/firstlaw-release.yzOT4a`, checked for all 11 files, and passed the complete browser suite on local port 4176. Release artifacts/log: `/tmp/firstlaw-validation/managed-release/` and `/tmp/firstlaw-validation/managed-release.log`. This was local preview, not deployment.

Root hosting at `https://firstlaw.io/`; preserve `/offering/` as a directory index, not SPA fallback. Production server must return the branded document with HTTP 404 on missing routes. A later separately approved deployment must inspect/back up the existing serving configuration and release, validate before switching atomically, verify HTTPS/200 offering/assets/sitemap and nested 404, ensure private/test/README paths are absent, and retain rollback. No push or deployment is authorized by this rebuild.

## Anti-slop self-assessment

**0/10 triggered design tells; 0 compositional tells.** Self-assessment after screenshot inspection, not an independent quality score. Automated prohibited-copy triggers: **0/5**.

| Trigger | Present? |
| --- | --- |
| Wrong surface: platform/dashboard instead of service result | No |
| Default floating feature-card grid | No |
| Repeated centre-stack composition | No |
| Stock imagery or robot/circuit decoration | No |
| Generic gradients/glassmorphism | No |
| Invented metrics, logos, testimonials or cases | No |
| Vague hype instead of concrete deliverables | No |
| Fake booking, demo UI or unavailable infrastructure | No |
| Generic identity replacing supplied font/palette | No |
| Decorative/repetitive filler obscuring offering/CTA | No |

Committed locally on `main`. No push, deployment, outreach, client delivery or independent legal verification performed by this coding task.
