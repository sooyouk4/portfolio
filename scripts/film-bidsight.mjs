// Bidsight in use: open a tender to its screening rationale, then switch the
// list to the table.
//   node scripts/record-demo.mjs scripts/film-bidsight.mjs
const el = (text) => `[...document.querySelectorAll('main *')].find(e => e.offsetParent && e.childElementCount < 4 && e.textContent.trim().startsWith(${JSON.stringify(text)}))`;
export default {
  url: "https://spark-labs-internship-demo-bidsight-s5za.vercel.app",
  out: "public/projects/bidsight/film-rationale",
  steps: async (p) => {
    await p.start();
    await p.sleep(1200);
    await p.click(p.text("Show detail"), { pause: 1300 });
    await p.reveal(el("Screening rationale"), 130);
    await p.sleep(2400);
    await p.scroll(360, 1300);
    await p.sleep(1800);
    await p.click(p.text("Hide detail"), { pause: 800 });
    await p.scroll(-3000, 900);
    await p.click(p.text("Table"), { pause: 1200 });
    await p.scroll(330, 1100);
    await p.sleep(1800);
  },
};
