// Bidsight, a short loop: the stat cards filter the list.
//   node scripts/record-demo.mjs scripts/clip-bidsight-filter.mjs
const card = (label) => `[...document.querySelectorAll('button')].find(e => e.offsetParent && e.textContent.trim().startsWith(${JSON.stringify(label)}))`;
export default {
  url: "https://spark-labs-internship-demo-bidsight-s5za.vercel.app",
  out: "public/projects/bidsight/clip-filter",
  bitrate: 2_500_000,
  steps: async (p) => {
    await p.sleep(1500);
    await p.run("window.scrollTo(0, 150)");
    await p.sleep(500);
    await p.start();
    await p.sleep(900);
    await p.click(card("Recommended"), { pause: 2000 });
    await p.click(card("Closing soon"), { pause: 2000 });
    await p.click(card("Going ahead"), { pause: 2000 });
    await p.click(card("All"), { pause: 1600 });
  },
};
