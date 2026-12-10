// Every ranking the live demo gives Kestrel Studio: one per combination of
// the five matching criteria (31, since one must stay on). The case study's
// ranking widget replays these, so it never computes a score of its own.
//   node scripts/capture-demo.mjs scripts/capture-mentor-ranking.mjs
import { writeFileSync } from "node:fs";

const AXES = ["Industry", "Solution", "Problem", "Target customer", "Experience"];
const SHORT = ["Industry", "Solution", "Problem", "Target", "Experience"];

const state = `(() => { const line = document.querySelector('main').innerText.split('\\n').find(l => l.startsWith('by ')) ?? '';
  const on = line.slice(3).split('·').map(s => s.trim()); return ${JSON.stringify(SHORT)}.map(a => on.includes(a)); })()`;
const scrape = `[...document.querySelectorAll('.mc-res .mc-card')].map(c => [
  c.querySelector('.mc-co')?.textContent.trim(), Number(c.querySelector('.mc-gauge-n')?.textContent),
  [...c.querySelectorAll('.mc-sig')].map(s => s.textContent.trim()).join('|')])`;
const clickIf = (text) => `(() => { const b = [...document.querySelectorAll('button')].find(e => e.offsetParent && e.textContent.trim() === ${JSON.stringify(text)}); if (b) b.click(); return !!b; })()`;

export default {
  url: "https://spark-labs-internship-demo-mentor-maching-console.vercel.app/",
  out: "content/data",
  steps: async (p) => {
    await p.click("Start matching");
    await p.click("Accelerator — Batch Ops");
    await p.click("2026 Northwind Forge");
    await p.click("Kestrel Studio").catch(() => {}); // the first team is already selected
    // The candidate scope is a <select>; set it the way React will notice.
    const scoped = await p.run(`(() => { const opt = [...document.querySelectorAll('option')].find(o => o.textContent.trim() === 'Portfolio companies only');
      if (!opt) return false; const sel = opt.closest('select');
      Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(sel, opt.value);
      sel.dispatchEvent(new Event('change', { bubbles: true })); return sel.value === opt.value; })()`);
    if (!scoped) throw new Error("no scope option");
    await p.sleep(500);

    const runs = {};
    for (let mask = 1; mask < 32; mask++) {
      const want = AXES.map((_, i) => Boolean(mask & (1 << i)));
      // On first, then off: the demo refuses to switch the last criterion off.
      for (const pass of [true, false]) {
        const now = await p.run(state);
        for (let i = 0; i < 5; i++) if (want[i] === pass && now[i] !== want[i]) await p.click(AXES[i]);
      }
      const now = await p.run(state);
      if (now.some((v, i) => v !== want[i])) throw new Error(`criteria did not take: ${mask} ${now}`);
      for (const label of ["Run again", "Run matching", "Re-match"]) if (await p.run(clickIf(label))) break;
      await p.sleep(2600);
      const key = want.map((v) => (v ? 1 : 0)).join("");
      runs[key] = await p.run(scrape);
      console.log(key, runs[key].length, runs[key][0]?.slice(0, 2).join(" "));
    }
    writeFileSync("content/data/mentor-ranking-raw.json", JSON.stringify(runs));
  },
};
