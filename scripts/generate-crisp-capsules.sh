#!/usr/bin/env bash
# The capsules in the sphere read as painted when the opening zoom brings them
# close: soft surfaces, wobbly hand-drawn seams. The machine itself is settled
# (R2) and must not change — only the capsules are re-rendered, to the standard
# of the single capsule in art/capsule/closed.png.
#
#   bash scripts/generate-crisp-capsules.sh S1
set -euo pipefail
cd "$(dirname "$0")/.."
./node_modules/.bin/higgsfield generate create nano_banana_pro \
  --prompt "THE FIRST REFERENCE IMAGE is a finished product photograph of a capsule machine and must be reproduced EXACTLY: the same glass sphere with its small chrome cap, the same chrome collar, cylinder, S-curve crank handle in its round boss, rectangular collection opening and stepped plinth, the same proportions, the same framing, the same lighting, the same near-black background, the same number of capsules in the same positions with the same empty glass above the heap. Change ONE thing only: the SURFACE QUALITY of the capsules inside the sphere. THE SECOND REFERENCE IMAGE shows exactly how each capsule must look: a geometrically PERFECT sphere, precision injection-moulded, with one razor-thin, perfectly straight, perfectly even seam around its equator, a flawless smooth matte ivory-white surface with a fine satin sheen, crisp clean edges and true photographic sharpness. In the first image the capsules look hand-sculpted and painted, with soft lumpy surfaces and wobbly uneven seams: replace that with real, manufactured, tack-sharp capsules like the second reference, each seam at its own natural random angle, each casting a soft real contact shadow on its neighbours, seen through real glass with subtle refraction at the sphere's edge. Everything in sharp focus, no blur, no painterly texture, no illustration look. Photoreal macro product photography, 100mm lens, f/11. ABSOLUTELY NO text, no letters, no numbers, no logo, no brand name, no label, no watermark, no people, no hands, no props, no lens flare." \
  --image-references "art/master/machine-R2-ref.png" \
  --image-references "art/capsule/closed-ref.png" \
  --aspect_ratio "4:5" --resolution "4k" \
  --wait --wait-timeout 10m > "art/directions/$1.txt" 2>&1
tail -1 "art/directions/$1.txt"
