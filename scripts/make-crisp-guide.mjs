// A collage guide for re-rendering the capsules in the sphere.
//
// Prose cannot make the model sharpen the capsules while a reference image is
// attached — it reproduces the reference's softness (rounds S3/S4). So the
// reference itself is changed: the crisp single-capsule render is pasted over
// each front capsule in the master, at its position, size and seam angle, and
// the model is asked only to clean up the paste.
//
// Positions were read off a gridded crop of the master (display px in a
// 1500px-wide crop starting at master 480,640; 1.84 master px per display px).
//
//   node scripts/make-crisp-guide.mjs
import sharp from "sharp";

const K = 2760 / 1500, OX = 480, OY = 640;
// [display cx, cy, r, seam angle in degrees (clockwise, 0 = horizontal)], back to front.
const CAPSULES = [
  [320, 342, 140, -70],
  [840, 288, 146, 40],
  [1290, 500, 150, 5],
  [440, 915, 156, 58],
  [285, 635, 160, 10],
  [495, 395, 160, -37],
  [592, 712, 160, -9],
  [825, 470, 160, 99],
  [1098, 650, 162, 43],
  [865, 878, 162, -54],
];

// The single capsule, squared on the sphere and lifted out of pure black on
// its shadow side: inside a heap of white capsules nothing falls to black.
const BOX = { left: 426, top: 393, width: 3243, height: 3243 };
const SIDE = 1000;
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };
const base = await sharp("art/capsule/closed.png").extract(BOX).resize(SIDE, SIDE)
  .linear([0.8, 0.79, 0.76], [50, 48, 43]).removeAlpha().png().toBuffer();
// Its light, without its seam: the same image blurred until only the shading
// is left. Turning a capsule must turn its seam but NOT its light — every
// capsule in the sphere is lit from the same side — so the two are split,
// only the detail is rotated, and they are multiplied back together.
const shade = await sharp(base).blur(38).png().toBuffer();
const raw = (buf) => sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

async function turned(angle, d) {
  const spin = (buf) => sharp(buf).ensureAlpha().rotate(angle, { background: TRANSPARENT })
    .resize(SIDE, SIDE, { fit: "cover" }).png().toBuffer();
  // rotate() grows the canvas; crop back to the centre square.
  const centre = async (buf) => {
    const big = await sharp(buf).ensureAlpha().rotate(angle, { background: TRANSPARENT }).png().toBuffer();
    const m = await sharp(big).metadata();
    return sharp(big).extract({
      left: Math.round((m.width - SIDE) / 2), top: Math.round((m.height - SIDE) / 2),
      width: SIDE, height: SIDE,
    }).png().toBuffer();
  };
  const [B, S, L] = await Promise.all([raw(await centre(base)), raw(await centre(shade)), raw(shade)]);
  const out = Buffer.alloc(SIDE * SIDE * 4);
  const R = SIDE / 2 - 6;
  for (let y = 0; y < SIDE; y++)
    for (let x = 0; x < SIDE; x++) {
      const i = (y * SIDE + x) * 4;
      const dist = Math.hypot(x - SIDE / 2, y - SIDE / 2);
      for (let k = 0; k < 3; k++) {
        const detail = S.data[i + k] > 8 ? B.data[i + k] / S.data[i + k] : 1;
        out[i + k] = Math.max(0, Math.min(255, L.data[i + k] * detail));
      }
      out[i + 3] = dist < R ? 255 : dist < R + 2 ? 128 : 0;
    }
  return sharp(out, { raw: { width: SIDE, height: SIDE, channels: 4 } }).resize(d, d).png().toBuffer();
}

const layers = [];
for (const [dx, dy, dr, angle] of CAPSULES) {
  const d = Math.round(dr * 2 * K);
  layers.push({
    input: await turned(angle, d),
    left: Math.round(OX + dx * K - d / 2),
    top: Math.round(OY + dy * K - d / 2),
  });
}

const full = await sharp("art/master/machine-master.png").composite(layers).png().toBuffer();
await sharp(full).resize(1536).png().toFile("art/master/crisp-guide.png");
await sharp(full).extract({ left: 480, top: 640, width: 2760, height: 2440 }).resize(1100)
  .jpeg({ quality: 88 }).toFile("art/master/crisp-guide-preview.jpg");
console.log("wrote art/master/crisp-guide.png");
