# ZH Metal: website

Static site made with Astro. English, no CMS, no trackers, no outside requests.

ZH Metal is a free, non-commercial fan project for Command & Conquer: Generals – Zero Hour.
EA has not endorsed and does not support this product. Not affiliated with Electronic Arts.

## Run

    npm install
    npm run dev      # local preview while editing
    npm run check    # build and browser checks, needs Chrome; screenshots land in shots/

`sh scripts/publish.sh` builds the site and puts it on the `gh-pages` branch, which GitHub Pages serves.

## Where things are

- `site.config.mjs`: the site's address. Change it here, and only here, to move to an own domain.
- `src/data/media.ts`: every picture with its description. Pictures are in `src/assets/final/`, clips in `public/media/`.
- `src/data/credits.ts`: the list of changes. `src/data/performance.ts`: every speed figure.
- `src/data/history.json`: steps for "How it was made", oldest first. Add a line to add a step; `version` groups the steps.

      { "version": "1.0", "date": "2026-12-30", "title": "…", "text": "…",
        "files": [{ "file": "name.webp", "alt": "…", "caption": "…", "pair": "before" }] }

  `pair` ("before", "after") puts two pictures side by side. A film also has `poster`, `width` and `height`.
  Pictures and posters go to `src/assets/history/`, films to `public/media/history/`.
- `src/data/contact.ts`: the X account for testers.
- `scripts/make-logo.py` draws the sign, `scripts/make-card.mjs` the picture shown next to shared links.
- `src/data/roadmap.json`: `next` and `planned`, each a list of `{ "title": "…", "text": "…" }`. The page appears with the first entry.

## Look: the game's own interface

- All colours, type and spacing are in `src/styles/tokens.css`; the shared parts `zh-panel`, `zh-btn`, `zh-tile`, `zh-ruler` are in `base.css`. `CATALOGUE=1 npm run build` shows every part on `/catalogue/`.
- Panels are see-through navy with a thin blue line and two bright corners, top left and bottom right. A panel inside a panel has no corners.
- Amber means the one main action or the chosen thing. Green means ready, sea green is for sensors. Nothing else gets a colour.
- Labels are condensed capitals, sentences are plain Barlow. Square corners everywhere, apart from the laptop.
- Icons are our own, in `src/components/Icon.astro`. No EA art, faction emblems or eagle in the interface.
- `src/data/nav.ts` is the menu, with one shortcut letter for each entry.
- The note about the slow radar picture (`Sensor.astro`) goes only with SAR radar.
- `src/data/stats.json` is the page "Stats for nerds", in the shape of `stats.stand-in.json`. `"ready": true` puts it on the site. Measured numbers only; leave out what was not measured. Pictures of the layers go to `src/assets/layers/`.
- `src/data/daylight.ts` has the hours of the time-of-day section, its frames go to `src/assets/daylight/`.
- `src/data/performance.ts` has the clips and the stills (PNG, never recompressed) for the laptop, `src/data/sandbox.ts` the film and pictures of the sandbox, `src/data/makers.ts` who made it.

## Rules for content

- Only what is in the game. Skirmish only.
- The EA notice stays at the top of every page and the trademark line in the footer. No EA or C&C logos, box art or game font.
- "Before (enhancements off)" means the original maps and models drawn by our program.
- Music in the film: "Death and Axes" by Kevin MacLeod (incompetech.com), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The credit stays next to the film.
