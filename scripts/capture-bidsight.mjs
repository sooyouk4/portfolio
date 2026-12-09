// Screens for the Bidsight case study, from the live demo.
//   node scripts/capture-demo.mjs scripts/capture-bidsight.mjs
const URL = "https://spark-labs-internship-demo-bidsight-s5za.vercel.app";
const find = (text, sel = "*") =>
  `[...document.querySelectorAll(${JSON.stringify(sel)})].find(e => e.offsetParent && e.textContent.trim().startsWith(${JSON.stringify(text)}) && e.childElementCount < 4)`;
const top = (text, sel, gap = 90) =>
  `(() => { const el = ${find(text, sel)}; if (!el) return false; window.scrollTo(0, el.getBoundingClientRect().top + scrollY - ${gap}); return true; })()`;

export default {
  url: URL,
  out: "public/projects/bidsight",
  steps: async (p) => {
    await p.sleep(1500);
    await p.shot("v2-dashboard");

    // The rail by itself: the card that holds the chart.
    const rail = await p.run(`(() => { let el = ${find("Score against closing date")}; while (el && el.getBoundingClientRect().height < 150) el = el.parentElement;
      const r = el.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height }; })()`);
    p.dump("v2-rail", rail);
    await p.shot("v2-rail", rail);

    await p.scheme("dark");
    await p.shot("v2-dashboard-dark");
    await p.scheme("light");

    await p.click("Show detail");
    await p.sleep(900);
    p.dump("v2-detail-text", await p.run("document.querySelector('main').innerText.slice(0, 6000)"));
    await p.run("window.scrollTo(0, 330)");
    await p.shot("v2-detail");
    await p.run(top("Screening rationale", "*", 110));
    await p.shot("v2-rationale");
    await p.click("Hide detail");

    await p.run("window.scrollTo(0, 0)");
    await p.click("Table");
    await p.sleep(700);
    await p.run("window.scrollTo(0, 330)");
    await p.shot("v2-table");

    await p.goto(URL + "/portfolio");
    await p.shot("v2-portfolio");

    await p.goto(URL + "/settings");
    await p.shot("v2-calibration");
await p.run(top("Collecting on", "h1,h2,h3", 100));
    await p.shot("v2-keywords");
    await p.run(top("Northwind Ventures — screening documents", "h1,h2,h3", 100));
    await p.shot("v2-rubric");
  },
};
