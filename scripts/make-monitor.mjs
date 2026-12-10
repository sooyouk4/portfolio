// Puts a project's screenshot on the blank monitor render (art/monitor/
// monitor-blank.png, an AI-generated render with a plain white screen).
// The screen's four corners are found from the white pixels, and headless
// Chrome draws the screenshot onto them with a perspective transform.
//   node scripts/make-monitor.mjs
import { execFileSync } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
// The low three-quarter angle, upscaled 2x from the 896px render.
const BLANK = "art/monitor/monitor-low-angle.png";
const JOBS = [
  ["public/projects/ai-usage-portal/v2-dashboard.webp", "public/projects/ai-usage-portal/monitor.webp"],
  ["public/projects/bidsight/v3-dashboard.webp", "public/projects/bidsight/monitor.webp"],
  ["public/projects/mentor-matching-console/v3-home.webp", "public/projects/mentor-matching-console/monitor.webp"],
];
const tmp = `${process.env.TMPDIR ?? "/tmp"}/make-monitor`;
mkdirSync(tmp, { recursive: true });

const { data, info } = await sharp(BLANK).greyscale().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
// Corners of the white screen: the extremes of x+y and x-y.
let tl, tr, bl, br;
// Only the upper part is searched: the floor below reflects the screen.
for (let y = 0; y < H * 0.68; y++) for (let x = 0; x < W; x++) {
  if (data[y * W + x] < 235) continue;
  if (!tl || x + y < tl[0] + tl[1]) tl = [x, y];
  if (!br || x + y > br[0] + br[1]) br = [x, y];
  if (!tr || x - y > tr[0] - tr[1]) tr = [x, y];
  if (!bl || x - y < bl[0] - bl[1]) bl = [x, y];
}
console.log("screen", { tl, tr, br, bl });

// Homography from a w×h rectangle to the four corners, as a CSS matrix3d.
function matrix3d(w, h, q) {
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const A = [], b = [];
  src.forEach(([x, y], i) => { const [u, v] = q[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v); });
  for (let i = 0; i < 8; i++) { // Gauss-Jordan
    let p = i; for (let r = i + 1; r < 8; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]];
    for (let r = 0; r < 8; r++) if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c < 8; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i]; }
  }
  const [a, b2, c, d, e, f, g, h2] = b.map((v, i) => v / A[i][i]);
  return `matrix3d(${[a, d, 0, g, b2, e, 0, h2, 0, 0, 1, 0, c, f, 0, 1].join(",")})`;
}

for (const [shot, out] of JOBS) {
  const html = `<!doctype html><body style="margin:0;background:#000;width:${W}px;height:${H}px;overflow:hidden;position:relative">
    <img src="file://${resolve(BLANK)}" style="position:absolute;left:0;top:0;width:${W}px;height:${H}px">
    <img src="file://${resolve(shot)}" style="position:absolute;left:0;top:0;width:1920px;height:1200px;transform-origin:0 0;transform:${matrix3d(1920, 1200, [tl, tr, br, bl])}">`;
  writeFileSync(`${tmp}/page.html`, html);
  execFileSync(CHROME, ["--headless=new", "--hide-scrollbars", `--window-size=${W},${H}`, `--user-data-dir=${tmp}/profile`, "--allow-file-access-from-files", `--screenshot=${tmp}/out.png`, `file://${tmp}/page.html`], { stdio: "ignore" });
  // Crop to the monitor with some black around it and the stand cut off at the frame.
  const xs = [tl, tr, br, bl].map((c) => c[0]), ys = [tl, tr, br, bl].map((c) => c[1]);
  const left = Math.max(0, Math.round(Math.min(...xs) - W * 0.09)), right = Math.min(W, Math.round(Math.max(...xs) + W * 0.09));
  const top = Math.max(0, Math.round(Math.min(...ys) - H * 0.07)), bottom = Math.min(H, Math.round(Math.max(...ys) + H * 0.06));
  const img = await sharp(`${tmp}/out.png`).extract({ left, top, width: right - left, height: bottom - top }).resize(1800).webp({ quality: 88 }).toBuffer({ resolveWithObject: true });
  writeFileSync(out, img.data);
  console.log(img.info.width, img.info.height);
  console.log("wrote", out);
}
