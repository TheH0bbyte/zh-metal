// Two 16:9 pictures for social posts, built from the original stills. Usage: node scripts/social.mjs <folder with the stills>
import { chromium } from 'playwright';
import fs from 'node:fs';
const Z = process.argv[2];
const img = (n) => `data:image/png;base64,${fs.readFileSync(`${Z}/${n}.png`).toString('base64')}`;
const dir = 'node_modules/@fontsource-variable/archivo/files/';
const font = fs.readFileSync(dir + 'archivo-latin-standard-normal.woff2').toString('base64');
const W = 1600, H = 900, B = 128, P = H - B;
// panels are slices of one camera frame, or with `same` the same crop of it repeated
const page1 = { out: 'x-1-blizzard', title: 'Blinded by the blizzard? Switch to radar.', scale: 1.0, x: 0, y: -74,
  panels: [['F1_blizzard_eye_10', 'By eye'], ['F1_blizzard_sar_10', 'SAR radar']] };
const page2 = { out: 'x-2-views', title: 'One battlefield, three ways to see it.', scale: 0.95, same: true, x: -462, y: -72,
  panels: [['F7_thermal_40', 'Colour thermal'], ['F5_sat_radar_40', 'SAR radar'], ['F6_radio_40', 'Radio watch']] };
const html = (p) => { const w = W / p.panels.length; return `<!doctype html><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;background:#0c100f;color:#eceae3;font-family:A;overflow:hidden}
.p{position:absolute;top:0;height:${P}px;width:${w}px;overflow:hidden}.p img{position:absolute;width:${W * p.scale}px;top:${p.y}px}
.p+.p{border-left:3px solid #eceae3}.t{position:absolute;left:24px;bottom:20px;background:#0c100f;padding:9px 14px;font-size:24px;font-weight:600;border-radius:2px}
.b{position:absolute;left:0;right:0;bottom:0;height:${B}px;padding:0 32px;display:flex;align-items:center;justify-content:space-between;gap:40px}
h1{font-size:40px;font-weight:700;font-stretch:118%;letter-spacing:-.015em;line-height:1.1;white-space:nowrap}
.l{font-size:17px;line-height:1.4;color:#b3b6ae;text-align:right}.l b{color:#eceae3;font-weight:650}</style>
${p.panels.map(([n, t], i) => `<div class="p" style="left:${i * w}px"><img style="left:${p.x - (p.same ? 0 : i * w) - (i ? 3 : 0)}px" src="${img(n)}"><span class="t">${t}</span></div>`).join('')}
<div class="b"><h1>${p.title}</h1><p class="l"><b>ZH Metal</b>, captured in-game. Free, non-commercial fan project.<br>Not affiliated with or endorsed by Electronic Arts.</p></div>`; };
const browser = await chromium.launch({ channel: 'chrome' });
fs.mkdirSync('social', { recursive: true });
await Promise.all([page1, page2].map(async (p) => {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1.6 });
  await page.setContent(html(p)); await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
  await page.screenshot({ path: `social/${p.out}.jpg`, type: 'jpeg', quality: 93 });
}));
await browser.close();
