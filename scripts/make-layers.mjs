// Cuts the web layers out of the master render.
//
//   machine.webp  the whole machine on a transparent ground
//   crank.webp    the crank boss alone, a disc that rotates in place over it
//
// The master was rendered on a near-black field and the page is near-black
// too, so the cut-out is a "black becomes alpha" matte rather than a traced
// outline: subtract the backdrop level, then let brightness be opacity and
// un-premultiply the colour. Over a dark page that composites back to exactly
// what the render looked like — and the glass comes out genuinely see-through,
// rim and highlights intact, which no traced outline could give.
//
// Interim on purpose. Capsules still inside the sphere are baked into
// machine.webp; when the parts are rendered individually (empty sphere, loose
// capsules) this script is what gets replaced, and nothing downstream changes.
//
//   node scripts/make-layers.mjs
import sharp from "sharp";
import { CRANK, STAGE } from "../lib/anim/geometry.ts";

const SRC = "art/master/machine-master.png";
// The opening zoom shows the stage at 2.6x: ~3000 device pixels across on a
// 1440px retina screen. Anything smaller is upscaled there and reads as soft,
// so the layer keeps the master's full width.
const OUT_W = 3712;
// Backdrop level per channel, measured along the frame edges (max 60/50/59).
const BLACK = [56, 52, 60]; // T2 master; R2 was [64, 54, 63]

const { width: W, height: H } = await sharp(SRC).metadata();
const outH = Math.round((OUT_W * H) / W);

const { data, info } = await sharp(SRC).resize(OUT_W, outH).removeAlpha().raw()
  .toBuffer({ resolveWithObject: true });
const out = Buffer.alloc(info.width * info.height * 4);
for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
  const c = [0, 1, 2].map((k) => Math.max(0, (data[i + k] - BLACK[k]) / (255 - BLACK[k])));
  const a = Math.max(c[0], c[1], c[2]);
  out[o] = a ? Math.round((c[0] / a) * 255) : 0;
  out[o + 1] = a ? Math.round((c[1] / a) * 255) : 0;
  out[o + 2] = a ? Math.round((c[2] / a) * 255) : 0;
  out[o + 3] = Math.round(a * 255);
}
await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
  .webp({ quality: 93, alphaQuality: 95 }).toFile("public/machine/machine-t2.webp");

// The crank: an opaque disc from the untouched master, feathered at its edge.
const s = W / STAGE.width;
const r = Math.round(CRANK.r * s), size = r * 2;
const disc = await sharp(SRC)
  .extract({ left: Math.round(CRANK.cx * s) - r, top: Math.round(CRANK.cy * s) - r, width: size, height: size })
  .png().toBuffer();
const edge = await sharp(Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
     <circle cx="${r}" cy="${r}" r="${r - 4}" fill="white"/></svg>`)).blur(2).png().toBuffer();
await sharp(disc).composite([{ input: edge, blend: "dest-in" }]).resize(560, 560)
  .webp({ quality: 90 }).toFile("public/machine/crank-t2.webp");

console.log("wrote public/machine/machine-t2.webp", OUT_W + "x" + outH, "and crank.webp");
