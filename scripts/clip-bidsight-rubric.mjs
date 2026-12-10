// Bidsight, a short loop: the rubric's sections in Settings.
//   node scripts/record-demo.mjs scripts/clip-bidsight-rubric.mjs
const sec = (label) => `[...document.querySelectorAll('button')].find(e => e.offsetParent && e.textContent.trim().startsWith(${JSON.stringify(label)}))`;
export default {
  url: "https://spark-labs-internship-demo-bidsight-s5za.vercel.app/settings",
  out: "public/projects/bidsight/clip-rubric",
  bitrate: 2_500_000,
  steps: async (p) => {
    await p.sleep(1500);
    await p.run(`(${sec("Introduction")}).scrollIntoView({ block: "start" }); window.scrollBy(0, -140)`);
    await p.sleep(600);
    await p.start();
    await p.sleep(900);
    await p.click(sec("0-1. Exclusions"), { pause: 2200 });
    await p.click(sec("3. Dedicated headcount"), { pause: 2200 });
    await p.click(sec("4. On-site requirement"), { pause: 2400 });
  },
};
