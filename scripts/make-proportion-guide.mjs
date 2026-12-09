// Builds a rough collage that shows the PROPORTIONS we want, for use as an
// image reference. Rounds F and M both showed that prose cannot move a
// proportion against a reference image — so the reference itself is edited.
//
// From M1 (1536 wide): capsules enlarged, sphere enlarged 1.33x (bottom kept on
// the collar), collection opening shrunk to 0.75x. Seams are left rough on
// purpose; the image model is asked to re-render it cleanly.
//
//   node scripts/make-proportion-guide.mjs
import sharp from "sharp";

const SRC = "art/master/M1-ref.png"; // 1536 x 1907
const OUT = "art/master/proportion-guide.png";
const SPHERE_SCALE = 1.33;
const CAPSULE_SCALE = 1.7; // final, relative to the base
const OPENING_SCALE = 0.75;

// Measured on M1-ref with a 100px grid.
const sphere = { left: 290, top: 110, width: 956, height: 840 };
const mass = { cx: 768, cy: 680, pasteLeft: 343, pasteTop: 270, w: 850, h: 680 };
const opening = { left: 588, top: 1318, width: 357, height: 267 };

const base = sharp(SRC);
const { width: W, height: H } = await base.metadata();

// 1 — bigger capsules: zoom the middle of the pile and mask it to the sphere.
const inner = CAPSULE_SCALE / SPHERE_SCALE;
const sw = Math.round(mass.w / inner), sh = Math.round(mass.h / inner);
const zoomed = await sharp(SRC)
  .extract({ left: Math.round(mass.cx - sw / 2), top: Math.round(mass.cy - sh / 2), width: sw, height: sh })
  .resize(mass.w, mass.h).png().toBuffer();
const mask = await sharp(Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${mass.w}" height="${mass.h}">
     <circle cx="${768 - mass.pasteLeft}" cy="${590 - mass.pasteTop}" r="418" fill="white"/></svg>`))
  .blur(10).png().toBuffer();
const capsules = await sharp(zoomed).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();

// 2 — smaller opening: paint chrome over the old one, paste a 0.75x copy.
const patch = { left: 566, top: 1296, width: 402, height: 306 };
const chrome = await sharp(SRC)
  .extract({ left: 520, top: patch.top, width: 24, height: patch.height })
  .resize(patch.width, patch.height, { fit: "fill" }).blur(6).png().toBuffer();
const ow = Math.round(opening.width * OPENING_SCALE), oh = Math.round(opening.height * OPENING_SCALE);
const small = await sharp(SRC).extract(opening).resize(ow, oh).png().toBuffer();

const edited = await base.composite([
  { input: capsules, left: mass.pasteLeft, top: mass.pasteTop },
  { input: chrome, left: patch.left, top: patch.top },
  { input: small, left: Math.round(766 - ow / 2), top: opening.top + opening.height - oh },
]).png().toBuffer();

// 3 — bigger sphere: scale the sphere crop, keep its bottom on the collar.
const bw = Math.round(sphere.width * SPHERE_SCALE), bh = Math.round(sphere.height * SPHERE_SCALE);
const big = await sharp(edited).extract(sphere).resize(bw, bh).png().toBuffer();

const PAD_TOP = 300;
const canvasH = H + PAD_TOP, canvasW = Math.round(canvasH * 0.8); // 4:5
const padX = Math.round((canvasW - W) / 2);
const bg = { r: 30, g: 27, b: 34, alpha: 1 };
await sharp({ create: { width: canvasW, height: canvasH, channels: 4, background: bg } })
  .composite([
    { input: edited, left: padX, top: PAD_TOP },
    { input: big, left: padX + Math.round(768 - bw / 2), top: PAD_TOP + sphere.top + sphere.height - bh },
  ]).png().toFile(OUT);
console.log("wrote", OUT, canvasW + "x" + canvasH);
