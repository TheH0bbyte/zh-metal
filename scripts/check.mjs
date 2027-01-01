// Full check: build with the parts catalogue, browser checks, then the clean build and a look at what it would publish.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { base } from '../site.config.mjs';
const run = (args, env = {}) => execFileSync(process.execPath, args, { stdio: 'inherit', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', ...env } });
const astro = 'node_modules/astro/bin/astro.mjs';
if (fs.existsSync('docs/check-credits.mjs')) run(['docs/check-credits.mjs']);
run([astro, 'build', '--silent'], { CATALOGUE: '1' });
run(['scripts/check-pages.mjs']);
run([astro, 'build', '--silent']);
const files = fs.readdirSync('dist', { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => path.join(f.parentPath, f.name));
const size = (f) => fs.statSync(f).size, total = files.reduce((n, f) => n + size(f), 0), problems = [];
const root = base.replace(/\/$/, '');
for (const f of files.filter((f) => /\.(html|css)$/.test(f))) {
  const text = fs.readFileSync(f, 'utf8');
  const links = [...text.matchAll(/(?:href|src|poster|data-clip)="(\/[^"]*)"|url\(["']?(\/[^"')]*)/g)].map((m) => m[1] ?? m[2]).concat([...text.matchAll(/srcset="([^"]*)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0])));
  for (const l of new Set(links)) {
    const p = l.split('#')[0];
    if (!p.startsWith(root + '/')) problems.push(`${f}: ${l} is outside ${root}/`);
    else { const t = path.join('dist', p.slice(root.length)); if (!fs.existsSync(t) || (fs.statSync(t).isDirectory() && !fs.existsSync(path.join(t, 'index.html')))) problems.push(`${f}: ${l} is missing`); }
  }
}
for (const f of files.filter((f) => f.endsWith('.html'))) if (/stand-in/i.test(fs.readFileSync(f, 'utf8'))) problems.push(`${f}: stand-in material must not be published`);
for (const f of files) if (size(f) > 50e6) problems.push(`${f}: over 50 MB`);
if (total > 900e6) problems.push('over 900 MB, GitHub Pages allows 1 GB');
console.log(problems.length ? problems.join('\n') : `dist: ${files.length} files, ${(total / 1e6).toFixed(0)} MB, every address under ${root}/ exists`);
process.exit(problems.length ? 1 : 0);
