// Bidsight in use: open a tender in place, open its criteria, then switch the
// list to the table.
//   node scripts/record-demo.mjs scripts/film-bidsight.mjs
const el = (text) => `[...document.querySelectorAll('main *')].find(e => e.offsetParent && e.childElementCount < 4 && e.textContent.trim().startsWith(${JSON.stringify(text)}))`;
export default {
  url: "https://spark-labs-internship-demo-bidsight-s5za.vercel.app",
  out: "public/projects/bidsight/film-rationale",
  steps: async (p) => {
    await p.start();
    await p.sleep(1200);
    await p.click(p.text("National Founder Accelerator", "button"), { pause: 1300, at: [0.3, 0.5] });
    await p.reveal(el("Where it scores lowest"), 190);
    await p.sleep(2000);
    await p.click(`[...document.querySelectorAll('summary')].find(e => e.offsetParent && e.textContent.trim().startsWith('All criteria'))`, { pause: 1000 });
    await p.reveal(el("All criteria"), 130);
    await p.sleep(2800);
    await p.scroll(-3000, 900);
    await p.click(p.text("Table"), { pause: 1200 });
    await p.scroll(330, 1100);
    await p.sleep(1800);
  },
};
