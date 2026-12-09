/**
 * Screenshot prep.
 *
 * Reads the case-study screenshots from ../src/img (captured at 1440×900 @2x
 * from the production builds) and writes AVIF + WebP into public/projects/<slug>/.
 * The originals are never modified.
 *
 *   node scripts/prep-images.mjs
 *
 * Naming: `mentor-03-ranked.png` → `mentor-matching-console/ranked.{avif,webp}`.
 * The numeric prefix is only there to order the files on disk; it carries no
 * meaning the site needs, so it is dropped.
 */

import { mkdir, readdir, writeFile } from "node:fs/promises";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = resolve(here, "..", "..", "src", "img");
const OUT = resolve(here, "..", "public", "projects");

/** Source filename prefix → project slug. */
const SLUGS = {
  portal: "ai-usage-portal",
  mentor: "mentor-matching-console",
  bidsight: "bidsight",
};

/**
 * One source per screenshot, at 1920 wide. next/image generates the responsive
 * variants and the AVIF/WebP negotiation from this, so emitting a ladder here
 * would only duplicate work the framework already does well.
 */
const SOURCE_WIDTH = 1920;

const files = (await readdir(SOURCE)).filter((f) => f.endsWith(".png"));
let written = 0;

for (const file of files) {
  const match = file.match(/^([a-z]+)-\d+-(.+)\.png$/);
  if (!match) {
    console.warn(`skipped (unrecognised name): ${file}`);
    continue;
  }

  const [, prefix, name] = match;
  const slug = SLUGS[prefix];
  if (!slug) {
    console.warn(`skipped (no slug for "${prefix}"): ${file}`);
    continue;
  }

  const dir = join(OUT, slug);
  await mkdir(dir, { recursive: true });

  const resized = sharp(join(SOURCE, file)).resize({
    width: SOURCE_WIDTH,
    withoutEnlargement: true,
  });

  const buffer = await resized.webp({ quality: 84, effort: 5 }).toBuffer();
  await writeFile(join(dir, `${name}.webp`), buffer);
  written += 1;

  const { width: w, height: h } = await sharp(buffer).metadata();
  console.log(`${file} → projects/${slug}/${name}.webp (${w}×${h})`);
}

console.log(`\n${written} files written to public/projects/`);
