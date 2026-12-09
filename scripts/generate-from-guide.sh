#!/usr/bin/env bash
# Eleventh round. The reference is art/master/proportion-guide.png, a collage
# built by scripts/make-proportion-guide.mjs — the proportions are already
# right in the reference, so the prompt only has to ask for a clean re-render.
#
#   node scripts/make-proportion-guide.mjs && bash scripts/generate-from-guide.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/directions

PROMPT="THE REFERENCE IMAGE is a rough photo-collage of a capsule-dispensing machine, made to fix its PROPORTIONS. Re-render it as one seamless, flawless photoreal product photograph, keeping EXACTLY the proportions it shows: the very large glass sphere, much wider than the chrome base beneath it; the large capsules, about thirty-five of them, filling the sphere; the small chrome cap flush on the apex of the sphere; the chrome collar; the chrome cylinder with a sculpted S-curve crank handle contained entirely inside its round boss; the modest rectangular collection opening centred beneath the handle with a clear band of chrome between them; and the stepped chrome plinth. Repair everything that is rough in the collage: the pale rectangular patch around the collection opening must become clean continuous polished chrome, the hard horizontal edge across the top of the capsule pile must disappear so the capsules form a natural heap that fills the sphere right up to the cap, the sphere must be one perfect continuous glass form sitting properly in the collar, and the background must be one smooth empty field with no rectangles or seams in it. THE SPHERE IS REAL GLASS, NOT PLASTIC: thick optical crystal with a visibly thick wall, a bright polished edge where it meets the collar, only the faintest cool tint in its thickest edge, one narrow razor-sharp specular highlight down its left curve, and true refraction bending the capsules nearest the edge. The capsules stay warm matte alabaster white, like unglazed porcelain, untinted by the glass, each a two-part sphere with one fine equator seam, no printing. Every metal part is polished chrome, bright and mirror-finished. Straight-on product photograph, camera level with the object's midpoint, no tilt, 100mm lens, object centred and filling about 84 percent of the frame height. Museum vitrine lighting: one large soft softbox high and to the camera's left, one dim cool bounce low right, the light source never visible in frame. Background an empty near-black charcoal void falling off to pure black at the lower right. Soft contact shadow under the plinth. Photoreal product photography at the level of a fine watch campaign. ABSOLUTELY NO text, no letters, no numbers, no logo, no maker's mark, no brand name, no label, no watermark, no people, no hands, no room, no props, no gold, no lens flare."

for id in N1-guided N2-guided; do
  echo "─── $id ───────────────────────────────────────────"
  $HF generate create nano_banana_pro \
    --prompt "$PROMPT" \
    --image-references "art/master/proportion-guide.png" \
    --aspect_ratio "4:5" --resolution "4k" \
    --wait --wait-timeout 10m | tee "$OUT/$id.txt"
done
echo; echo "Done."
