const byText = (text, sel = "*") =>
  `[...document.querySelectorAll(${JSON.stringify(sel)})].find(e => e.offsetParent && e.textContent.trim().startsWith(${JSON.stringify(text)}) && e.childElementCount < 3)`;
export default {
  url: "https://spark-labs-internship-demo-mentor-maching-console.vercel.app/",
  out: "public/projects/mentor-matching-console",
  steps: async (p) => {
    await p.click("Light"); // the theme is remembered between runs
    await p.click("Start matching");
    await p.click("Accelerator — Batch Ops");
    await p.click("2026 Northwind Forge");
    await p.click("Kestrel Studio").catch(() => {}); // the first team is already selected
    await p.click("Run matching");
    await p.sleep(3500);
    // Same framing as the review's "before": first result card at the top.
    await p.run(`(() => { const el = ${byText("Quillbank Studio", "main *")}; el.scrollIntoView({ block: 'start' }); })()`);
    await p.run("window.scrollBy(0,-56); document.querySelector('main')?.scrollBy?.(0,-56)");
    await p.shot("review-cards-now");
  },
};
