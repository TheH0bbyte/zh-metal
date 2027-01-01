/**
 * Every speed figure on the site lives here. Change them only from a measurement report.
 * Flight: fixed 90 s Defcon 6 scene, automatic quality control off, M1 with 8 GB.
 */
export const machine = 'a Mac with M1 and 8 GB';
export const flight = [
  { quality: 'Ultra', calm: 22, battle: 14 },
  { quality: 'Quality', calm: 26, battle: 16 },
  { quality: 'Performance', calm: 38, battle: 24 },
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
  { key: 'performance', name: 'Performance', note: 'The lightest setting.' },
  { key: 'quality', name: 'Quality', note: 'The setting in the middle.' },
  { key: 'ultra', name: 'Ultra', note: 'The heaviest setting for playing.' },
  { key: 'cinema', name: 'Cinema', note: 'For films and pictures, not for playing.' },
];
/** Set to true only when the machine in the caption is confirmed. */
export const laptopConfirmed = false;
