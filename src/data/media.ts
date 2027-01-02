import type { ImageMetadata } from 'astro';

/** Every picture on the site goes through this list. Both halves of a pair share the camera, the frame and the crop. */
export interface Media {
  file: string;
  /** name of the capture the crop was made from */
  source: string;
  alt: string;
}

const still = (file: string, source: string, alt: string): Media => ({ file: `final/${file}.jpg`, source, alt });

export const media = {
  'defcon-before': still('defcon-before', 'B1_defcon_old_40.png', 'A USA base by day on the original Defcon 6: open grass with patches of red earth and a few trees.'),
  'defcon-after': still('defcon-after', 'B1_defcon_new_40.png', 'The same base at night in ZH Metal: lamps, lit windows and searchlights in a clearing walled in by dark forest.'),
  'desert-before': still('desert-before', 'B2_desert_old_10.png', 'The original Tournament Desert by day: two dirt roads cross between a handful of buildings on empty sand.'),
  'desert-after': still('desert-after', 'B2_desert_new_10.png', 'The same crossroads at night in ZH Metal: a dark ruined town, a highway lined with wrecks, burning wells on the horizon.'),
  'alpine-before': still('alpine-before', 'B3_alpine_old_40.png', 'The original Alpine Assault town: a dozen houses around a crossroads beside a grey rock.'),
  'alpine-after': still('alpine-after', 'B3_alpine_new_40.png', 'The same crossroads at dusk in ZH Metal: streets of tiled houses, parked cars, freight sheds and autumn woods.'),
  'usa-vehicles-before': still('usa-vehicles-before', 'D1b_usa_vehicles_old_40.png', 'USA vehicles with the original models, parked on open desert.'),
  'usa-vehicles-after': still('usa-vehicles-after', 'D1b_usa_vehicles_new_40.png', 'The same USA vehicles in the same places with the new models, on dry grass.'),
  'china-vehicles-before': still('china-vehicles-before', 'D2b_china_vehicles_old_40.png', 'Chinese vehicles with the original models, the Overlord in front.'),
  'china-vehicles-after': still('china-vehicles-after', 'D2b_china_vehicles_new_40.png', 'The same Chinese vehicles with the new models, the Overlord in front.'),
  'gla-vehicles-before': still('gla-vehicles-before', 'D3b_gla_vehicles_old_40.png', 'GLA vehicles with the original models, from combat cycle to SCUD launcher.'),
  'gla-vehicles-after': still('gla-vehicles-after', 'D3b_gla_vehicles_new_40.png', 'The same GLA vehicles with the new models.'),
  'usa-base-before': still('usa-base-before', 'D4_usa_buildings_old_10.png', 'A USA base with the original buildings.'),
  'usa-base-after': still('usa-base-after', 'D4b_usa_buildings_new_10.png', 'The same USA base with the new buildings.'),
  'china-base-before': still('china-base-before', 'D5_china_buildings_old_10.png', 'A Chinese base with the original buildings.'),
  'china-base-after': still('china-base-after', 'D5b_china_buildings_new_10.png', 'The same Chinese base with the new buildings, steam rising from the power plant.'),
  'gla-base-before': still('gla-base-before', 'D6_gla_buildings_old_10.png', 'A GLA base with the original buildings.'),
  'gla-base-after': still('gla-base-after', 'D6b_gla_buildings_new_10.png', 'The same GLA base with the new buildings.'),
  'cc-usa-before': still('cc-usa-before', 'D7_cc_usa_old_10.png', 'The original USA Command Center.'),
  'cc-usa-after': still('cc-usa-after', 'D7b_cc_usa_new_10.png', 'The new USA Command Center with a ribbed metal roof and a radar dish.'),
  'cc-china-before': still('cc-china-before', 'D8_cc_china_old_10.png', 'The original Chinese Command Center.'),
  'cc-china-after': still('cc-china-after', 'D8b_cc_china_new_10.png', 'The new Chinese Command Center, a tiled pagoda inside a walled yard.'),
  'cc-gla-before': still('cc-gla-before', 'D9_cc_gla_old_10.png', 'The original GLA Command Center, a yellow dome between four towers.'),
  'cc-gla-after': still('cc-gla-after', 'D9b_cc_gla_new_10.png', 'The new GLA Command Center with brick walls, battlements and a metal dome.'),
  'fx-cannon': still('fx-cannon', 'E2_cannon_10.png', 'A Particle Cannon beam comes down on a base at night, blue rings spreading over the ground.'),
  'fx-nuke': still('fx-nuke', 'E1c_nuke_night_40.png', 'A nuclear blast at night fills a whole base with fire inside a ring of dark forest.'),
  'fx-scud': still('fx-scud', 'E3_scud_95.png', 'SCUD missiles burst over a base at night, green gas glowing in the smoke.'),
  'fx-moab': still('fx-moab', 'E7_moab_10.png', 'A MOAB strike by day: dust clouds around the buildings and a row of burning vehicles.'),
  'fx-spectre': still('fx-spectre', 'E5_spectre_40.png', 'A Spectre gunship circles a torn-up field by day, shells bursting among the tanks below.'),
  'fx-artillery': still('fx-artillery', 'E6_artillery_40.png', 'Shells streak down on a base at night and burst among parked tanks.'),
  'cold-battle': still('cold-battle', 'C2_snow_40.png', 'A tank battle among the huts of a polar station on moonlit snow, an ice chasm behind.'),
  'quality-scene': still('quality-scene', 'loop-performance.mp4, first frame', 'A USA base in a forest clearing by day, tanks and trucks parked in a row, seen from the air.'),
  'sandbox-film': still('sandbox-film', 'sandbox.mp4', 'The Sandbox at dusk: a small USA base, two rows of tanks and the panel for placing units, time and weather.'),
  'sandbox-place': still('sandbox-place', 'sandbox-place-units.png', 'The Sandbox at noon: four Paladins face three Overlords, the panel shows the vehicles of China.'),
  'sandbox-rain': still('sandbox-rain', 'sandbox-night-rain.png', 'The same scene at midnight in the rain, with searchlights and headlights on.'),
  'sandbox-photo': still('sandbox-photo', 'sandbox-photo-mode.png', 'A USA base at night from close to the ground: a control tower with lit windows, radar dishes, soldiers and tanks.'),
  'defcon-night': still('defcon-night', 'A1_defcon_night_40.png', 'Defcon 6 on a rainy night: an airfield under lamps, a searchlight, red alarm lights in the forest.'),
  'defcon-alarm': still('defcon-alarm', 'E1c_nuke_night_10.png', 'A base on Defcon 6 bathed in red alarm light while searchlights sweep the forest.'),
  'hero-wells': still('hero-wells', 'B4_wells_night_40.png', 'Tournament Desert at night: oil wells burn in the dark and light the sand around a ruined town.'),
  'alpine-night': still('alpine-night', 'B5_alpine_night_40.png', 'The Alpine town at night, street lamps and windows lit along its crossing streets.'),
  'desert-day': still('desert-day', 'B6_wrecks_day_40.png', 'Tournament Desert by day: a ruined town on both sides of the highway.'),
  'desert-road': still('desert-road', 'B6_wrecks_day_40.png', 'Burnt-out trucks and cars piled along the highway between palms and ruined houses.'),
  'cold-crater': still('cold-crater', 'C1b_crater_40.png', 'The Cold Dawn crater at night: satellite wreckage glowing red under floodlights.'),
  'cold-debris': still('cold-debris', 'C4_satellite.mp4', 'A burning piece of satellite debris falls towards the snow beside a polar station.'),
  'vis-night': still('vis-night', 'F3_night_nv_40.png', 'Green night-vision picture of a base, searchlight beams washing over the buildings.'),
  'vis-thermal': still('vis-thermal', 'F7_thermal_40.png', 'Colour thermal picture: orange vehicles and yellow infantry on a purple ground.'),
  'vis-white': still('vis-white', 'F4_drone_thermal_40.png', 'White-hot thermal picture from a drone: pale vehicles and infantry on black.'),
  'vis-sar': still('vis-sar', 'F5_sat_radar_40.png', 'Grey radar picture of a battle: vehicles and gun positions shine white.'),
  'vis-radio': still('vis-radio', 'F6_radio_40.png', 'Radio watch: amber and blue-green points mark transmitting units and buildings.'),
  'film-poster': still('film-poster', 'zh-metal-film-v4-youtube.mp4', 'Title frame of the film: a SCUD storm hits a base on Defcon 6 at night.'),
  'blizzard-eye': still('blizzard-eye', 'F1_blizzard_eye_10.png', 'A tank battle on Cold Dawn in a blizzard: blowing snow hides almost everything except fires and lamps.'),
  'blizzard-sar': still('blizzard-sar', 'F1_blizzard_sar_10.png', 'The same moment on SAR radar: every tank stands out bright white on dark ground.'),
} satisfies Record<string, Media>;

export type MediaId = keyof typeof media;

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{jpg,png,webp}', { eager: true });

/** A picture by its path in src/assets/, for the ones that are not in the list above. */
export function asset(path: string): ImageMetadata {
  const hit = files[`../assets/${path}`];
  if (!hit) throw new Error(`Missing picture src/assets/${path}`);
  return hit.default;
}

export function image(id: MediaId): ImageMetadata {
  const hit = files[`../assets/${media[id].file}`];
  if (!hit) throw new Error(`Missing file for media "${id}": ${media[id].file}`);
  return hit.default;
}
