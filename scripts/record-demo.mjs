// Records a short film of a deployed demo being used: headless Chrome driven
// over the DevTools protocol, a drawn pointer that moves and clicks for real,
// and the frames encoded to MP4 by Chrome itself (there is no ffmpeg here).
//
//   node scripts/record-demo.mjs <job.mjs>
//
// The job default-exports { url, out, steps: async (page) => {} }; `out` is
// the film's path without an extension (a .mp4 and a -poster.webp are written).
import { spawn } from "node:child_process";
import { writeFileSync, rmSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import sharp from "sharp";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9334;
const W = 1440, H = 900;
const job = (await import(resolve(process.argv[2]))).default;
const profile = `${process.env.TMPDIR ?? "/tmp"}/record-demo-profile`;
rmSync(profile, { recursive: true, force: true });

const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  `--window-size=${W},${H}`, "--hide-scrollbars", "--no-first-run", "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 40 && !target; i++) {
  await sleep(250);
  try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const frames = [];
let recording = false;
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === "Page.screencastFrame") {
    ws.send(JSON.stringify({ id: ++id, method: "Page.screencastFrameAck", params: { sessionId: m.params.sessionId } }));
    if (recording) frames.push([m.params.metadata.timestamp, m.params.data]);
  }
};
const send = (method, params = {}) => new Promise((res) => { pending.set(++id, res); ws.send(JSON.stringify({ id, method, params })); });
const run = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails));
  return r.result?.result?.value;
};

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
// The pointer: the page has none of its own in a headless browser.
await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => { if (top !== window) return;
  const add = () => { if (document.getElementById("__pointer")) return;
    const c = document.createElement("div"); c.id = "__pointer";
    c.style.cssText = "position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;width:24px;height:24px;transform:translate(-100px,-100px)";
    c.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 2.5v17l4.6-4.3 2.9 6.6 2.9-1.3-2.9-6.5h6.3z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    document.documentElement.appendChild(c);
    addEventListener("mousemove", (e) => { c.style.transform = "translate(" + (e.clientX - 4) + "px," + (e.clientY - 2) + "px)"; }, true);
    addEventListener("mousedown", (e) => { const r = document.createElement("div");
      r.style.cssText = "position:fixed;z-index:2147483646;pointer-events:none;left:" + (e.clientX - 16) + "px;top:" + (e.clientY - 16) + "px;width:32px;height:32px;border-radius:50%;background:rgba(60,110,255,.28);";
      document.documentElement.appendChild(r);
      r.animate([{ transform: "scale(.3)", opacity: 1 }, { transform: "scale(1.5)", opacity: 0 }], { duration: 450, easing: "ease-out" }).onfinish = () => r.remove(); }, true); };
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", add) : add(); })()` });

let mouse = { x: W * 0.6, y: H * 0.55 };
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const page = {
  sleep, run,
  async goto(url) { await send("Page.navigate", { url }); await sleep(3000); },
  async start() { await page.move(mouse.x, mouse.y, 1); await send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: W, maxHeight: H, everyNthFrame: 1 }); await sleep(300); recording = true; },
  async move(x, y, ms = 650) {
    const from = { ...mouse }, steps = Math.max(1, Math.round(ms / 16));
    for (let i = 1; i <= steps; i++) {
      const k = ease(i / steps);
      mouse = { x: from.x + (x - from.x) * k, y: from.y + (y - from.y) * k };
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: mouse.x, y: mouse.y });
      await sleep(16);
    }
  },
  /** Wheel the page under the pointer by `dy` pixels, smoothly. */
  async scroll(dy, ms = 900) {
    const steps = Math.max(1, Math.round(ms / 16)); let done = 0;
    for (let i = 1; i <= steps; i++) {
      const want = dy * ease(i / steps);
      await send("Input.dispatchMouseEvent", { type: "mouseWheel", x: mouse.x, y: mouse.y, deltaX: 0, deltaY: want - done });
      done = want; await sleep(16);
    }
    await sleep(250);
  },
  /** The rect of what a page expression finds, or null. */
  rect: (expr) => run(`(() => { const el = ${expr}; if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`),
  /** Bring it into the middle band of the screen, go to it, click it. */
  async click(expr, { pause = 500, at = [0.5, 0.5] } = {}) {
    let r = await page.rect(expr);
    if (!r) throw new Error("nothing to click: " + expr.slice(0, 120));
    if (r.y < 90 || r.y + r.h > H - 60) { await page.scroll(r.y + r.h / 2 - H * 0.5); r = await page.rect(expr); }
    await page.move(r.x + r.w * at[0], r.y + r.h * at[1]);
    await sleep(220);
    for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x: mouse.x, y: mouse.y, button: "left", clickCount: 1 });
    await sleep(pause);
  },
  /** Scroll until what the expression finds sits `gap` below the top. */
  async reveal(expr, gap = 140) {
    const r = await page.rect(expr);
    if (!r) throw new Error("nothing to reveal: " + expr.slice(0, 120));
    await page.scroll(r.y - gap, Math.min(1600, 500 + Math.abs(r.y - gap)));
  },
  /** A visible control by its text. */
  text: (text, sel = "button, a, label, [role=tab], [role=button]") =>
    `[...document.querySelectorAll(${JSON.stringify(sel)})].filter(e => e.offsetParent).find(e => e.textContent.trim() === ${JSON.stringify(text)}) ?? [...document.querySelectorAll(${JSON.stringify(sel)})].filter(e => e.offsetParent).find(e => e.textContent.trim().startsWith(${JSON.stringify(text)}))`,
};

let film;
try {
  await page.goto(job.url);
  await job.steps(page);
  recording = false;
  await send("Page.stopScreencast");
  console.log("frames", frames.length, "seconds", (frames.at(-1)[0] - frames[0][0]).toFixed(1));

  // Encode: play the frames back onto a canvas in real time and record it.
  await send("Page.navigate", { url: "about:blank" });
  await sleep(500);
  await run("window.__f = []");
  const t0 = frames[0][0];
  for (const [t, data] of frames) await run(`__f.push([${((t - t0) * 1000).toFixed(1)}, ${JSON.stringify(data)}]), 0`);
  film = await run(`(async () => {
    const type = ["video/mp4;codecs=avc1.640028", "video/mp4;codecs=avc1", "video/mp4"].find((t) => MediaRecorder.isTypeSupported(t));
    if (!type) return { error: "no mp4 recorder" };
    const c = document.createElement("canvas"); c.width = ${W}; c.height = ${H}; const g = c.getContext("2d");
    const pics = []; for (const [t, d] of __f) pics.push([t, await createImageBitmap(await (await fetch("data:image/jpeg;base64," + d)).blob())]);
    g.drawImage(pics[0][1], 0, 0);
    const rec = new MediaRecorder(c.captureStream(30), { mimeType: type, videoBitsPerSecond: ${job.bitrate ?? 3_000_000} });
    const parts = []; rec.ondataavailable = (e) => parts.push(e.data);
    const done = new Promise((r) => (rec.onstop = r));
    rec.start();
    const end = pics.at(-1)[0] + 600, began = performance.now(); let i = 0;
    await new Promise((r) => { const tick = () => { const now = performance.now() - began;
      while (i + 1 < pics.length && pics[i + 1][0] <= now) i++;
      g.drawImage(pics[i][1], 0, 0);
      now < end ? setTimeout(tick, 1000 / 30) : r(); }; tick(); });
    rec.stop(); await done;
    const blob = new Blob(parts, { type });
    const b64 = await new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result.split(",")[1]); f.readAsDataURL(blob); });
    return { type, b64 };
  })()`);
} finally {
  ws.close();
  chrome.kill();
}
if (!film?.b64) throw new Error(film?.error ?? "no film");
mkdirSync(dirname(job.out), { recursive: true });
writeFileSync(`${job.out}.mp4`, Buffer.from(film.b64, "base64"));
await sharp(Buffer.from(frames[job.posterFrame ?? 0][1], "base64")).webp({ quality: 86 }).toFile(`${job.out}-poster.webp`);
console.log("wrote", `${job.out}.mp4`, film.type, Math.round(film.b64.length * 0.75 / 1024) + "KB");
// SHEET=<file.png> also writes six frames side by side, to check a film
// without playing it.
if (process.env.SHEET) {
  const picks = [0, 1, 2, 3, 4, 5].map((i) => frames[Math.min(frames.length - 1, Math.round((i * (frames.length - 1)) / 5))][1]);
  const tiles = await Promise.all(picks.map((d) => sharp(Buffer.from(d, "base64")).resize(720).png().toBuffer()));
  await sharp({ create: { width: 2160, height: 900, channels: 3, background: "#fff" } })
    .composite(tiles.map((input, i) => ({ input, left: (i % 3) * 720, top: Math.floor(i / 3) * 450 })))
    .png().toFile(process.env.SHEET);
}
