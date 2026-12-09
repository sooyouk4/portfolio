// Captures fresh screens of a deployed demo with headless Chrome, driven over
// the DevTools protocol directly (no puppeteer). Output is 1920x1200, the size
// every case-study figure expects.
//
//   node scripts/capture-demo.mjs <steps.mjs>
//
// The steps module default-exports { url, out, steps: async (page) => {} }.
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9333;
const job = (await import(resolve(process.argv[2]))).default;
const profile = `${process.env.TMPDIR ?? "/tmp"}/capture-demo-profile`;
rmSync(profile, { recursive: true, force: true });

const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  "--window-size=1440,900", "--hide-scrollbars", "--no-first-run", "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 40 && !target; i++) {
  await sleep(250);
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
    target = list.find((t) => t.type === "page");
  } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
};
const send = (method, params = {}) => new Promise((res) => {
  pending.set(++id, res);
  ws.send(JSON.stringify({ id, method, params }));
});

await send("Emulation.setDeviceMetricsOverride", {
  width: 1440, height: 900, deviceScaleFactor: 4 / 3, mobile: false,
});
mkdirSync(job.out, { recursive: true });

const page = {
  sleep,
  async goto(url) { await send("Page.navigate", { url }); await sleep(2500); },
  /** Run an expression in the page; async is fine. */
  async run(expression) {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails));
    return r.result?.result?.value;
  },
  /** Click the first visible control whose text is, or failing that starts with, `text`. */
  async click(text, scope = "document") {
    const ok = await page.run(`(() => { const all = [...${scope}.querySelectorAll('button, a, label')]
      .filter(e => e.offsetParent); const t = ${JSON.stringify(text)};
      const el = all.find(e => e.textContent.trim() === t) ?? all.find(e => e.textContent.trim().startsWith(t)); if (!el) return false; el.click(); return true; })()`);
    if (!ok) throw new Error("nothing to click: " + text);
    await sleep(700);
  },
  /** With `clip` ({ x, y, width, height } in page pixels), only that part,
   *  at its own shape and 1920 wide. */
  async shot(name, clip) {
    await sleep(500);
    const r = await send("Page.captureScreenshot", {
      format: "png",
      ...(clip ? { clip: { ...clip, scale: 1920 / clip.width / (4 / 3) } } : {}),
    });
    const file = `${job.out}/${name}.webp`;
    const img = sharp(Buffer.from(r.result.data, "base64"));
    await (clip ? img.resize(1920) : img.resize(1920, 1200)).webp({ quality: 88 }).toFile(file);
    console.log("wrote", file);
  },
  /** Dark or light, for a site that follows the system. */
  async scheme(value) {
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value }] });
    await sleep(600);
  },
  dump: (name, value) => writeFileSync(`${job.out}/${name}.json`, JSON.stringify(value, null, 2)),
};

try {
  await page.goto(job.url);
  await job.steps(page);
} finally {
  ws.close();
  chrome.kill();
}
