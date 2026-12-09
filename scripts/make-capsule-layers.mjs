// Cuts the dispensed capsule's layers out of its Higgsfield renders.
//
//   capsule-closed.webp  the closed capsule, cropped tight to the sphere
//   capsule-base.webp    the lower shell of the opened capsule
//   capsule-lid.webp     the upper shell of the opened capsule
//   lib/anim/capsule-layout.json   where base and lid sit relative to the
//                                  closed capsule's box, as fractions
//
// Renders are on flat black. Alpha is brightness, boosted so the object is
// solid everywhere but its last few pixels of edge, and the colour is divided
// back out so the layer over black is exactly the render.
//
//   node scripts/make-capsule-layers.mjs
import sharp from "sharp";
import { existsSync, writeFileSync } from "node:fs";

const GAIN = 6; // how quickly brightness becomes fully opaque
const FLOOR = 10; // backdrop noise, out of 255

async function matte(src) {
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
    const c = [0, 1, 2].map((k) => Math.max(0, (data[i + k] - FLOOR) / (255 - FLOOR)));
    const a = Math.min(1, Math.max(c[0], c[1], c[2]) * GAIN);
    for (let k = 0; k < 3; k++) out[o + k] = a ? Math.min(255, Math.round((c[k] / a) * 255)) : 0;
    out[o + 3] = Math.round(a * 255);
  }
  return { out, w, h };
}

/** Bounding box of everything with alpha above `min`, within rows [y0, y1). */
function bbox({ out, w }, y0, y1, min = 40) {
  let l = w, r = 0, t = y1, b = y0;
  for (let y = y0; y < y1; y++)
    for (let x = 0; x < w; x++)
      if (out[(y * w + x) * 4 + 3] > min) {
        if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y;
      }
  return { left: l, top: t, width: r - l + 1, height: b - t + 1 };
}

const save = (m, box, file, size) =>
  sharp(m.out, { raw: { width: m.w, height: m.h, channels: 4 } })
    .extract(box).resize({ width: size }).webp({ quality: 90, alphaQuality: 95 })
    .toFile(`public/machine/${file}`);

// ── Closed ────────────────────────────────────────────────────────────────
const closed = await matte("art/capsule/closed.png");
const cb = bbox(closed, 0, closed.h);
// Square the box on the sphere so the layer is a clean 1:1.
const side = Math.max(cb.width, cb.height);
const sq = {
  left: Math.max(0, Math.round(cb.left + cb.width / 2 - side / 2)),
  top: Math.max(0, Math.round(cb.top + cb.height / 2 - side / 2)),
  width: side, height: side,
};
await save(closed, sq, "capsule-closed.webp", 720);
console.log("closed", sq);

// ── Open ──────────────────────────────────────────────────────────────────
if (existsSync("art/capsule/open.png")) {
  const open = await matte("art/capsule/open.png");
  // Lid and base are separated by a band of empty rows: find the widest one.
  const filled = [];
  for (let y = 0; y < open.h; y++) {
    let n = 0;
    for (let x = 0; x < open.w; x += 4) if (open.out[(y * open.w + x) * 4 + 3] > 40) n++;
    filled.push(n > 3);
  }
  const first = filled.indexOf(true), last = filled.lastIndexOf(true);
  let best = [0, 0];
  for (let y = first, s = -1; y <= last; y++) {
    if (!filled[y] && s < 0) s = y;
    if (filled[y] && s >= 0) { if (y - s > best[1] - best[0]) best = [s, y]; s = -1; }
  }
  if (best[1] - best[0] < 8) throw new Error("lid and base touch — no gap to cut along");
  const cut = Math.round((best[0] + best[1]) / 2);
  const lid = bbox(open, 0, cut), base = bbox(open, cut, open.h);
  const px = 720 / Math.max(lid.width, base.width); // one scale for both
  await save(open, lid, "capsule-lid.webp", Math.round(lid.width * px));
  await save(open, base, "capsule-base.webp", Math.round(base.width * px));
  // Layout: the capsule's width is the wider shell. Seat the lid on the base
  // (rims meeting), centre the pair in a box as wide as the capsule.
  const W = Math.max(lid.width, base.width);
  const layout = {
    lid: { w: lid.width / W, h: lid.height / W },
    base: { w: base.width / W, h: base.height / W },
  };
  writeFileSync("lib/anim/capsule-layout.json", JSON.stringify(layout, null, 2) + "\n");
  console.log("open", { cut, lid, base, layout });
}
