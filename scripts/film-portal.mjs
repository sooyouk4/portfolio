// The AI Usage Portal in use: the dashboard and its notice, then the report
// and the reconciliation under it.
//   node scripts/record-demo.mjs scripts/film-portal.mjs
const link = (href) => `[...document.querySelectorAll('a[href="${href}"]')].find(e => e.offsetParent)`;
export default {
  url: "https://spark-labs-internship-demo-ai-usage-portal-z9lr.vercel.app",
  out: "public/projects/ai-usage-portal/film-reports",
  steps: async (p) => {
    await p.sleep(1500);
    await p.start();
    await p.sleep(1200);
    await p.move(760, 430, 700);
    await p.scroll(640, 1500);
    await p.sleep(1500);
    await p.scroll(460, 1300);
    await p.sleep(1500);
    await p.click(link("/reports"), { pause: 2200 });
    await p.move(820, 480, 600);
    await p.scroll(520, 1500);
    await p.sleep(2200);
  },
};
