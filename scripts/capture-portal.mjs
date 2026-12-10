// Screens for the AI Usage Portal case study, from the live demo.
//   node scripts/capture-demo.mjs scripts/capture-portal.mjs
const URL = "https://spark-labs-internship-demo-ai-usage-portal-z9lr.vercel.app";
const main = (y) => `(() => { const m = [...document.querySelectorAll('main, [id=main], body *')].find(e => e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientWidth > 800); (m ?? window).scrollTo(0, ${y}); window.scrollTo(0, ${y}); })()`;

export default {
  url: URL,
  out: "public/projects/ai-usage-portal",
  steps: async (p) => {
    // The dashboard shows placeholders until its figures arrive.
    await p.sleep(7000);
    await p.shot("v2-dashboard");
    await p.scheme("dark");
    await p.shot("v2-dashboard-dark");
    await p.scheme("light");
    await p.run(main(690));
    await p.shot("v2-dashboard-2");
    await p.run(main(1120));
    await p.shot("v2-dashboard-3");

    for (const [name, path] of [
      ["v2-approvals", "/admin/approvals"],
      ["v2-stale-keys", "/admin/stale-keys"],
      ["v2-usage", "/usage"],
      ["v2-divisions", "/admin"],
      ["v2-reports", "/reports"],
      ["v2-subscriptions", "/subscriptions"],
      ["v2-projects", "/projects"],
      ["v2-activity", "/admin/activity-log"],
    ]) {
      await p.goto(URL + path);
      await p.sleep(3500);
      await p.shot(name);
    }
    p.dump("v2-links", await p.run("[...new Set([...document.querySelectorAll('a')].map(a => a.getAttribute('href')))]"));
  },
};
