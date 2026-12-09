// Brings the collection opening up toward the crank handle by removing a
// horizontal band of plain cylinder between them, directly in the 4K render.
// Nothing above the band is touched — not one pixel of the sphere changes —
// which a regeneration could not promise.
//
//   node scripts/tighten-base.mjs
import sharp from "sharp";

const SRC = "art/directions/N1-guided.png"; // 3712 x 4608
const OUT = "art/directions/O1-tight.png";
// Measured on N1: handle boss ends ~3356, opening starts ~3524 (gap 168px).
const CUT_FROM = 3392, CUT_TO = 3488; // removes 96px, leaving a ~72px gap
const FEATHER = 10;

const { width: W, height: H } = await sharp(SRC).metadata();
const cut = CUT_TO - CUT_FROM;

const upper = await sharp(SRC).extract({ left: 0, top: 0, width: W, height: CUT_FROM }).png().toBuffer();
const lower = await sharp(SRC).extract({ left: 0, top: CUT_TO, width: W, height: H - CUT_TO }).png().toBuffer();
// Fill what the shift leaves empty at the bottom by stretching the last rows of backdrop.
const tail = await sharp(SRC).extract({ left: 0, top: H - 24, width: W, height: 24 })
  .resize(W, cut, { fit: "fill" }).png().toBuffer();
// A short cross-fade over the join so the cylinder's shading stays continuous.
const fadeSrc = await sharp(SRC).extract({ left: 0, top: CUT_FROM, width: W, height: FEATHER }).ensureAlpha().raw().toBuffer();
for (let y = 0; y < FEATHER; y++) {
  const a = Math.round(255 * (1 - (y + 1) / (FEATHER + 1)));
  for (let x = 0; x < W; x++) fadeSrc[(y * W + x) * 4 + 3] = a;
}
const fade = await sharp(fadeSrc, { raw: { width: W, height: FEATHER, channels: 4 } }).png().toBuffer();

await sharp({ create: { width: W, height: H, channels: 3, background: "#000" } })
  .composite([
    { input: upper, left: 0, top: 0 },
    { input: lower, left: 0, top: CUT_FROM },
    { input: fade, left: 0, top: CUT_FROM },
    { input: tail, left: 0, top: H - cut },
  ]).png().toFile(OUT);
console.log("wrote", OUT);
