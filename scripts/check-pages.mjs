// Opens the built pages at desktop and phone size. Fails on console errors, outside requests,
// sideways scroll, WCAG A/AA problems, a hidden legal notice or a slider that ignores the keyboard.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { preview } from 'astro';
import fs from 'node:fs';
import { base as folder } from '../site.config.mjs';
fs.mkdirSync('shots', { recursive: true });
const server = await preview({ root: '.', logLevel: 'error', server: { host: '127.0.0.1', port: 4399 } });
const origin = `http://127.0.0.1:${server.port}`, base = origin + folder.replace(/\/$/, '');
const browser = await chromium.launch({ channel: 'chrome' });
const problems = [], doing = new Map();
const step = (who, what) => doing.set(who, what);
setTimeout(() => { console.log('check stopped after 4 minutes at: ' + [...doing].map((x) => x.join(' = ')).join('; ')); process.exit(1); }, 240000).unref();
const sizes = [['desktop', 1440, 900], ['phone', 375, 812]];
const pages = [['home', '/'], ['catalogue', '/catalogue/'], ['how-it-was-made', '/how-it-was-made/'], ['roadmap', '/roadmap/'], ['stats', '/stats-for-nerds/'], ['stats-stand-in', '/catalogue-stats/']].filter(([, p]) => fs.existsSync(`dist${p}index.html`));
// The four combinations are independent, each in its own browser context, so they run together.
await Promise.all(sizes.flatMap(([size, width, height]) => pages.map(async ([name, path]) => {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: size === 'phone' ? 2 : 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const where = `${name} ${size}`;
    page.on('console', (m) => m.type() === 'error' && problems.push(`${where}: console ${m.text()}`));
    page.on('pageerror', (e) => problems.push(`${where}: ${e.message}`));
    page.on('response', (r) => r.status() >= 400 && problems.push(`${where}: ${r.status()} ${r.url()}`));
    page.on('request', (r) => !/^(data:|blob:)/.test(r.url()) && !r.url().startsWith(base) && problems.push(`${where}: outside request ${r.url()}`));
    step(where, 'loading'); await page.goto(base + path, { waitUntil: 'networkidle' });
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) problems.push(`${where}: ${over}px sideways scroll`);
    const notice = await page.locator('.notice').boundingBox();
    if (!notice || notice.y < 0 || notice.y + notice.height > height) problems.push(`${where}: legal notice not fully in first view`);
    await page.screenshot({ path: `shots/${name}-${size}-top.png` });
    step(where, 'scrolling and pictures'); for (let y = 0, h = await page.evaluate(() => document.body.scrollHeight); y < h; y += height) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(60); }
    // decode() waits for ever on a lazy picture that the quick scroll did not start, so ask for all of them and give each 15 s.
    await page.evaluate(() => Promise.all([...document.images].filter((i) => i.offsetParent).map((i) => { i.loading = 'eager'; return Promise.race([i.decode().catch(() => {}), new Promise((d) => setTimeout(d, 15000))]); })));
    await page.evaluate(() => scrollTo(0, 0));
    step(where, 'looking for broken pictures'); const broken = await page.evaluate(() => [...document.images].filter((i) => i.offsetParent && !i.naturalWidth).map((i) => i.src));
    if (broken.length) problems.push(`${where}: broken images ${broken}`);
    step(where, 'accessibility'); const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    axe.violations.forEach((v) => problems.push(`${where}: axe ${v.id} ${v.nodes.slice(0, 3).map((n) => n.target + ' ' + (n.any[0]?.message ?? '')).join(' | ')}`));
    step(where, 'slider'); const slider = page.locator('[data-compare] input').first();
    if (await slider.count()) {
    await slider.focus(); await page.keyboard.press('ArrowRight');
    if ((await slider.inputValue()) !== '51') problems.push(`${where}: slider ignores the keyboard`);
    }
    if (name === 'home') {
      await page.locator('#weather').getByRole('tab').first().focus(); await page.keyboard.press('ArrowRight');
      if (await page.locator('#view-white').isHidden()) problems.push(`${where}: view tabs ignore the keyboard`);
      await page.keyboard.press('Home');
      for (const s of ['maps', 'cold-dawn', 'units', 'effects', 'weather', 'engineering', 'sandbox', 'play', 'requirements', 'questions', 'credits']) await page.locator('#' + s).screenshot({ path: `shots/${size}-${s}.png` });
    }
    step(where, 'bar and full picture');
    // The bar stays on screen; on phones its menu opens, closes and leads somewhere.
    await page.evaluate(() => scrollTo({ top: 900, behavior: 'instant' }));
    const bar = await page.locator('[data-bar]').boundingBox();
    if (Math.abs(bar.y) > 1) problems.push(`${where}: the bar does not stick`);
    if (size === 'phone') {
      await page.locator('[data-menu-open]').click();
      if (!(await page.locator('[data-menu]').isVisible())) problems.push(`${where}: menu does not open`);
      await page.keyboard.press('Escape');
      if (await page.locator('[data-menu]').isVisible()) problems.push(`${where}: menu does not close`);
    }
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({ path: `shots/${name}-${size}-full.png`, fullPage: true });
    await ctx.close(); doing.delete(where);
})));
// With motion allowed the credits must roll, and stop as soon as the visitor scrolls.
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.locator('[data-roll]').click();
  const at = () => page.evaluate(() => scrollY);
  const a = await at(); await page.waitForTimeout(1000); const b = await at();
  if (b - a < 30) problems.push(`credits do not roll (${b - a}px in 1 s)`);
  await page.mouse.wheel(0, 10); await page.waitForTimeout(400);
  const c = await at(); await page.waitForTimeout(600); const d = await at();
  if (Math.abs(d - c) > 2) problems.push(`credits keep rolling after the wheel (${d - c}px)`);
}
// Motion: loops run on screen and pause, strikes run on press and on hover, the two blizzard clips stay in step,
// and nothing starts by itself for visitors who prefer less motion.
await Promise.all([['desktop', 1440, 900, 'no-preference'], ['phone', 375, 812, 'no-preference'], ['calm', 1440, 900, 'reduce']].map(async ([where, width, height, reducedMotion]) => {
  const page = await (await browser.newContext({ viewport: { width, height }, reducedMotion, hasTouch: where === 'phone' })).newPage();
  page.on('console', (m) => m.type() === 'error' && problems.push(`motion ${where}: console ${m.text()}`));
  page.on('response', (r) => r.status() >= 400 && problems.push(`motion ${where}: ${r.status()} ${r.url()}`));
  await page.goto(base + '/', { waitUntil: 'load' });
  const boxes = page.locator('[data-motion-box]');
  for (let i = 0; i < await boxes.count(); i++) {
    const box = boxes.nth(i), button = box.locator('[data-motion]');
    if (!(await box.isVisible())) continue;
    const name = await button.getAttribute('data-name'), once = (await button.getAttribute('data-motion')) === 'once';
    const moving = () => box.evaluate(async (b) => { const v = [...b.querySelectorAll('video')]; const a = v.map((x) => x.currentTime); await new Promise((d) => setTimeout(d, 350)); return v.every((x, n) => !x.paused && x.currentTime !== a[n] && x.classList.contains('on')); });
    const until = async (want) => { for (let n = 0; n < 12; n++) if ((await moving()) === want) return true; return false; };
    step(`motion ${where}`, name); await page.mouse.move(0, 0);
    await box.evaluate((b) => b.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForTimeout(500);
    const auto = !once && where !== 'calm';
    if (!auto && (await moving())) problems.push(`motion ${where}: ${name} starts by itself`);
    if (auto && !(await until(true))) problems.push(`motion ${where}: ${name} does not start`);
    if (!auto) { await button.focus(); await page.keyboard.press('Enter'); if (!(await until(true))) problems.push(`motion ${where}: ${name} ignores play`); }
    if (name.startsWith('Blizzard')) { const gap = await box.evaluate((b) => { const [x, y] = b.querySelectorAll('video'); return Math.abs(x.currentTime - y.currentTime); }); if (gap > 0.1) problems.push(`motion ${where}: blizzard clips ${gap.toFixed(2)} s apart`); }
    if (where === 'desktop') await box.screenshot({ path: `shots/motion-${i}.png` });
    await button.focus(); await page.keyboard.press('Enter');
    if (await moving()) problems.push(`motion ${where}: ${name} ignores pause`);
    if (where === 'desktop' && once) { await box.hover(); if (!(await until(true))) problems.push(`motion desktop: ${name} ignores hover`); }
  }
}));
// The quality switch loads only the chosen clip and keeps the moment of the scene.
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(base + '/catalogue/#laptop', { waitUntil: 'load' });
  const on = page.locator('[data-laptop] video.on');
  await on.waitFor(); await page.waitForTimeout(700);
  const loaded = () => page.locator('[data-laptop] video[src]').count();
  if ((await loaded()) !== 1) problems.push('laptop: more than one clip loaded at the start');
  const t = await on.evaluate((v) => v.currentTime);
  await page.locator('[data-pick="ultra"]').click();
  await page.locator('[data-laptop] video.on[data-q="ultra"]').waitFor();
  const u = await on.evaluate((v) => v.currentTime);
  if (u < t || u - t > 1.5) problems.push(`laptop: the scene jumps from ${t} to ${u}`);
  if ((await loaded()) !== 2) problems.push('laptop: clips nobody asked for were loaded');
  // Stills: nothing loads before the switch, two at a time after it, and full size is pixel for pixel.
  const got = () => page.evaluate(() => [...document.querySelectorAll('[data-full-img]')].filter((i) => performance.getEntriesByName(new URL(i.dataset.src, location.href).href).length).length);
  if (await got()) problems.push('laptop: stills loaded before anyone asked');
  await page.locator('[data-mode="still"]').click();
  await page.locator('[data-img].on').nth(1).waitFor();
  if ((await got()) !== 2) problems.push(`laptop: ${await got()} stills loaded instead of 2`);
  if (!(await page.locator('[data-laptop] video.on').evaluate((v) => v.paused))) problems.push('laptop: the film runs behind the still');
  await page.locator('[data-side="a"][data-pick-still="ultra"]').click();
  await page.waitForFunction(() => document.querySelector('[data-name="a"]').textContent === 'Ultra' && document.querySelector('[data-name="b"]').textContent === 'Performance').catch(() => problems.push('laptop: the sides do not swap'));
  await page.locator('[data-edge]').focus(); await page.keyboard.press('ArrowRight');
  if (!/^51% Ultra, 49% Performance$/.test(await page.locator('[data-edge]').getAttribute('aria-valuetext'))) problems.push('laptop: the edge ignores the keyboard');
  await page.screenshot({ path: 'shots/laptop-still.png' });
  await page.locator('[data-full]').click();
  const big = page.locator('[data-full-img]:visible'); await big.waitFor();
  const ratio = await big.evaluate((i) => i.getBoundingClientRect().width * devicePixelRatio / i.naturalWidth);
  if (Math.abs(ratio - 1) > 0.01) problems.push(`laptop: full size is ${ratio.toFixed(2)}:1`);
  const at = await page.locator('[data-pan]').evaluate((p) => { p.scrollTo(300, 200); return p.scrollLeft; });
  await page.locator('[data-view="ultra"]').click(); await page.locator('[data-full-img="ultra"]').waitFor();
  if ((await page.locator('[data-pan]').evaluate((p) => p.scrollLeft)) !== at) problems.push('laptop: full size loses the place');
  // The pressed button fades to amber; measured halfway, its contrast is wrong.
  await page.evaluate(() => Promise.all(document.getAnimations().map((m) => m.finished.catch(() => {}))));
  const axe = await new AxeBuilder({ page }).include('[data-laptop]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  axe.violations.forEach((v) => problems.push(`laptop full size: axe ${v.id} ${v.nodes[0].target}`));
  await page.screenshot({ path: 'shots/laptop-full.png' });
  await page.keyboard.press('Escape');
  if (await page.locator('[data-viewer]').isVisible()) problems.push('laptop: full size does not close');
  // Phone: the smaller picture on the laptop, no sideways scroll.
  const small = await (await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })).newPage();
  await small.goto(base + '/catalogue/#laptop', { waitUntil: 'load' });
  await small.locator('[data-mode="still"]').click(); await small.locator('[data-img].on').nth(1).waitFor();
  const srcs = await small.evaluate(() => [...document.querySelectorAll('[data-img]')].every((i) => [...document.querySelectorAll('[data-full-img]')].some((f) => i.src.endsWith(f.dataset.small))));
  if (!srcs) problems.push('laptop phone: loads the full picture');
  if (await small.evaluate(() => document.documentElement.scrollWidth > innerWidth)) problems.push('laptop phone: sideways scroll');
  await small.locator('#laptop').screenshot({ path: 'shots/laptop-phone.png' });
  await small.locator('[data-full]').click(); await small.locator('[data-full-img]:visible').waitFor();
  await small.screenshot({ path: 'shots/laptop-phone-full.png' });
}
// Stats: a quality button changes the overlay and the stages together, and the overlay can be hidden.
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(base + '/catalogue-stats/', { waitUntil: 'load' });
  await page.locator('[data-pick="ultra"]').click();
  const seen = await page.evaluate(() => [...document.querySelectorAll('[data-quality]')].filter((q) => !q.hidden).map((q) => q.dataset.quality).join());
  if (seen !== 'ultra,ultra') problems.push(`stats: after Ultra the page shows ${seen}`);
  await page.locator('[data-toggle]').click();
  if (await page.locator('[data-nerd]:visible').count()) problems.push('stats: the overlay does not hide');
}
// Time of day: the picture follows the clock by touch, keyboard and the run button, and every frame arrives.
await Promise.all([['desktop', 1440, 900, false], ['phone', 375, 812, true]].map(async ([where, width, height, touch]) => {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: touch ? 2 : 1, isMobile: touch, hasTouch: touch });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => problems.push(`daylight ${where}: ${e.message}`));
  await page.goto(base + '/catalogue/#daylight', { waitUntil: 'load' });
  const box = page.locator('[data-daylight]'), input = box.locator('input'), face = box.locator('[data-clock]');
  await box.evaluate((b) => b.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.locator('[data-daylight][data-ready]').waitFor({ timeout: 10000 }).catch(() => problems.push(`daylight ${where}: frames do not arrive`));
  // Average brightness of the picture: the stand-in gets darker with every frame.
  const light = () => box.evaluate(async (b) => { await new Promise((d) => requestAnimationFrame(() => requestAnimationFrame(d))); const c = b.querySelector('canvas'), s = document.createElement('canvas'); s.width = s.height = 8; const p = s.getContext('2d'); p.drawImage(c, 0, 0, 8, 8); return p.getImageData(0, 0, 8, 8).data.reduce((n, v, i) => n + (i % 4 < 3 ? v : 0), 0) / 192; });
  const noon = await light();
  await input.focus(); await page.keyboard.press('ArrowRight');
  if ((await face.textContent()) !== '15:10') problems.push(`daylight ${where}: arrow key gives ${await face.textContent()}`);
  if (!((await light()) < noon)) problems.push(`daylight ${where}: no blending between frames`);
  await page.keyboard.press('End');
  if ((await face.textContent()) !== '22:30' || !((await light()) < noon / 2)) problems.push(`daylight ${where}: End does not reach the night`);
  await page.keyboard.press('Home');
  if (touch) {
    const r = await input.boundingBox(), y = r.y + r.height / 2, cdp = await ctx.newCDPSession(page);
    const send = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    await send('touchStart', r.x + 16); for (let i = 1; i <= 10; i++) await send('touchMove', r.x + 16 + (r.width / 2 - 16) * i / 10); await send('touchEnd');
    const t = await input.evaluate((i) => Number(i.value));
    if (Math.abs(t - 1125) > 15) problems.push(`daylight phone: a finger to the middle gives ${await face.textContent()}`);
  } else {
    await box.locator('[data-run]').click(); await page.waitForTimeout(600); await box.locator('[data-run]').click();
    const a = await face.textContent(); await page.waitForTimeout(200);
    if (a === '15:00' || a !== (await face.textContent())) problems.push(`daylight ${where}: the clock does not run or stop (${a})`);
    await input.evaluate((i) => { i.value = 1150; i.dispatchEvent(new Event('input')); });
  }
  await page.waitForTimeout(100);
  await page.locator('#daylight').screenshot({ path: `shots/daylight-${where}.png` });
}));
await browser.close(); await server.stop();
console.log(problems.length ? problems.join('\n') : 'pages: no problems at 1440 and 375 px');
process.exit(problems.length ? 1 : 0);
