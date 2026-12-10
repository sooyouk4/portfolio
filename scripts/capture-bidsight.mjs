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
    await p.sleep(2500);
    // The demo remembers the last view, so start from the cards.
    await p.click("Cards");
    await p.run("window.scrollTo(0, 0)");
    await p.shot("v3-dashboard");

    // The rail by itself: the card that holds the chart.
    const rail = await p.run(`(() => { let el = ${find("Score against closing date")}; while (el && el.getBoundingClientRect().height < 150) el = el.parentElement;
      const r = el.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height }; })()`);
    p.dump("v3-rail", rail);
    await p.shot("v3-rail", rail);

    await p.scheme("dark");
    await p.shot("v3-dashboard-dark");
    await p.scheme("light");

    // A row opens in place. Its summary comes first; "All criteria" holds
    // the score and basis for each of the six.
    await p.run(`document.querySelector('button[aria-label="Open the review"]').click()`);
    await p.sleep(900);
    await p.run(top("Where it scores lowest", "*", 190));
    await p.shot("v3-detail");
    await p.run(`[...document.querySelectorAll('summary')].find(e => e.offsetParent && e.textContent.trim().startsWith('All criteria')).click()`);
    await p.sleep(900);
    await p.run(top("All criteria", "*", 110));
    await p.shot("v3-rationale");
    await p.run(`document.querySelector('button[aria-label="Close the review"], button[aria-expanded="true"][aria-label]')?.click()`);

    await p.run("window.scrollTo(0, 0)");
    await p.click("Table");
    await p.sleep(700);
    await p.run("window.scrollTo(0, 330)");
    await p.shot("v3-table");

    await p.goto(URL + "/portfolio");
    await p.shot("v3-portfolio");

    await p.goto(URL + "/settings");
    await p.shot("v3-calibration");
await p.run(top("Collecting on", "h1,h2,h3", 100));
    await p.shot("v3-keywords");
    await p.run(top("Northwind Ventures — screening documents", "h1,h2,h3", 100));
    await p.shot("v3-rubric");

    // Leave the demo on the cards, as a visitor first finds it.
    await p.goto(URL);
    await p.click("Cards");
  },
};
