#!/usr/bin/env bash
# Eighth round. J2 approved, with three corrections from Sooyoung:
#
#   1. Delete the small window on the left. It was the opened-capsule counter,
#      and baking it into the render was wrong anyway: the number has to change
#      as capsules are opened, so it belongs on the page as live HTML type, not
#      in a static image. Removing it also makes the face symmetrical.
#   2. The collection opening currently collides with the crank handle.
#   3. Lengthen the cylinder slightly so the two can separate, with the crank
#      above and the opening below — both on the dead centre line, differing
#      only in height.
#
#   bash scripts/generate-final.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/directions

FORM="A capsule-dispensing machine. THE REFERENCE IMAGE gives the object and must be followed closely: a large clear glass sphere packed completely full of matte alabaster capsules, a flat circular matte nickel disc lid on four slender posts above it, a rounded matte nickel collar beneath the sphere, a cylinder below that, and a stepped two-tier matte charcoal plinth. Keep that silhouette, those proportions, that soft matte brushed nickel and that lighting."

FACE="THREE CHANGES TO THE FRONT OF THE CYLINDER, and nothing else about the machine changes. FIRST: there is NO counter window and NO small rectangular window anywhere on the machine — the face on the left is completely plain, unbroken nickel. SECOND: make the cylinder slightly TALLER than in the reference, so its front face has more room. THIRD: the sculpted crank handle on its round boss sits on the vertical CENTRE line in the UPPER half of that face, and the plain rectangular collection opening sits on the SAME vertical CENTRE line in the LOWER half, directly beneath it, with a clear band of untouched nickel between them so that the two never touch or overlap. Both are perfectly centred left to right; they differ only in height. The face is strictly symmetrical about the centre line."

HANDLE="The crank handle is a sculpted grip with a soft S-curve wave profile machined from solid matte nickel — the part a hand grips and turns — mounted on a plain round boss that projects from the body, with the handle standing further proud of the boss. No angular housing, no faceted bezel, no bracket, no surround, no hinged door."

CAMERA="Straight-on product photograph, camera level with the object's midpoint, no tilt, no perspective distortion, 100mm macro lens. Object centred, filling about 80 percent of the frame height."

LIGHT="Museum vitrine lighting. One large soft softbox high and to the camera's left, one dim cool bounce low on the right, one narrow crisp specular running down the left curve of the glass. Background is an empty near-black charcoal void falling off smoothly to pure black at the lower right. Deep blacks, no grey haze, and the light source itself is never visible in frame. Soft contact shadow under the plinth."

FINISH="Photoreal product photography at the level of a fine watch campaign. Physically accurate materials, immaculate surfaces. Restrained and serious — a designed object, not a toy, and NOT a vintage American gumball machine. ABSOLUTELY NO text, no letters, no words, no numbers, no logo, no maker's mark, no brand name, no label, no watermark. No people, no hands, no room, no window, no shelf, no floor line, no horizon, no props, no gold, no polished mirror chrome, no coloured gels, no lens flare."

run () {
  echo "─── $1 ───────────────────────────────────────────"
  $HF generate create nano_banana_pro \
    --prompt "$FORM $FACE $2 $HANDLE $CAMERA $LIGHT $FINISH" \
    --image-references "art/directions/J2-crank-centre.png" \
    --aspect_ratio "4:5" --resolution "4k" \
    --wait --wait-timeout 10m | tee "$OUT/$1.txt"
}

run "K1-final" "The cylinder is about one fifth taller than in the reference."
run "K2-final-taller" "The cylinder is about one third taller than in the reference, giving a generous band of plain nickel between the crank handle and the collection opening below it."

echo; echo "Done."
