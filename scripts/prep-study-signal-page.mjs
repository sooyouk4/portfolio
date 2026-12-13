/**
 * StudySignal, the renders made for the case study page.
 *
 * Reads ../study signal/renders/page (and the product film beside it) and
 * writes WebP and MP4 into public/projects/study-signal/ under the tent-*
 * names the page already uses. Originals are never modified. Film posters
 * come from frames extracted beforehand; pass the folder that holds
 * <clip>-0.png and <clip>-1.png (first and last frame) and film-poster.png:
 *
 *   node scripts/prep-study-signal-page.mjs /path/to/frames
 */
import { copyFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const RENDERS = resolve(here, "..", "..", "study signal", "renders");
const SOURCE = join(RENDERS, "page");
const OUT = resolve(here, "..", "public", "projects", "study-signal");
const FRAMES = process.argv[2];

const webp = (img, to) =>
  img.webp({ quality: 84, effort: 5 }).toFile(join(OUT, `${to}.webp`)).then((i) =>
    console.log(`${to}.webp ${i.width}×${i.height} ${Math.round(i.size / 1024)} KB`));

/** Stills, halved from 3840 wide. */
const STILLS = {
  "02_main": "tent-light-focus",
  "03_tile_lightkey": "tent-key",
  "04_tile_twosided": "tent-side",
  "05_tile_speaker": "tent-speaker",
  "06_mode_focus": "tent-mode-focus",
  "06_mode_collaborate": "tent-mode-collaborate",
  "06_mode_break": "tent-mode-break",
  "08_session_checkin": "tent-tag",
  "08_session_break": "tent-break",
  "09_refocus_focus": "tent-focus",
  "09_refocus_overtime": "tent-overtime",
  "10_cover": "tent-cover",
};
for (const [from, to] of Object.entries(STILLS)) {
  await webp(sharp(join(SOURCE, `${from}.png`)).resize({ width: 1920 }), to);
}

/** Clips, copied as they are, with a poster (first frame) and an end still. */
const CLIPS = {
  "01_hero": "tent-reveal",
  "08_session_start": "tent-checkin",
  "08_session_overtime": "tent-overtime",
};
for (const [from, to] of Object.entries(CLIPS)) {
  await copyFile(join(SOURCE, `${from}.mp4`), join(OUT, `${to}.mp4`));
  if (!FRAMES) continue;
  await webp(sharp(join(FRAMES, `${from}-0.png`)), `${to}-poster`);
  await webp(sharp(join(FRAMES, `${from}-1.png`)), `${to}-end`);
}

/** The product film. */
await copyFile(join(RENDERS, "StudySignal_brandfilm_v17.mp4"), join(OUT, "tent-film.mp4"));
if (FRAMES) await webp(sharp(join(FRAMES, "film-poster.png")), "tent-film-poster");
