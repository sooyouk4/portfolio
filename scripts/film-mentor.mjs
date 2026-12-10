// The Mentor Matching Console in use: pick an applicant, run the match, open
// the reasoning behind the first result.
//   node scripts/record-demo.mjs scripts/film-mentor.mjs
export default {
  url: "https://spark-labs-internship-demo-mentor-maching-console.vercel.app/",
  out: "public/projects/mentor-matching-console/film-match",
  steps: async (p) => {
    await p.run(`(${p.text("Light")})?.click()`);
    await p.sleep(600);
    await p.start();
    await p.sleep(900);
    await p.click(p.text("Start matching"), { pause: 900 });
    await p.click(p.text("Accelerator — Batch Ops"), { pause: 700 });
    await p.click(p.text("2026 Northwind Forge"), { pause: 700 });
    await p.click(p.text("Kestrel Studio"), { pause: 900 }).catch(() => p.sleep(600)); // the first team is already selected
    // All five criteria, as the case study's figures and numbers use.
    for (const axis of ["Solution", "Problem", "Target customer", "Experience"]) await p.click(p.text(axis), { pause: 450 });
    await p.click(p.text("Run matching"), { pause: 3600 });
    await p.reveal(`[...document.querySelectorAll('main *')].find(e => e.offsetParent && e.childElementCount < 3 && e.textContent.trim().startsWith('49 candidates'))`, 120);
    await p.sleep(900);
    await p.click(p.text("Why this match"), { pause: 1400 });
    await p.scroll(260, 1100);
    await p.sleep(1600);
  },
};
