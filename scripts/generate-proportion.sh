#!/usr/bin/env bash
# Tenth round. L1 (polished chrome, no top disc) approved, with five
# proportion and material notes from Sooyoung:
#
#   1. collection opening → about 3/4 of its current size; it is too big
#   2. crank handle → the S-curve currently overhangs its round boss; it must
#      fit entirely inside the circle
#   3. capsules → about 1.7x bigger; fewer of them is fine
#   4. glass sphere → about 1/3 bigger
#   5. the sphere must read as real GLASS, not plastic
#
# Note 5 is the one that matters most and is hardest to say in words, so it
# gets the most prompt weight: thickness at the rim, a cool edge where the
# glass is deepest, a sharp specular, and refraction visible where the
# capsules meet the curve. Plastic has none of those.
#
#   bash scripts/generate-proportion.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/directions

FORM="A capsule-dispensing machine. THE REFERENCE IMAGE gives the object, its polished chrome material and its lighting, and all of that is kept: a clear glass sphere closed at its apex by a small neat chrome cap flush against the glass, no posts and no floating plate above it; a chrome collar beneath the sphere; a chrome cylinder below that carrying a sculpted crank handle on a round boss with a rectangular collection opening centred beneath it; and a stepped chrome plinth. FIVE PROPORTION AND MATERIAL CHANGES, and nothing else about the object changes."

CHANGES="ONE: the glass sphere is noticeably LARGER, about one third bigger relative to the chrome base than in the reference, so it dominates the object even more. TWO: the capsules inside are much LARGER, roughly one and three quarter times their size in the reference — big, generous spheres, and far fewer of them, perhaps thirty or forty rather than a hundred; they still fill the sphere completely with no empty space or dark void, but as a loose pile of large spheres rather than a dense mass of small ones. THREE: the rectangular collection opening is SMALLER, about three quarters of its size in the reference — still clearly large enough for a capsule to pass, but more modest. FOUR: the sculpted S-curve crank handle must fit ENTIRELY INSIDE the circular boss it is mounted on, contained within that circle with a margin all around; at present it overhangs the circle's edge, and it must not. It is still a handle a hand grips and turns, standing proud of the boss."

GLASS="FIVE, and most important: THE SPHERE MUST READ AS REAL GLASS, NOT PLASTIC. Thick optical crystal: a visibly thick wall with a bright polished edge at the rim where it meets the chrome collar, a faint cool green-blue tint in the deepest part of the glass, one narrow razor-sharp specular highlight down its left curve and a second smaller one, and genuine refraction where the capsules meet the curve so that the ones at the edge are visibly bent, displaced and compressed by the glass. Crisp, heavy, expensive — the glass of a museum vitrine or a fine decanter. Not a thin moulded plastic shell, not a dull matte bubble, no soft blurry edges."

CAPSULES="The capsules are matte alabaster, the surface of unglazed porcelain rather than plastic, each a two-part sphere with one fine crisp equator seam. All identical, one colour, no printing."

CAMERA="Straight-on product photograph, camera level with the object's midpoint, no tilt, no perspective distortion, 100mm macro lens. Object centred, filling about 82 percent of the frame height."

LIGHT="Museum vitrine lighting. One large soft softbox high and to the camera's left, one dim cool bounce low on the right. Background is an empty near-black charcoal void falling off smoothly to pure black at the lower right. Deep blacks, no grey haze, and the light source itself is never visible in frame. Soft contact shadow under the plinth."

FINISH="Photoreal product photography at the level of a fine watch campaign. Physically accurate materials, immaculate surfaces. Restrained and serious — a designed object, not a toy, and NOT a vintage American gumball machine. ABSOLUTELY NO text, no letters, no words, no numbers, no logo, no maker's mark, no brand name, no label, no watermark. No people, no hands, no room, no window, no shelf, no floor line, no horizon, no props, no gold, no coloured gels, no lens flare."

run () {
  echo "─── $1 ───────────────────────────────────────────"
  $HF generate create nano_banana_pro \
    --prompt "$FORM $CHANGES $GLASS $CAPSULES $2 $CAMERA $LIGHT $FINISH" \
    --image-references "art/master/L1-ref.png" \
    --aspect_ratio "4:5" --resolution "4k" \
    --wait --wait-timeout 10m | tee "$OUT/$1.txt"
}

run "M1-glass" ""
run "M2-glass" "The glass is especially thick and heavy, its wall clearly several millimetres deep, and the refraction at the edges of the sphere is pronounced."

echo; echo "Done."
