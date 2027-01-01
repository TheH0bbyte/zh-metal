// Sharp pictures of the built home page for review: first screen and whole page, desktop and phone.
import { chromium } from 'playwright';
import { preview } from 'astro';
const server = await preview({ root: '.', logLevel: 'error', server: { host: '127.0.0.1', port: 4398 } });
const browser = await chromium.launch({ channel: 'chrome' });
await Promise.all([['desktop', 1440, 900], ['phone', 375, 812]].map(async ([n, width, height]) => {
  const page = await (await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: 'reduce' })).newPage();
  await page.goto(`http://127.0.0.1:${server.port}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => { document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }); });
  await page.evaluate(() => Promise.all([...document.images].filter((i) => i.offsetParent).map((i) => i.decode().catch(() => {}))));
  await page.screenshot({ path: `shots/review-${n}-top.png` });
  // Chrome repeats the picture past 16384 px, so the page is taken in two parts.
  const y = (id) => page.evaluate((q) => document.querySelector(q).getBoundingClientRect().top + scrollY, id);
  const mid = await y('#units'), end = (await y('#credits')) + 900;
  for (const [part, from, to] of [[1, 0, mid], [2, mid, end]])
    await page.screenshot({ path: `shots/review-${n}-${part}.jpg`, type: 'jpeg', quality: 85, fullPage: true, scale: 'css', clip: { x: 0, y: from, width, height: to - from } });
  await page.context().close();
}));
await browser.close(); await server.stop(); process.exit(0);
