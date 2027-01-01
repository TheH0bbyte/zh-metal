import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import { origin, base } from './site.config.mjs';

const json = (name) => JSON.parse(fs.readFileSync(new URL(`./src/data/${name}.json`, import.meta.url), 'utf8'));
const roadmap = json('roadmap');

// Pages that appear only when there is something to show on them. The parts catalogue is for working on the site.
const optionalPages = {
  name: 'optional-pages',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      if (json('history').length) injectRoute({ pattern: '/how-it-was-made', entrypoint: './src/views/History.astro' });
      if (roadmap.next.length || roadmap.planned.length) injectRoute({ pattern: '/roadmap', entrypoint: './src/views/Roadmap.astro' });
      if (json('stats').ready) injectRoute({ pattern: '/stats-for-nerds', entrypoint: './src/views/Stats.astro' });
      if (process.env.CATALOGUE) {
        injectRoute({ pattern: '/catalogue', entrypoint: './src/views/Catalogue.astro' });
        injectRoute({ pattern: '/catalogue-stats', entrypoint: './src/views/StatsStandIn.astro' });
      }
    },
  },
};

// Static output, no adapters, no remote images.
export default defineConfig({ site: origin, base, integrations: [optionalPages], devToolbar: { enabled: false } });
