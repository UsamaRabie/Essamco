import { chromium } from 'playwright';
import fs from 'fs';

const base = process.argv[2] || 'http://localhost:3000';
const out = process.argv[3] || '/downloads/shots';
const width = parseInt(process.argv[4] || '390', 10);
const height = parseInt(process.argv[5] || '844', 10);
const paths = process.argv.slice(6);

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width, height },
  deviceScaleFactor: 1,
  isMobile: width < 600,
  hasTouch: width < 600,
});
const page = await ctx.newPage();

for (const p of paths) {
  try {
    await page.goto(base + p, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(1200);
    // walk the page so scroll-triggered reveals and counters have fired before the capture
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 400));
    });
    await page.waitForTimeout(600);
    const name = (p.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'root') + `_${width}`;
    const file = `${out}/${name}.png`;
    await page.screenshot({ path: file, fullPage: true });
    // flag horizontal overflow, the usual mobile breakage
    const overflow = await page.evaluate(() => {
      const de = document.documentElement;
      return { scrollW: de.scrollWidth, clientW: de.clientWidth };
    });
    console.log('OK', p, width, '->', file, '| overflow', overflow.scrollW - overflow.clientW);
  } catch (e) {
    console.log('FAIL', p, String(e).slice(0, 160));
  }
}
await browser.close();
