// Mentor Matching Console, a short loop: down the ranking to the look-alike
// in tenth place, and the reasoning behind its score.
//   node scripts/record-demo.mjs scripts/clip-mentor-lookalike.mjs
const el = (text) => `[...document.querySelectorAll('main *')].find(e => e.offsetParent && e.childElementCount < 3 && e.textContent.trim().startsWith(${JSON.stringify(text)}))`;
export default {
  url: "https://spark-labs-internship-demo-mentor-maching-console.vercel.app/",
  out: "public/projects/mentor-matching-console/clip-lookalike",
  bitrate: 2_500_000,
  steps: async (p) => {
    await p.run(`(${p.text("Light")})?.click()`);
    await p.sleep(600);
    await p.click(p.text("Start matching"), { pause: 900 });
    await p.click(p.text("Accelerator — Batch Ops"), { pause: 700 });
    await p.click(p.text("2026 Northwind Forge"), { pause: 700 });
    await p.click(p.text("Kestrel Studio"), { pause: 900 }).catch(() => p.sleep(600)); // the first team is already selected
    // All five criteria, as the case study's figures and numbers use.
    for (const axis of ["Solution", "Problem", "Target customer", "Experience"]) await p.click(p.text(axis), { pause: 300 });
    await p.click(p.text("Run matching"), { pause: 3600 });
    await p.reveal(el("49 candidates"), 120);
    await p.sleep(500);
    await p.start();
    await p.sleep(900);
    await p.reveal(el("Lumen Atelier"), 150);
    await p.sleep(1200);
    await p.click(`[...document.querySelectorAll('button')].filter(e => e.offsetParent && e.textContent.trim().startsWith('Why this match')).at(-1)`, { pause: 1200 });
    await p.scroll(200, 900);
    await p.sleep(2600);
  },
};
