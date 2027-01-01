/**
 * Every speed figure on the site lives here. Change them only from a measurement report.
 * Flight: fixed 90 s Defcon 6 scene, automatic quality control off, M1 with 8 GB.
 * Same run as src/data/stats.json, 2 January 2027: calm is its part "Base", battle its part "Night". Change both together.
 */
export const machine = 'a Mac with M1 and 8 GB';
export const flight = [
  { quality: 'Cinema', calm: 17, battle: 12 },
  { quality: 'Ultra', calm: 21, battle: 15 },
  { quality: 'Quality', calm: 26, battle: 17 },
  { quality: 'Performance', calm: 42, battle: 25 },
];
export const results = [
  { name: 'An ordinary saved battle', value: 'about 55 fps' },
  { name: 'Loading a saved game on Defcon 6', value: '21–25 s, now 10–11 s' },
  { name: 'Thermal and radio views', value: 'about a third faster' },
  { name: 'Stutters', value: 'the three largest are gone' },
];
/**
 * The laptop in the speed section. All clips must show the same scene, start at the same frame and have the same length.
 * Put clips in public/media/quality/ and give their names here, e.g. clip: 'performance.mp4'.
 * Stills: the same frame as a PNG straight from the game, all of one size, in src/assets/quality/, e.g. still: 'quality/performance.png'.
 * With two or more clips the quality switch appears, with two or more stills the comparison, with both the Film / Still switch.
 * Without them the page shows one picture. `fps` is measured live, not taken from the clip.
 */
export interface Quality { key: string; name: string; note: string; clip?: string; still?: string; fps?: string }
export const qualities: Quality[] = [
  { key: 'performance', name: 'Performance', note: 'The lightest setting: a softer picture, with the fewest stones and the least grass and debris.', clip: 'performance.mp4', still: 'quality/performance.png', fps: '33 fps' },
  { key: 'quality', name: 'Quality', note: 'A sharper picture and the first loose stones on the ground.', clip: 'quality.mp4', still: 'quality/quality.png', fps: '19–20 fps' },
  { key: 'ultra', name: 'Ultra', note: 'The heaviest setting for playing: more stones, grass and debris.', clip: 'ultra.mp4', still: 'quality/ultra.png', fps: '17–18 fps' },
  { key: 'cinema', name: 'Cinema', note: 'For films and pictures, not for playing.', clip: 'cinema.mp4', still: 'quality/cinema.png', fps: '16 fps' },
];
/** Set to true only when the machine in the caption is confirmed. */
export const laptopConfirmed = true;
