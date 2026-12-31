/* Rebuild social/app rasters using local Chrome. Requires the preview server. */
const { chromium } = require('playwright');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.goto('http://127.0.0.1:4173/');
    await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
      @font-face{font-family:Editorial;src:url('http://127.0.0.1:4173/assets/lmsansdemicond10-regular.otf')}
      *{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#F4EFE3;color:#1D2638;padding:55px 65px;font-family:Editorial}
      header{display:flex;align-items:center;gap:22px;border-bottom:1px solid #cac7bf;padding-bottom:25px}
      img{width:58px;height:58px}header p{font-size:34px;margin:0;letter-spacing:2px}header small{display:block;font:11px monospace;letter-spacing:4px;margin-top:7px}
      h1{font-size:80px;line-height:1.04;font-weight:400;letter-spacing:-2px;margin:44px 0 26px}h1 span{color:#a3442e}
      footer{display:flex;justify-content:space-between;align-items:center;border-top:4px solid #c45b40;padding-top:24px;font:16px monospace}
      </style></head><body><header><img src="http://127.0.0.1:4173/assets/favicon.svg" alt=""><p>FIRST LAW<small>OF ROBOTICS</small></p></header><h1>Rules for machines.<br><span>Judgment by humans.</span></h1><footer><span>Legal and compliance workflow automation.</span><span>firstlaw.io</span></footer></body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.resolve(__dirname, '../assets/og-image.png') });
    for (const [size, filename] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png']]) {
      await page.setViewportSize({ width: size, height: size });
      await page.setContent(`<html><body style="margin:0"><img width="${size}" height="${size}" src="http://127.0.0.1:4173/assets/favicon.svg" alt=""></body></html>`);
      await page.locator('img').evaluate(img => img.decode());
      await page.screenshot({ path: path.resolve(__dirname, '../assets/', filename) });
    }
    console.log('Generated og-image.png (1200×630), favicon-32.png, apple-touch-icon.png');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
