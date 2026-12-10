// AI Usage Portal, a short loop: the division overview, down to each
// project's spend split by model.
//   node scripts/record-demo.mjs scripts/clip-portal-divisions.mjs
export default {
  url: "https://spark-labs-internship-demo-ai-usage-portal-z9lr.vercel.app/admin",
  out: "public/projects/ai-usage-portal/clip-divisions",
  bitrate: 2_500_000,
  steps: async (p) => {
    await p.sleep(2500);
    await p.start();
    await p.sleep(900);
    await p.click(`document.querySelector('button[aria-label="Sort by Agents"]')`, { pause: 1500 });
    await p.click(`document.querySelector('button[aria-label="Sort by Cumulative payments"]')`, { pause: 1500 });
    await p.move(760, 520, 500);
    await p.scroll(330, 1300);
    await p.sleep(1200);
    await p.scroll(420, 1500);
    await p.sleep(2200);
  },
};
