// Draws the 1200x630 picture that X and forums show next to a link. Usage: node scripts/make-card.mjs (needs Chrome)
import fs from 'node:fs';
import { chromium } from 'playwright';
const data = (f, t) => `data:${t};base64,${fs.readFileSync(f).toString('base64')}`;
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>@font-face{font-family:A;src:url(${data('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2', 'font/woff2')});font-weight:100 900;font-stretch:62% 125%}
body{margin:0;width:1200px;height:630px;position:relative;overflow:hidden;background:#0c100f;font-family:A;color:#eceae3}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
.shade{position:absolute;inset:0;background:linear-gradient(transparent 20%,#0c100fd9 88%)}
.in{position:absolute;left:70px;right:70px;bottom:64px}.in img{width:100%;display:block}
p{margin:26px 0 0;font-size:41px;font-weight:600;line-height:1.2;text-align:center}</style>
<img class="bg" src="${data('src/assets/final/hero-wells.jpg', 'image/jpeg')}"><div class="shade"></div>
<div class="in"><img src="${data('src/assets/logo.png', 'image/png')}"><p>A mod for Command &amp; Conquer Generals Zero Hour</p></div>`);
await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
await page.screenshot({ path: 'public/card.jpg', type: 'jpeg', quality: 86 });
await browser.close();
