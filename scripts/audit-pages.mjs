// Loads every page of a running build in headless Chrome and reports what it
// costs to open and what happens under reduced motion. No puppeteer: the
// DevTools protocol directly, as in capture-demo.mjs.
//
//   npx next start -p 3055 &
//   node scripts/audit-pages.mjs http://localhost:3055 [outDir]
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9334;
const base = process.argv[2] ?? "http://localhost:3055";
const out = process.argv[3];
const PAGES = ["/", "/work/mentor-matching-console", "/work/study-signal", "/work/ai-usage-portal", "/work/bidsight"];
const profile = `${process.env.TMPDIR ?? "/tmp"}/audit-profile`;
rmSync(profile, { recursive: true, force: true });
if (out) mkdirSync(out, { recursive: true });

const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  "--window-size=1440,900", "--hide-scrollbars", "--no-first-run", "about:blank"], { stdio: "ignore" });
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
let requests = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  if (m.method === "Network.responseReceived") requests.set(m.params.requestId, { url: m.params.response.url, type: m.params.type, bytes: 0 });
  if (m.method === "Network.loadingFinished" && requests.has(m.params.requestId)) requests.get(m.params.requestId).bytes = m.params.encodedDataLength;
  if (m.method === "Network.dataReceived" && requests.has(m.params.requestId)) requests.get(m.params.requestId).partial = (requests.get(m.params.requestId).partial ?? 0) + m.params.encodedDataLength;
};
const send = (method, params = {}) => new Promise((res) => { pending.set(++id, res); ws.send(JSON.stringify({ id, method, params })); });
const run = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;

await send("Network.enable");
await send("Page.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: `
  window.__v = { cls: 0, lcp: 0, lcpEl: "" };
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) __v.cls += e.value; }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { __v.lcp = e.startTime; __v.lcpEl = (e.element?.tagName ?? "") + " " + (e.url ?? "").split("/").pop().slice(0, 60); } }).observe({ type: "largest-contentful-paint", buffered: true });` });

const MODES = [
  { name: "desktop", w: 1440, h: 900, mobile: false, slow: false, reduce: false },
  { name: "phone-slow4g", w: 390, h: 844, mobile: true, slow: true, reduce: false },
  { name: "desktop-reduced", w: 1440, h: 900, mobile: false, slow: false, reduce: true },
  { name: "phone-reduced", w: 390, h: 844, mobile: true, slow: false, reduce: true },
];
const rows = [];
for (const mode of MODES) {
  await send("Emulation.setDeviceMetricsOverride", { width: mode.w, height: mode.h, deviceScaleFactor: mode.mobile ? 3 : 1, mobile: mode.mobile });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: mode.reduce ? "reduce" : "no-preference" }] });
  await send("Network.setCacheDisabled", { cacheDisabled: true });
  // Slow 4G as DevTools defines it: 1.6 Mbps down, 750 kbps up, 150 ms.
  await send("Network.emulateNetworkConditions", mode.slow
    ? { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 }
    : { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  for (const path of PAGES) {
    requests = new Map();
    await send("Page.navigate", { url: base + path });
    await sleep(mode.slow ? 14000 : 5000);
    const v = await run(`(() => {
      const anims = document.getAnimations().filter(a => a.playState === "running");
      const hidden = [...document.querySelectorAll(".case-out,.case-fade,.ss-rise,.case-capsule,.case.case-flush > *")]
        .filter(e => +getComputedStyle(e).opacity < 0.99).length;
      const vids = [...document.querySelectorAll("video")];
      return JSON.stringify({ ...__v, running: anims.length, hidden, videos: vids.length, playing: vids.filter(x => !x.paused).length,
        pinned: !!document.querySelector(".pin-spacer"), lenis: document.documentElement.classList.contains("lenis"),
        screens: +(document.documentElement.scrollHeight / innerHeight).toFixed(1), overflowX: document.documentElement.scrollWidth - innerWidth,
        load: Math.round(performance.getEntriesByType("navigation")[0].loadEventEnd) });
    })()`);
    const kb = {}; let total = 0; const big = [];
    for (const r of requests.values()) {
      const b = r.bytes || r.partial || 0; total += b;
      kb[r.type] = (kb[r.type] ?? 0) + b;
      if (b > 250 * 1024) big.push(Math.round(b / 1024) + "KB " + decodeURIComponent(r.url).split("/").pop().slice(0, 70));
    }
    for (const k in kb) kb[k] = Math.round(kb[k] / 1024);
    rows.push({ mode: mode.name, path, ...JSON.parse(v), totalKB: Math.round(total / 1024), requests: requests.size, kb, big });
    if (out) {
      const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 60 });
      writeFileSync(`${out}/${mode.name}${path.replaceAll("/", "_")}.jpg`, Buffer.from(shot.result.data, "base64"));
    }
  }
}
console.log(JSON.stringify(rows, null, 1));
ws.close(); chrome.kill();
process.exit(0);
