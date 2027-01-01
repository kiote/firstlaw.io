/* Dev-only dependencies; see ../README.md. Never shipped to the website. */
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;
const { HtmlValidate } = require('html-validate');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  const root = path.resolve(__dirname, '..');
  const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:4173/';
  const output = process.env.SCREENSHOT_DIR || '/tmp/firstlaw-validation/after';
  const metrics = [];
  const fallbackMetrics = [];
  // Captured from 72ffca5 before the end-of-pilot wording clarification.
  const baselineHeights = { 360: 5811, 768: 3912, 1440: 3558 };
  const baselineFallbackHeights = { 360: 5736, 768: 3842, 1440: 3549 };
  const callHref = 'mailto:robotics@firstlaw.io?subject=Request%20a%2020-minute%20workflow%20call';
  fs.mkdirSync(output, { recursive: true });
  const validator = new HtmlValidate({ extends: ['html-validate:recommended'], rules: { 'typography': 'off' } });
  for (const file of ['index.html', '404.html']) {
    const report = await validator.validateFile(path.join(root, file));
    assert.equal(report.valid, true, JSON.stringify(report.results, null, 2));
    console.log(`PASS HTML: ${file}`);
  }
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const width of [360, 768, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 800 }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
      page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.fonts.check('20px Editorial')), true, 'Display font loaded');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow at ${width}`);
      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(await page.locator('h1').innerText(), 'Spend less time on repetitive legal review.');
      assert.equal(await page.locator('.hero-label').innerText(), 'CUSTOM AI AUTOMATION FOR LEGAL AND COMPLIANCE TEAMS.');
      assert.equal(await page.locator('.hero-copy').innerText(), 'Your team repeatedly extracts the same terms, checks the same clauses and routes the same exceptions. Get a custom AI workflow that handles the repeatable first pass, links every finding to the source and sends exceptions to the right reviewer. Your team keeps the final decision.');
      assert.equal(await page.locator('.hero-context').innerText(), 'Less manual checking · More consistent reviews · Clear exceptions · Human approval.');
      assert.equal(await page.title(), 'Spend less time on repetitive legal review | First Law of Robotics');
      for (const selector of ['h1, h2, h3', '.button, .header-contact, .text-link', '.eyebrow, .human-boundary', 'title']) {
        for (const copy of await page.locator(selector).allTextContents()) {
          assert.ok(!copy.includes('\u2014'), `Em dash forbidden: ${selector}: ${copy}`);
        }
      }
      for (const copy of await page.locator('meta[content]').evaluateAll(nodes => nodes.map(n => n.content))) {
        assert.ok(!copy.includes('\u2014'), `Em dash in metadata: ${copy}`);
      }
      assert.equal(await page.locator('.workflow-problem').innerText(), 'Recurring contract review consumes skilled time: your team repeatedly extracts terms, compares them with the same playbook and chases approvals.');
      assert.equal(await page.locator('.workflow-benefit').innerText(), 'At the end of the pilot, your team has a working custom AI workflow for the repeatable first pass. It produces source-linked findings and routes exceptions to reviewers for judgment. You receive:');
      for (const key of ['og:title', 'twitter:title']) {
        assert.equal(await page.locator(`meta[name="${key}"], meta[property="${key}"]`).getAttribute('content'),
          'Spend less time on repetitive legal review.');
      }
      const deliverables = await page.locator('.workflow-steps').innerText();
      for (const phrase of ['Custom workflow & integrations', 'one or two agreed integrations',
        'source-linked review summary', 'exception routing', 'Acceptance tests & staff handover', 'named reviewer']) {
        assert.ok(deliverables.includes(phrase), `Deliverable: ${phrase}`);
      }
      const journey = await page.locator('.engagement-sequence').innerText();
      for (const phrase of ['Get a scoped plan', 'Try your custom workflow', 'Approve & take ownership',
        '21 DAYS · FROM AGREED SCOPE', 'Named reviewers approve outputs']) {
        assert.ok(journey.includes(phrase), `Journey: ${phrase}`);
      }
      const visibleCopy = await page.locator('body').innerText();
      assert.ok(!visibleCopy.includes('\u2014'), 'No em dashes anywhere in visible page copy');
      const firstPerson = visibleCopy.match(/\b(?:we(?:[’'](?:ll|re|ve|d))?|us|our|ours|ourselves|i|me|my|mine|myself)\b/gi) || [];
      assert.ok(firstPerson.length <= 3, `We-centred visible-copy regression: ${firstPerson}`);
      assert.ok(!/we design|our approach|show us the process/i.test(visibleCopy), 'Old company-centred narrative');
      for (const key of ['description', 'og:description', 'twitter:description']) {
        const copy = await page.locator(`meta[name="${key}"], meta[property="${key}"]`).getAttribute('content');
        for (const phrase of ['Spend less time on repetitive legal review', 'custom AI automation', 'first pass', 'source-linked findings', '21-day pilot from agreed scope', 'hosted APIs', 'private-cloud', 'local/self-hosted models', 'human approval']) {
          assert.ok(copy.includes(phrase), `${key}: ${phrase}`);
        }
      }
      assert.equal(await page.locator('#comparison-title').innerText(), 'More than a prompt. A workflow your team can rely on.');
      assert.equal(await page.locator('.comparison .section-intro > p').first().innerText(), 'ChatGPT can help an individual review one document. A custom workflow makes that assistance a repeatable team process.');
      assert.equal(await page.locator('.comparison-distinction').innerText(), 'ChatGPT answers a prompt. Your custom workflow applies your rules, produces a defined output, connects to your tools and routes exceptions to the right person.');
      assert.equal(await page.locator('.model-choice').innerText(), 'We are not claiming to own a better model. The implementation may use OpenAI/ChatGPT or another approved hosted, private-cloud or local/self-hosted model, chosen with your team. The value is the controlled operating workflow around the model.');
      assert.equal(await page.locator('.comparison-fit').innerText(), 'When ChatGPT may be enough. If document review is occasional and you do not need consistency, integrations or auditability, ordinary ChatGPT may be enough. Custom automation is valuable when work repeats, several people perform it, company-specific rules matter, documents are sensitive, results must enter another system, or your organisation needs a review trail and clear responsibility.');
      assert.deepEqual(await page.locator('.comparison-table th').allTextContents(), ['One-off chat with ChatGPT', 'Your custom workflow']);
      assert.deepEqual(await page.locator('.comparison-table td').allTextContents(), [
        'You supply context and ask for checks in each conversation.',
        'Your playbook and review rules are built in, with source-linked findings to check.',
        'You ask for a format and move the result where it is needed.',
        'A defined output structure and agreed integrations put results into your systems.',
        'You manage follow-up and decide who needs to review the answer.',
        'Exceptions go to named reviewers for human approval, with a review trail and clear responsibility.'
      ]);
      assert.equal(await page.locator('.data-boundaries').innerText(), 'Choose deployment for confidentiality, capability, latency, cost and infrastructure constraints. Agree access, vendors, review records, retention and deletion before implementation; test against those rules.');
      assert.equal(await page.locator('main > section').nth(3).getAttribute('id'), 'comparison');
      assert.equal(await page.locator('main > section').nth(4).getAttribute('id'), 'contact');
      assert.equal(await page.locator('.contact .cta-note').innerText(), 'Email to arrange the call.');
      assert.equal(await page.locator('.comparison-action a').getAttribute('href'), 'mailto:robotics@firstlaw.io?subject=Discuss%20your%20workflow');
      assert.equal(await page.locator('.comparison-action a').innerText(), 'Discuss whether a custom workflow fits ↗');
      for (const label of await page.locator('[aria-label], [alt], [title]').evaluateAll(nodes => nodes.flatMap(n => ['aria-label', 'alt', 'title'].map(a => n.getAttribute(a) || '')))) {
        assert.ok(!label.includes('\u2014'), `Em dash in accessible label: ${label}`);
      }
      assert.equal(await page.locator('main > section').count(), 5);
      for (const selector of ['.hero .button', '.midpoint-action .button', '.contact .button']) {
        const cta = page.locator(selector);
        assert.equal(await cta.getAttribute('href'), callHref);
        assert.match(await cta.innerText(), /Request a 20-minute workflow call/);
      }
      const layout = await page.evaluate(() => ({
        width: innerWidth,
        height: document.documentElement.scrollHeight,
        firstPerson: (document.body.innerText.match(/\b(?:we(?:[’'](?:ll|re|ve|d))?|us|our|ours|ourselves|i|me|my|mine|myself)\b/gi) || []).length,
        cta: [...document.querySelectorAll('.header-contact, .button')].map(a => {
          const box = a.getBoundingClientRect();
          return { text: a.textContent.trim(), y: box.top, bottom: box.bottom, height: box.height };
        })
      }));
      assert.ok(layout.height < baselineHeights[width] * 1.12, `Page growth must stay under 12% at ${width}: ${layout.height}`);
      assert.ok(layout.cta[0].bottom <= 640, 'Header CTA above a 640px fold');
      assert.equal(await page.locator('.header-contact').getAttribute('href'), 'mailto:robotics@firstlaw.io?subject=Discuss%20your%20workflow');
      assert.match(await page.locator('.header-contact').innerText(), /Discuss your workflow/);
      assert.ok(layout.cta[1].bottom <= 640, 'Hero CTA above even a 640px fold');
      assert.ok(layout.cta[2].y > layout.height * .4 && layout.cta[2].y < layout.height * .75, 'CTA at logical midpoint');
      metrics.push(layout);
      for (const href of await page.locator('a[href^="mailto:"]').evaluateAll(links => links.map(a => a.getAttribute('href')))) {
        assert.equal(href.split('?')[0], 'mailto:robotics@firstlaw.io');
      }
      for (const id of await page.locator('a[href^="#"]').evaluateAll(links => links.map(a => a.hash.slice(1)))) {
        assert.equal(await page.locator(`[id="${id}"]`).count(), 1, `Anchor ${id}`);
      }
      const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      assert.deepEqual(audit.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) })), [], `Accessibility at ${width}`);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('.skip-link').evaluate(el => el === document.activeElement), true, 'Skip link first');
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => location.hash), '#main');
      await page.locator('.button').first().focus();
      assert.equal(await page.locator('.button').first().evaluate(el => getComputedStyle(el).outlineStyle), 'solid');
      await page.locator('.button').first().evaluate(el => el.blur());
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: path.join(output, `home-${width}.png`), fullPage: true });
      await page.setViewportSize({ width, height: 640 });
      assert.ok((await page.locator('.hero .button').boundingBox()).y + (await page.locator('.hero .button').boundingBox()).height <= 640);
      await page.screenshot({ path: path.join(output, `hero-${width}.png`) });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
      assert.deepEqual(errors, [], `Console/network errors at ${width}`);
      console.log(`PASS ${width}px: assets, font, anchors, mailto, overflow, axe AA, keyboard focus, reduced motion, console`);
      await context.close();
    }
    const errorContext = await browser.newContext({ viewport: { width: 360, height: 800 } });
    const page = await errorContext.newPage();
    await page.goto(new URL('404.html', baseUrl).href, { waitUntil: 'networkidle' });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    const errorAudit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    assert.deepEqual(errorAudit.violations, []);
    await page.screenshot({ path: path.join(output, '404-360.png'), fullPage: true });
    console.log('PASS 404: mobile overflow, axe AA');
    await errorContext.close();
    for (const width of [360, 768, 1440]) {
      const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 640 } });
      const staticPage = await noJs.newPage();
      await staticPage.goto(baseUrl, { waitUntil: 'networkidle' });
      assert.equal(await staticPage.locator('.hero-copy').isVisible(), true);
      const cta = await staticPage.locator('.hero .button').boundingBox();
      assert.ok(cta.y + cta.height <= 640, `No-JS CTA at ${width}`);
      const noJsHeight = await staticPage.evaluate(() => document.documentElement.scrollHeight);
      assert.ok(noJsHeight < baselineHeights[width] * 1.12, `No-JS height growth at ${width}`);
      assert.equal(await staticPage.locator('#comparison').isVisible(), true);
      assert.equal(await staticPage.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await staticPage.screenshot({ path: path.join(output, `no-js-${width}.png`), fullPage: true });
      await staticPage.locator('.hero .text-link').click();
      assert.equal(new URL(staticPage.url()).hash, '#workflow');
      assert.equal(await staticPage.locator('.button').first().getAttribute('href'), callHref);
      await noJs.close();
      const fallback = await browser.newContext({ viewport: { width, height: 640 } });
      const fallbackPage = await fallback.newPage();
      await fallbackPage.route('**/*.otf', route => route.abort());
      await fallbackPage.goto(baseUrl, { waitUntil: 'networkidle' });
      assert.equal(await fallbackPage.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert.equal(await fallbackPage.evaluate(() => document.fonts.check('20px Editorial')), false);
      const fallbackCta = await fallbackPage.locator('.hero .button').boundingBox();
      assert.ok(fallbackCta.y + fallbackCta.height <= 640, `Fallback CTA at ${width}: ${fallbackCta.y + fallbackCta.height}`);
      const fallbackHeight = await fallbackPage.evaluate(() => document.documentElement.scrollHeight);
      assert.ok(fallbackHeight < baselineFallbackHeights[width] * 1.12, `Fallback height growth at ${width}`);
      fallbackMetrics.push({ width, noJsHeight, noJsCtaBottom: cta.y + cta.height,
        fallbackHeight, fallbackCtaBottom: fallbackCta.y + fallbackCta.height });
      const fallbackAudit = await new AxeBuilder({ page: fallbackPage }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      assert.deepEqual(fallbackAudit.violations, [], `Fallback accessibility at ${width}`);
      await fallbackPage.screenshot({ path: path.join(output, `fallback-${width}.png`), fullPage: true });
      await fallback.close();
      console.log(`PASS ${width}px: no-JS navigation/mailto/CTA; blocked-font overflow/CTA/axe AA`);
    }
    fs.writeFileSync(path.join(output, 'metrics.json'), JSON.stringify(metrics, null, 2));
    fs.writeFileSync(path.join(output, 'fallback-metrics.json'), JSON.stringify(fallbackMetrics, null, 2));
    console.log(`Page metrics: ${JSON.stringify(metrics)}`);
    console.log(`No-JS/fallback metrics: ${JSON.stringify(fallbackMetrics)}`);
    console.log(`Screenshots: ${output}`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
