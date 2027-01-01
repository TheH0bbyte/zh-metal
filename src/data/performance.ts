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
