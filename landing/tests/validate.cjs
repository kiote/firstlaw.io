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
  const output = process.env.SCREENSHOT_DIR || '/tmp/firstlaw-screenshots';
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
      const context = await browser.newContext({ viewport: { width, height: 1000 }, deviceScaleFactor: 1 });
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
    assert.equal(await staticPage.locator('.button').first().getAttribute('href'), 'mailto:robotics@firstlaw.io?subject=Discuss%20a%20workflow');
    console.log('PASS JavaScript disabled: workflow navigation and mailto remain available');
    await page.route('**/*.otf', route => route.abort());
    await page.goto(baseUrl);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    console.log('PASS font unavailable: fallback layout has no horizontal overflow at 360px');
    console.log(`Screenshots: ${output}`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
