// Proportion guide for the capsule pile: zooms the pile inside the sphere of
// the current master by a factor and, optionally, lowers the top of the heap
// to leave empty glass above it. Everything outside the sphere is untouched.
//
//   node scripts/make-capsule-guide.mjs <factor> <out.png> [headroom-px]
import sharp from "sharp";

const k = Number(process.argv[2]);
const OUT = process.argv[3];
const headroom = Number(process.argv[4] ?? 0); // px at 1536 wide; 0 = packed full
const W = 1536;
const base = await sharp("art/master/machine-master.png").resize({ width: W }).png().toBuffer();

// Measured on the master at 1536 wide: sphere centre (768, 619), radius ~525.
const paste = { left: 278, top: 160, size: 980 };
const cx = 768 - paste.left, cy = 619 - paste.top;
const src = Math.round(paste.size / k);
const zoomed = await sharp(base)
  .extract({ left: Math.round(768 - src / 2), top: Math.round(650 - src / 2), width: src, height: src })
  .resize(paste.size, paste.size).png().toBuffer();

const svg = (inner) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${paste.size}" height="${paste.size}">
     <clipPath id="c"><rect x="0" y="50" width="${paste.size}" height="${1040 - paste.top - 50}"/></clipPath>
     <clipPath id="s"><circle cx="${cx}" cy="${cy}" r="478"/></clipPath>
     <g clip-path="url(#c)">${inner}</g></svg>`);

const layers = [];
if (headroom > 0) {
  // Empty the sphere first, so the old pile does not show above the new one.
  const empty = await sharp(svg(`<circle cx="${cx}" cy="${cy}" r="470" fill="rgb(34,31,38)" fill-opacity="0.93"/>`))
    .blur(6).png().toBuffer();
  layers.push({ input: empty, left: paste.left, top: paste.top });
}
// The heap is a mound: highest in the middle, falling away toward the glass.
const moundR = 560, moundCy = 50 + headroom + moundR;
const mask = await sharp(svg(
  headroom > 0
    ? `<circle cx="${cx}" cy="${moundCy}" r="${moundR}" fill="white" clip-path="url(#s)"/>`
    : `<circle cx="${cx}" cy="${cy}" r="478" fill="white"/>`)).blur(8).png().toBuffer();
const pile = await sharp(zoomed).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
layers.push({ input: pile, left: paste.left, top: paste.top });

await sharp(base).composite(layers).png().toFile(OUT);
console.log("wrote", OUT);
