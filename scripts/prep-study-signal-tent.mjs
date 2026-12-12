/**
 * StudySignal, second design (the wedge modeled in Fusion, rendered in Blender).
 *
 * Reads ../study signal/renders and writes WebP and MP4 into
 * public/projects/study-signal/ under tent-* names. Originals are never
 * modified. Film posters come from frames extracted beforehand; pass the
 * folder that holds <film>-start.png and <film>-end.png:
 *
 *   node scripts/prep-study-signal-tent.mjs /path/to/frames
 */
import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = resolve(here, "..", "..", "study signal", "renders");
const OUT = resolve(here, "..", "public", "projects", "study-signal");
const FRAMES = process.argv[2];

const webp = (img, to) =>
  img.webp({ quality: 84, effort: 5 }).toFile(join(OUT, `${to}.webp`)).then((i) =>
    console.log(`${to}.webp ${i.width}×${i.height} ${Math.round(i.size / 1024)} KB`));

await mkdir(OUT, { recursive: true });

/** 1600×900 stills, as rendered. */
const STILLS = {
  "tent_glow_v3/dark_hero_focus_silver": "tent-focus",
  "tent_glow_v3/dark_hero_overtime_graphite": "tent-overtime",
  "tent_glow_v3/dark_back_brk_silver": "tent-break",
  "tent_glow_v3/dark_top_focus_silver": "tent-top",
  "tent_glow_v3/light_hero_focus_silver": "tent-light-focus",
  "tent_glow_v3/light_back_collaborate_silver": "tent-light-collaborate",
  "mode_switch_v1/f1": "tent-mode-focus",
  "mode_switch_v1/f3": "tent-mode-collaborate",
  "mode_switch_v1/f4": "tent-mode-break",
};
for (const [from, to] of Object.entries(STILLS)) await webp(sharp(join(SOURCE, `${from}.png`)), to);

/** The render half of the three feature slides, cut to 3:2. [slide, top, name] */
for (const [n, top, to] of [["01", 300, "tent-key"], ["02", 380, "tent-side"], ["03", 500, "tent-speaker"]]) {
  await webp(
    sharp(join(SOURCE, `StudySignal_feature_${n}.png`))
      .extract({ left: 1600, top, width: 2240, height: 1493 })
      .resize({ width: 1920 }),
    to,
  );
}

/** Films, copied as they are, with a poster (first frame) and an end still. */
for (const film of ["reveal", "checkin", "overtime", "switch"]) {
  await copyFile(join(SOURCE, "film_tent", `tent_${film}.mp4`), join(OUT, `tent-${film}.mp4`));
  if (!FRAMES) continue;
  await webp(sharp(join(FRAMES, `${film}-start.png`)), `tent-${film}-poster`);
  await webp(sharp(join(FRAMES, `${film}-end.png`)), `tent-${film}-end`);
}

/** The card cover: the end of the reveal, cut to the cover's 16:11. */
if (FRAMES) {
  await webp(sharp(join(FRAMES, "reveal-end.png")).extract({ left: 349, top: 0, width: 1571, height: 1080 }).resize(1920, 1320), "tent-cover");
}
