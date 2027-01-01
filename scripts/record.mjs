// Records a short tour of the moving parts of the built site. Usage: node scripts/record.mjs <output folder>
import { chromium } from 'playwright';
import { preview } from 'astro';
import { base } from '../site.config.mjs';
const out = process.argv[2];
const server = await preview({ root: '.', logLevel: 'error', server: { host: '127.0.0.1', port: 4398 } });
const browser = await chromium.launch({ channel: 'chrome' });
const size = { width: 1280, height: 720 };
const ctx = await browser.newContext({ viewport: size, recordVideo: { dir: out, size } });
const page = await ctx.newPage();
await page.goto(`http://127.0.0.1:${server.port}${base.replace(/\/$/, '')}/`, { waitUntil: 'load' });
const wait = (ms) => page.waitForTimeout(ms);
const to = async (sel) => { await page.locator(sel).first().evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' })); await wait(1300); };
await wait(3000);
for (const [id, ms] of [['fx-nuke', 6500], ['fx-cannon', 3500], ['fx-scud', 4000]]) { const b = `[data-motion-box]:has([data-clip$="${id}.mp4"])`; await to(b); await page.locator(b).hover(); await wait(ms); }
await to('.storm [data-compare]');
const c = await page.locator('.storm [data-compare]').boundingBox(); const y = c.y + c.height * 0.6;
await wait(1000); await page.mouse.move(c.x + c.width / 2, y); await page.mouse.down();
await page.mouse.move(c.x + c.width * 0.85, y, { steps: 40 }); await page.mouse.move(c.x + c.width * 0.15, y, { steps: 70 }); await page.mouse.up(); await wait(800);
await to('.views .tabs');
const tabs = page.getByRole('tab');
for (let i = 0; i < await tabs.count(); i++) {
  await tabs.nth(i).click(); await to('[data-panel]:not([hidden])');
  const ok = await page.evaluate(() => { const v = document.querySelector('[data-panel]:not([hidden]) video'); return [v.dataset.clip, !v.paused, v.currentTime > 0, [...document.querySelectorAll('[data-panel][hidden] video')].every((x) => x.paused)]; });
  console.log(...ok); await wait(700);
}
await ctx.close(); await browser.close(); await server.stop();
