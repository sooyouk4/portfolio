// Screens for the Mentor Matching Console case study, from the live demo.
//   node scripts/capture-demo.mjs scripts/capture-mentor.mjs
const byText = (text, sel = "*") =>
  `[...document.querySelectorAll(${JSON.stringify(sel)})].find(e => e.offsetParent && e.textContent.trim().startsWith(${JSON.stringify(text)}) && e.childElementCount < 3)`;
const view = (text, sel, block = "start") =>
  `(() => { const el = ${byText(text, sel)}; if (!el) return false; el.scrollIntoView({ block: ${JSON.stringify(block)} }); return true; })()`;

export default {
  url: "https://spark-labs-internship-demo-mentor-maching-console.vercel.app/",
  out: "public/projects/mentor-matching-console",
  steps: async (p) => {
    await p.click("Light"); // the theme is remembered between runs
    await p.shot("v3-home");

    await p.click("Start matching");
    await p.click("Accelerator — Batch Ops");
    await p.click("2026 Northwind Forge");
    await p.click("Kestrel Studio").catch(() => {}); // the first team is already selected
    for (const axis of ["Solution", "Problem", "Target customer", "Experience"]) await p.click(axis);
    await p.run(view("Matching criteria", "*"));
    await p.shot("v3-criteria");

    await p.click("Run matching");
    await p.sleep(3500);
    await p.run(view("49 candidates", "*"));
    await p.run("window.scrollBy(0,-90); document.querySelector('main')?.scrollBy?.(0,-90)");
    await p.shot("v3-ranked");

    await p.click("Why this match");
    await p.sleep(600);
    await p.run(view("Quillbank Studio", "main *"));
    await p.run("window.scrollBy(0,-110); document.querySelector('main')?.scrollBy?.(0,-110)");
    await p.shot("v3-why");
    await p.click("Why this match");

    // The look-alike: same method words, different market.
    await p.run(`(() => { const name = ${byText("Lumen Atelier", "main *")}; let card = name; while (card && !/Why this match/.test(card.textContent)) card = card.parentElement;
      [...card.querySelectorAll('button')].find(b => b.textContent.trim() === 'Why this match').click(); name.scrollIntoView({ block: 'start' }); })()`);
    await p.run("window.scrollBy(0,-110); document.querySelector('main')?.scrollBy?.(0,-110)");
    await p.sleep(600);
    await p.shot("v3-lookalike");

    // Turn one criterion off after a run: the stale-results notice.
    await p.click("Experience");
    await p.run(view("Matching criteria", "*"));
    await p.shot("v3-stale");

    await p.click("Home");
    await p.click("Dark");
    await p.run("window.scrollTo(0, 0); document.querySelectorAll('main, main *').forEach((e) => { if (e.scrollTop) e.scrollTop = 0; })");
    await p.shot("v3-home-dark");
    await p.click("Light"); // leave the demo as a visitor first finds it
  },
};
