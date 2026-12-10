// The three arrangements considered for the pictures under a case study's
// brief, as a short film. The page is drawn to the measurements of the
// Figma frames (file xvEUthg7NiYzytNqEwiKot, page "Case study", A/B/C).
//   node scripts/record-demo.mjs scripts/clip-glance-layouts.mjs
export default {
  url: new URL("../art/glance-layouts.html", import.meta.url).href,
  out: "public/projects/portfolio/clip-glance",
  bitrate: 2_500_000,
  steps: async (p) => {
    await p.sleep(800);
    await p.start();
    await p.sleep(2600);
    await p.run("show(1)");
    await p.sleep(1700);
    await p.run("slide(1)");
    await p.sleep(1900);
    await p.run("slide(2)");
    await p.sleep(1900);
    await p.run("show(2)");
    await p.sleep(1800);
    await p.run("pick(1)");
    await p.sleep(1500);
    await p.run("pick(2)");
    await p.sleep(1700);
    await p.run("pick(0); slide(0); show(0)");
    await p.sleep(900);
  },
};
