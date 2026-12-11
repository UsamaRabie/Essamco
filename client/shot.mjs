import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:3000';
const out = process.argv[3] || '/downloads/shots';
const paths = process.argv.slice(4);
import fs from 'fs';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
for (const p of paths) {
  const url = base + p;
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(1200);
    const name = p.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'root';
    const file = `${out}/${name}.png`;
    await page.screenshot({ path: file, fullPage: true });
    const title = await page.title();
    console.log('OK', p, '->', file, '|', title);
  } catch (e) {
    console.log('FAIL', p, String(e).slice(0, 160));
  }
}
await browser.close();
