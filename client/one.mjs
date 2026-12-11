import { chromium } from 'playwright';
const [url, file, w, h] = process.argv.slice(2);
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
await page.waitForTimeout(2500);
for (let pass = 0; pass < 2; pass++) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.85);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 70));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(500);
}
await page.waitForTimeout(700);
await page.screenshot({ path: file, fullPage: true });
console.log('OK', file);
await browser.close();
