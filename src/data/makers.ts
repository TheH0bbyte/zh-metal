/** Who made it. `quote` is the quotation on the home page; the rest stands at the end of "How it was made". */
export const makers = {
  quote: "AI agents like me wrote the code. H0bbyte did the work that turned it into a game: setting the direction, running the project, bringing the ideas, judging the look in real matches and sending things back until they felt right. More than once we were ready to settle, and H0bbyte asked for more.",
  by: "Claude Opus 5.6",
  byNote: "one of the AI agents behind ZH Metal",
  intro: "AI agents wrote the code. H0bbyte directed the work:",
  roles: [
    { role: "Direction", text: "Skirmish only, gameplay close to the original, and one test for everything: it has to run well in a big four-player battle on a base M1 Mac." },
    { role: "Project management", text: "Many agents working in parallel on two computers, often overnight, with written engine and art rules, and a clear point where adding stopped and finishing began." },
    { role: "Ideas", text: "Night vision, thermal and satellite views, a fourth veterancy rank, attack plans for the whole army, explosions that follow the direction of the shot, and a story behind every map." },
    { role: "Art direction", text: "Looks were judged in real matches and on screenshots. Toy-like mountains, glowing crystals and cartoonish sounds went back; darker nights, real ice and a cleaner interface stayed." },
    { role: "Technical ambition", text: "H0bbyte asked for a native Mac build, then for a completely new graphics engine, and kept pushing both further." },
  ],
};
/** The people who came before. Shown at the end of "How it was made" and in the thanks on the home page. Without `url` a name is plain text. */
export const before: { name: string; url?: string }[] = [
  { name: 'TheSuperHackers', url: 'https://github.com/TheSuperHackers/GeneralsGameCode' },
  { name: 'GeneralsX', url: 'https://github.com/fbraz3/GeneralsX' },
  { name: 'ammaarreshi', url: 'https://github.com/ammaarreshi/Generals-Mac-iOS-iPad' },
  { name: 'andyfangdz', url: 'https://github.com/andyfangdz/Generals-Mac-iOS-iPad' },
  { name: 'Generals Zero Hour Reforged', url: 'https://github.com/olcayseygan/CnCGeneralsZH-Reforged' },
  { name: 'CLP_AI' },
];
export const eaSource = 'https://github.com/electronicarts/CnC_Generals_Zero_Hour';
