// The opening picture of the City Identity case study: the eight panels of
// the palette wall (public/projects/city-identity/palette-wall.webp) without their
// labels, on black, Seoul on the left and Los Angeles on the right.
//
//   node scripts/make-city-hero.mjs
import sharp from "sharp";

const src = "public/projects/city-identity/palette-wall.webp";
const out = "public/projects/city-identity/hero.webp";
const { width } = await sharp(src).metadata();
const k = width / 1920; // the panel boxes below were measured at 1920 wide

// [left, top, right, bottom] of each panel at 1920 wide.
const rows = [
  [177, 380],
  [447, 650],
  [717, 921],
  [988, 1191],
];
const seoul = [[82, 846], [82, 951], [82, 951], [82, 951]];
const la = [980, 1848];

const W = 2880;
const H = 1800;
const gap = 12;
const mid = 24;
const cw = Math.round((W - mid) / 2);
const ch = Math.round((H - gap * 3) / 4);

const tiles = [];
for (let r = 0; r < 4; r++) {
  const [t, b] = rows[r];
  for (const [side, [l, rgt]] of [[0, seoul[r]], [1, la]]) {
    const input = await sharp(src)
      .extract({
        left: Math.round((l + 2) * k),
        top: Math.round((t + 2) * k),
        width: Math.round((rgt - l - 4) * k),
        height: Math.round((b - t - 4) * k),
      })
      .resize(cw, ch, { fit: "fill", kernel: "nearest" })
      .toBuffer();
    tiles.push({ input, left: side * (cw + mid), top: r * (ch + gap) });
  }
}

await sharp({ create: { width: W, height: H, channels: 3, background: "#07080c" } })
  .composite(tiles)
  .webp({ quality: 90 })
  .toFile(out);
console.log(out);
