// Draws a project's screenshot on a monitor seen close and from the right,
// running out of the frame at the foot, on black with a soft wash of the
// project's capsule colour. No render is involved: the monitor is a few boxes
// turned in CSS 3D and photographed by headless Chrome, so the screen stays
// sharp and there is no floor or reflection to get wrong.
//   node scripts/make-monitor.mjs
import { execFileSync } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
// [screenshot, output, the capsule's tint (lib/tints TINT_HEX)]
const JOBS = [
  ["public/projects/ai-usage-portal/v2-dashboard.webp", "public/projects/ai-usage-portal/monitor.webp", "#c9a6cf"],
  ["public/projects/bidsight/v3-dashboard.webp", "public/projects/bidsight/monitor.webp", "#c4a79b"],
  ["public/projects/mentor-matching-console/v3-home.webp", "public/projects/mentor-matching-console/monitor.webp", "#a3acd9"],
];
const W = 1800, H = 1350;
const tmp = `${process.env.TMPDIR ?? "/tmp"}/make-monitor`;
mkdirSync(tmp, { recursive: true });

for (const [shot, out, tint] of JOBS) {
  const html = `<!doctype html><style>
  body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#000;position:relative}
  /* The colour comes in from the top left and is gone by the middle. */
  .wash{position:absolute;inset:0;background:radial-gradient(120% 95% at 0% 0%,${tint} 0,color-mix(in srgb,${tint} 45%,#000) 26%,#000 62%)}
  .scene{position:absolute;inset:0;perspective:3400px;perspective-origin:50% 42%}
  .mon{position:absolute;left:70px;top:250px;width:1500px;height:952.5px;transform-style:preserve-3d;transform:rotateY(-21deg) rotateX(3deg) rotateZ(-0.6deg)}
  .face{position:absolute;inset:0;border-radius:20px;background:#050506;box-shadow:inset 0 0 0 2px #2a2a2e}
  .glass{position:absolute;inset:20px;border-radius:6px;overflow:hidden;background:#fff}
  .glass img{display:block;width:100%;height:100%;object-fit:fill}
  /* A little light falling across the glass from the left. */
  .glass:after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,rgb(255 255 255/.10),transparent 34%)}
  /* The aluminium edge on the near side. */
  .side{position:absolute;right:0;top:10px;bottom:10px;width:34px;transform-origin:right center;transform:rotateY(-90deg);background:linear-gradient(180deg,#d9dadd,#9c9ea4 45%,#74767c);border-radius:3px}
  .back{position:absolute;inset:0;border-radius:20px;background:#8e9096;transform:translateZ(-34px)}
  .neck{position:absolute;left:520px;top:940px;width:400px;height:700px;transform:translateZ(-70px);background:linear-gradient(90deg,#2b2c30,#6a6c73 42%,#3a3b40)}
  </style><div class="wash"></div><div class="scene"><div class="mon">
    <div class="neck"></div><div class="back"></div><div class="side"></div>
    <div class="face"><div class="glass"><img src="file://${resolve(shot)}"></div></div>
  </div></div>`;
  writeFileSync(`${tmp}/page.html`, html);
  execFileSync(CHROME, ["--headless=new", "--hide-scrollbars", `--window-size=${W},${H}`, `--user-data-dir=${tmp}/profile`, "--allow-file-access-from-files", `--screenshot=${tmp}/out.png`, `file://${tmp}/page.html`], { stdio: "ignore" });
  const img = await sharp(`${tmp}/out.png`).webp({ quality: 90 }).toBuffer({ resolveWithObject: true });
  writeFileSync(out, img.data);
  console.log(img.info.width, img.info.height, "wrote", out);
}
