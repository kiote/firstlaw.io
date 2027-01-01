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
      assert.equal(await page.locator('h1').innerText(), 'Custom AI automation for the legal work your team repeats.');
      assert.match(await page.title(), /Custom AI automation: hosted & local\/self-hosted/);
      for (const key of ['description', 'og:description', 'twitter:description']) {
        const copy = await page.locator(`meta[name="${key}"], meta[property="${key}"]`).getAttribute('content');
        for (const phrase of ['Custom AI automation', 'Hosted APIs', 'local/self-hosted models', 'human approval']) {
          assert.ok(copy.includes(phrase), `${key}: ${phrase}`);
        }
      }
      const controls = await page.locator('.control-list').innerText();
      for (const phrase of ['approved hosted model APIs', 'private-cloud endpoints', 'local/self-hosted models',
        'Depending on workflow and data requirements', 'with you based on confidentiality, capability, latency, cost and infrastructure constraints',
        'Source links', 'Named human approval']) {
        assert.ok(controls.includes(phrase), `Accountability: ${phrase}`);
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
        cta: [...document.querySelectorAll('.header-contact, .button')].map(a => {
          const box = a.getBoundingClientRect();
          return { text: a.textContent.trim(), y: box.top, bottom: box.bottom, height: box.height };
        })
      }));
      // Measured immediately before the AI/deployment-copy revision, with the font loaded.
      const baselineHeights = { 360: 4715, 768: 3264, 1440: 3133 };
      assert.ok(layout.height < baselineHeights[width] * 1.05, `Page growth must stay under 5% at ${width}: ${layout.height}`);
      assert.ok(layout.cta[0].bottom <= 800, 'Header CTA above fold');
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
    const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
    const staticPage = await noJs.newPage();
    await staticPage.goto(baseUrl);
    await staticPage.locator('.text-link').click();
    assert.equal(new URL(staticPage.url()).hash, '#workflow');
    assert.equal(await staticPage.locator('.button').first().getAttribute('href'), callHref);
    console.log('PASS JavaScript disabled: workflow navigation and mailto remain available');
    await page.route('**/*.otf', route => route.abort());
    await page.goto(baseUrl);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    console.log('PASS font unavailable: fallback layout has no horizontal overflow at 360px');
    fs.writeFileSync(path.join(output, 'metrics.json'), JSON.stringify(metrics, null, 2));
    console.log(`Page metrics: ${JSON.stringify(metrics)}`);
    console.log(`Screenshots: ${output}`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
