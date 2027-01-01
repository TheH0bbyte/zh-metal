import type { ImageMetadata } from 'astro';
/**
 * The time-of-day section. Put the frames in src/assets/daylight/, named in order (01.png, 02.png, ...), all of one size
 * and taken at even steps of game time with a camera that does not move. They are counted by themselves.
 * Then set the time of the first and the last frame. Without frames the section is not on the page.
 */
export const daylight = {
  start: '14:00',
  end: '22:00',
  alt: 'The railway town on Alpine Assault, seen from a still camera, in the afternoon light.',
};
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/daylight/*.{jpg,png,webp}', { eager: true });
export const daylightFrames = Object.entries(files).sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true })).map(([, m]) => m.default);
if (daylightFrames.length && daylight.start === daylight.end) throw new Error('src/data/daylight.ts: set the time of the first and the last frame');
