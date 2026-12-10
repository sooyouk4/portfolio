// Mentor Matching Console, a short loop: the Home screen switched to dark
// and back.
//   node scripts/record-demo.mjs scripts/clip-mentor-dark.mjs
export default {
  url: "https://spark-labs-internship-demo-mentor-maching-console.vercel.app/",
  out: "public/projects/mentor-matching-console/clip-dark",
  bitrate: 2_500_000,
  steps: async (p) => {
    await p.run(`(${p.text("Light")})?.click()`);
    await p.sleep(600);
    await p.start();
    await p.sleep(1000);
    await p.click(p.text("Dark"), { pause: 2600 });
    await p.click(p.text("Light"), { pause: 1800 });
  },
};
