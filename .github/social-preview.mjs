/**
 * Generates .github/social-preview.png — the image GitHub shows when this repo is
 * shared on social, in chat and in search previews.
 *
 * The card is the theme's own opening page: the shade fills it, the lipstick stands on it, and
 * the strip of shades runs along the bottom. The name, the platform and the price sit where the
 * shade's name sits in the theme.
 *
 * 1280x640 at deviceScaleFactor 1. Do not render at 2x: GitHub caps the upload at 1MB
 * and the extra pixels buy nothing at this display size.
 *
 * There is no API for uploading it. Settings -> General -> Social preview, in a browser.
 *
 * Playwright is not a dependency of a Shopify theme, so point at an install elsewhere, and at
 * the cut-out lipstick picture from the demo shop:
 *
 *   PLAYWRIGHT_PATH="/path/to/playwright-core/index.js" LIPSTICK="/path/to/lip-cut-rosehip.webp" \
 *     node .github/social-preview.mjs
 */

import { writeFileSync, unlinkSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const pw = await import(process.env.PLAYWRIGHT_PATH || 'playwright');
const { chromium } = pw.chromium ? pw : pw.default;

const SHADES = ['#b3203a', '#c4221f', '#d8482b', '#e0605a', '#d84f7e', '#8a2350', '#6d2138', '#4b241f', '#7f4230', '#a65442', '#b5656a', '#c58a78'];

const html = `<!doctype html><meta charset="utf-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Faculty+Glyphic&family=Host+Grotesk:wght@400;500;600&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1280px; height: 640px; overflow: hidden; color: #fff; background: ${SHADES[0]};
         font-family: 'Host Grotesk', -apple-system, "Helvetica Neue", Arial, sans-serif; }
  .photo { position: absolute; right: -10px; bottom: 60px; height: 590px; }
  .body { position: absolute; left: 72px; top: 64px; width: 660px; }
  .kicker { font-size: 27px; font-weight: 500; }
  h1 { font-family: 'Faculty Glyphic', serif; font-weight: 400; font-size: 232px; line-height: .92; letter-spacing: -.035em; margin: 22px 0 30px -8px; }
  p { font-size: 28px; line-height: 1.36; max-width: 560px; }
  .by { position: absolute; left: 72px; bottom: 98px; font-size: 19px; }
  .strip { position: absolute; inset: auto 0 0; height: 62px; display: flex; align-items: end; }
  .strip i { flex: 1; height: 62px; }
  .strip i:first-child { height: 80px; border: 2px solid #fff; border-block-end: 0; border-radius: 8px 8px 0 0; }
</style>
<img class="photo" src="${pathToFileURL(process.env.LIPSTICK)}" alt="">
<div class="body">
  <div class="kicker">Free Shopify theme</div>
  <h1>Tint</h1>
  <p>For makeup and skin care. Customers pick a shade, and the page takes its color.</p>
</div>
<div class="by">Colorlib</div>
<div class="strip">${SHADES.map((c) => `<i style="background:${c}"></i>`).join('')}</div>`;

const tmp = join(here, '.social-preview.tmp.html');
writeFileSync(tmp, html);

const browser = await chromium.launch({ channel: process.env.CHANNEL });
const page = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 1 });
await page.goto('file://' + tmp, { waitUntil: 'load' });
// Resolves to a FontFaceSet, which cannot cross the bridge — await it inside the page.
await page.evaluate(async () => { await document.fonts.ready; });
await page.waitForTimeout(400);
await page.screenshot({ path: join(here, 'social-preview.png') });
await browser.close();
unlinkSync(tmp);

console.log('wrote .github/social-preview.png (1280x640)');
