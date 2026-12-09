/**
 * StudySignal render prep.
 *
 * Reads the concept renders from ../study signal/renders and writes WebP into
 * public/projects/study-signal/. Originals are never modified.
 *
 *   node scripts/prep-study-signal.mjs
 *
 * Only the renders the case study uses are listed; discarded takes (hands,
 * earlier versions) stay out of public/ by not being named here.
 */
import { mkdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = resolve(here, "..", "..", "study signal", "renders");
const OUT = resolve(here, "..", "public", "projects", "study-signal");

/** source name (without StudySignal_ and .png) → output name */
const STILLS = {
  hero_v1: "hero",
  rear_v1: "rear",
  macro_v1: "macro",
  mode_focus_v2: "mode-focus",
  mode_collaborate_v2: "mode-collaborate",
  mode_break_v2: "mode-break",
  mode_overtime_v2: "mode-overtime",
  dark_off_v1: "dark-off",
  dark_green_v1: "dark-green",
  dark_blue_v1: "dark-blue",
  dark_checkin_v2: "dark-checkin",
  dark_focus_end_v1: "dark-focus-end",
  dark_break_start_v1: "dark-break-start",
  dark_break_end_v1: "dark-break-end",
  dark_overtime_v1: "dark-overtime",
};

await mkdir(OUT, { recursive: true });
for (const [from, to] of Object.entries(STILLS)) {
  const info = await sharp(join(SOURCE, `StudySignal_${from}.png`))
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(join(OUT, `${to}.webp`));
  console.log(`${from} → ${to}.webp (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB)`);
}
