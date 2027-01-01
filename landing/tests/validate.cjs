/* Dev-only dependencies; see ../README.md. Never shipped to the website. */
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;
const { HtmlValidate } = require('html-validate');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const expected = require('./copy.json');

(async () => {
  const root = path.resolve(__dirname, '..');
  const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:4173/';
  const output = process.env.SCREENSHOT_DIR || '/tmp/firstlaw-validation/pain-after';
  // Measured from unchanged 7fe6c01, Chrome, 800px height, device scale 1.
  const baselineHeights = { 360: 5837, 768: 3912, 1440: 3586 };
  const baselineFallbackHeights = { 360: 5762, 768: 3842, 1440: 3577 };
  const metrics = [], fallbackMetrics = [];
  fs.mkdirSync(output, { recursive: true });
  const validator = new HtmlValidate({ extends: ['html-validate:recommended'], rules: { typography: 'off' } });
  for (const file of ['index.html', '404.html']) {
    const report = await validator.validateFile(path.join(root, file));
    assert.equal(report.valid, true, JSON.stringify(report.results, null, 2));
    console.log(`PASS HTML: ${file}`);
  }
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const audit = async page => {
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    assert.deepEqual(result.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) })), []);
  };
  const wording = async page => {
    const publicCopy = await page.evaluate(() => [document.body.innerText, document.title,
      ...[...document.querySelectorAll('meta[content]')].map(n => n.content),
      ...[...document.querySelectorAll('[aria-label], [alt], [title], a[href]')].flatMap(n =>
        ['aria-label', 'alt', 'title', 'href'].map(a => decodeURIComponent(n.getAttribute(a) || '')))].join(' '));
    assert.ok(!publicCopy.includes('\u2014'), 'No em dashes in decoded public copy');
    assert.ok(!/\bFirst\s+Law\b(?!\s+of\s+Robotics\b)/i.test(publicCopy), 'No brand shorthand');
    assert.ok(!/\b(?:sell|selling|sells|sold)\b/i.test(publicCopy), 'No prohibited wording');
    assert.ok(!/\bFirst\s+Law/i.test(await page.locator('main').innerText()), 'Full brand only in branding/metadata/footer');
  };
  const layoutChecks = async (page, width, baseline) => {
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow ${width}`);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    assert.ok(height <= baseline, `No height growth ${width}: ${height} > ${baseline}`);
    for (const selector of ['.header-contact', '.hero .button']) {
      const box = await page.locator(selector).boundingBox();
      assert.ok(box.y >= 0 && box.y + box.height <= 640, `${selector} above 640px fold at ${width}: ${box.y + box.height}`);
      assert.ok(box.x >= 0 && box.x + box.width <= width, 'CTA horizontally visible');
    }
    return height;
  };
  try {
    for (const width of [360, 768, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 800 }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
      page.on('requestfailed', request => errors.push(`Failed: ${request.url()}`));
      page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.fonts.check('20px Editorial')), true, 'Display font loaded');
      assert.equal(await page.locator('h1').count(), 1);
      for (const [selector, copy] of Object.entries(expected.copy)) {
        // textContent preserves source case in uppercase eyebrow styling.
        assert.equal((await page.locator(selector).textContent()).replace(/\s+/g, ' ').trim(), copy, selector);
      }
      assert.deepEqual(await page.locator('.symptom-list li').allTextContents(), expected.symptoms);
      assert.deepEqual(await page.locator('.discovery-result li').allTextContents(), expected.discovery);
      assert.equal(await page.title(), expected.title);
      for (const key of ['og:title', 'twitter:title']) {
        assert.equal(await page.locator(`meta[name="${key}"], meta[property="${key}"]`).getAttribute('content'), expected.socialTitle);
      }
      for (const key of ['description', 'og:description', 'twitter:description']) {
        assert.equal(await page.locator(`meta[name="${key}"], meta[property="${key}"]`).getAttribute('content'), expected.description);
      }
      assert.deepEqual(await page.locator('main > section').evaluateAll(nodes => nodes.map(n => n.id || n.classList[0])), expected.sections);
      for (const selector of ['.hero .button', '.midpoint-action .button', '.contact .button']) {
        assert.equal(await page.locator(selector).getAttribute('href'), expected.href);
        assert.equal((await page.locator(selector).innerText()).replace(/\s+/g, ' '), expected.cta + ' ↗');
      }
      assert.equal(await page.locator('.header-contact').getAttribute('href'), expected.href);
      assert.equal(await page.locator('.hero .cta-note').innerText(), 'Email to start a conversation. No booking system.');
      assert.ok((await page.locator('.workflow-steps').innerText()).includes('one or two agreed integrations'));
      await wording(page);
      const height = await layoutChecks(page, width, baselineHeights[width]);
      const layout = await page.evaluate(() => ({
        width: innerWidth, height: document.documentElement.scrollHeight,
        firstPerson: (document.body.innerText.match(/\b(?:we(?:[’'](?:ll|re|ve|d))?|us|our|ours|ourselves|i|me|my|mine|myself)\b/gi) || []).length,
        cta: [...document.querySelectorAll('.header-contact, .button')].map(a => {
          const box = a.getBoundingClientRect();
          return { text: a.textContent.trim(), y: box.top, bottom: box.bottom, height: box.height };
        })
      }));
      assert.ok(layout.cta[2].y > height * .3 && layout.cta[2].y < height * .75, 'CTA after discovery at logical midpoint');
      metrics.push(layout);
      for (const href of await page.locator('a[href^="mailto:"]').evaluateAll(links => links.map(a => a.getAttribute('href')))) {
        assert.equal(href.split('?')[0], 'mailto:robotics@firstlaw.io');
      }
      for (const id of await page.locator('a[href^="#"]').evaluateAll(links => links.map(a => a.hash.slice(1)))) {
        assert.equal(await page.locator(`[id="${id}"]`).count(), 1, `Anchor ${id}`);
      }
      await audit(page);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('.skip-link').evaluate(el => el === document.activeElement), true, 'Skip first');
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => location.hash), '#main');
      await page.locator('.hero .button').focus();
      assert.equal(await page.locator('.hero .button').evaluate(el => getComputedStyle(el).outlineStyle), 'solid');
      await page.locator('.hero .button').evaluate(el => el.blur());
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: path.join(output, `home-${width}.png`), fullPage: true });
      await page.setViewportSize({ width, height: 640 });
      await layoutChecks(page, width, baselineHeights[width]);
      await page.screenshot({ path: path.join(output, `hero-${width}.png`) });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
      assert.deepEqual(errors, [], `Console/network ${width}`);
      console.log(`PASS ${width}px: pain-first copy/SEO, sections, height, assets/font, anchors/mailto, overflow, axe AA, focus, reduced motion, console/network`);
      await context.close();
    }
    const errorContext = await browser.newContext({ viewport: { width: 360, height: 800 } });
    const errorPage = await errorContext.newPage();
    await errorPage.goto(new URL('404.html', baseUrl).href, { waitUntil: 'networkidle' });
    assert.equal(await errorPage.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await audit(errorPage);
    await errorPage.screenshot({ path: path.join(output, '404-360.png'), fullPage: true });
    await errorContext.close();
    console.log('PASS mobile 404: overflow, axe AA');
    for (const width of [360, 768, 1440]) {
      const modeMetrics = { width };
      for (const mode of ['no-js', 'fallback']) {
        const context = await browser.newContext({ javaScriptEnabled: mode !== 'no-js', viewport: { width, height: 640 }, deviceScaleFactor: 1 });
        const page = await context.newPage();
        if (mode === 'fallback') await page.route('**/*.otf', route => route.abort());
        await page.goto(baseUrl, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        const height = await layoutChecks(page, width, mode === 'fallback' ? baselineFallbackHeights[width] : baselineHeights[width]);
        const box = await page.locator('.hero .button').boundingBox();
        modeMetrics[mode === 'no-js' ? 'noJsHeight' : 'fallbackHeight'] = height;
        modeMetrics[mode === 'no-js' ? 'noJsCtaBottom' : 'fallbackCtaBottom'] = box.y + box.height;
        assert.equal(await page.locator('.hero .button').getAttribute('href'), expected.href);
        assert.equal(await page.locator('#discovery').isVisible(), true);
        await wording(page);
        if (mode === 'fallback') {
          assert.equal(await page.evaluate(() => document.fonts.check('20px Editorial')), false);
          await audit(page);
        }
        await page.screenshot({ path: path.join(output, `${mode}-${width}.png`), fullPage: true });
        await page.locator('.hero .text-link').click();
        assert.equal(new URL(page.url()).hash, '#discovery');
        await context.close();
        console.log(`PASS ${width}px ${mode}: height, CTA above 640, overflow, navigation/mailto, wording${mode === 'fallback' ? ', axe AA' : ''}`);
      }
      fallbackMetrics.push(modeMetrics);
    }
    fs.writeFileSync(path.join(output, 'metrics.json'), JSON.stringify(metrics, null, 2));
    fs.writeFileSync(path.join(output, 'fallback-metrics.json'), JSON.stringify(fallbackMetrics, null, 2));
    console.log(`Page metrics: ${JSON.stringify(metrics)}`);
    console.log(`No-JS/fallback metrics: ${JSON.stringify(fallbackMetrics)}`);
    console.log(`Screenshots: ${output}`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
