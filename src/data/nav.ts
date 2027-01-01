import type { IconName } from '../components/Icon.astro';
import { url, extraPages } from '../lib/url';
/** The bar at the top, on every page. `key` is the letter that opens it; letters must not repeat. */
export interface Entry { href: string; label: string; icon: IconName; key: string }
export const sections: Entry[] = [
  { href: url('#maps'), label: 'Maps', icon: 'maps', key: 'm' },
  { href: url('#cold-dawn'), label: 'Cold Dawn', icon: 'cold', key: 'c' },
  { href: url('#units'), label: 'Units', icon: 'units', key: 'u' },
  { href: url('#effects'), label: 'Effects', icon: 'effects', key: 'e' },
  { href: url('#weather'), label: 'Weather', icon: 'weather', key: 'w' },
  { href: url('#engineering'), label: 'Speed', icon: 'speed', key: 's' },
  { href: url('#sandbox'), label: 'Sandbox', icon: 'sandbox', key: 'b' },
  { href: url('#play'), label: 'Features', icon: 'play', key: 'f' },
];
const looks: Record<string, [IconName, string]> = { 'How it was made': ['made', 'h'], Roadmap: ['roadmap', 'r'], 'Stats for nerds': ['stats', 'n'] };
export const pages: Entry[] = extraPages.map(([href, label]) => ({ href, label, icon: looks[label][0], key: looks[label][1] }));
export const test: Entry = { href: url('#test'), label: 'Test it', icon: 'test', key: 't' };
/** Only in the phone menu. */
export const first: Entry[] = [
  { href: url(), label: 'Start', icon: 'home', key: '' },
  { href: url('#film'), label: 'Film', icon: 'film', key: '' },
];
export const needs: Entry = { href: url('#requirements'), label: 'Your Mac', icon: 'chip', key: '' };
export const credits: Entry = { href: url('#credits'), label: 'Credits', icon: 'credits', key: 'd' };
