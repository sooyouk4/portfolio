// First and last frame for the capsule-opening clip.
//
// Both frames are the same square canvas, so the only thing that differs
// between them is the capsule: closed, sitting exactly where the opened
// capsule's base sits, at the base's width. The video model then has one job —
// lift the lid.
//
//   node scripts/make-capsule-frames.mjs
import sharp from "sharp";

const open = sharp("art/capsule/open.png");
const { width: W, height: H } = await open.metadata();
const S = H, padX = Math.round((S - W) / 2); // square canvas, render centred
// Measured by scripts/make-capsule-layers.mjs.
const base = { left: 626, top: 2677, width: 2459, height: 1558 };
const closedBox = { left: 426, top: 393, width: 3243, height: 3243 };

const black = { create: { width: S, height: S, channels: 3, background: "#000" } };
const flat = async (layers, file) => {
  const full = await sharp(black).composite(layers).png().toBuffer();
  await sharp(full).resize(2048, 2048).png().toFile(file);
};
await flat([{ input: await open.png().toBuffer(), left: padX, top: 0 }], "art/capsule/frame-end.png");

const ball = await sharp("art/capsule/closed.png").extract(closedBox)
  .resize(base.width, base.width).png().toBuffer();
await flat(
  [{ input: ball, left: padX + base.left, top: base.top + base.height - base.width, blend: "lighten" }],
  "art/capsule/frame-start.png",
);
console.log("wrote frame-start.png, frame-end.png");
