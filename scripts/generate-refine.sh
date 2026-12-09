#!/usr/bin/env bash
# Third round: taking the matte-nickel globe machine up a level.
#
# Diagnosis of what kept E from reading as a luxury object, and what each
# prompt below fixes:
#
#   · the globe was only half full, leaving a murky void above the capsules —
#     the single biggest cheapening factor. The reference is packed to the top.
#   · the metal was flat grey with no depth: no chamfer, no machined edge
#     catching light, so it read as moulded rather than milled.
#   · the front carried an angular bracket and a flap — hardware, not jewellery.
#   · the pedestal was squat and as wide as the globe, so nothing dominated.
#   · the capsules looked like plastic rather than unglazed porcelain.
#
# Each variant keeps the same object and changes ONE material argument, so the
# comparison is about finish, not about three different machines.
#
#   bash scripts/generate-refine.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
REF=art/directions/E-globe-matte.png
OUT=art/directions
mkdir -p "$OUT"

FORM="Keep the object from the reference image: a large perfectly spherical clear glass globe on a pedestal body, a shallow domed cap on top of the globe held by four slender posts, a round knurled rotary dial on the front of the body at the left, a small recessed rectangular counter window at the right, a clean rectangular collection opening below the dial, and a plinth base. Same object, better made."

FIXES="Corrections to the reference: the glass sphere must be packed COMPLETELY FULL of capsules right to the very top, with no empty space and no dark void inside — a dense solid mass of pale spheres pressing against the glass on every side. The glass is thick optical crystal with a visible polished rim at its opening and a faint cool edge where it is thickest. Make the pedestal body NARROWER than the sphere's diameter and a little taller, so the sphere clearly dominates the object. Remove the angular bracket and the hanging flap around the front mechanism entirely: the face carries only the circular dial, the rectangular counter window and the rectangular opening, aligned to one another with generous even margins. Every metal edge is precisely machined with a fine chamfer that catches one thin highlight."

CAPSULES="The capsules are matte alabaster, the surface of unglazed porcelain rather than plastic, each a two-part sphere with one fine crisp equator seam. All identical, one colour, no printing, no pattern."

CAMERA="Straight-on product photograph, camera level with the object's midpoint, no tilt, no perspective distortion, 100mm macro lens, shallow but sufficient depth of field. Object centred, filling about 78 percent of the frame height."

LIGHT="Museum vitrine lighting. One large soft softbox high and to the camera's left, a single dim cool bounce low on the right, and one narrow crisp specular highlight running down the left of the glass sphere. Background is an empty near-black charcoal void, about #111113, with a long smooth falloff into pure black at the lower right. Deep blacks, no grey haze. Soft contact shadow under the plinth."

FINISH="Photoreal product photography at the level of a fine watch or a luxury fragrance campaign. Physically accurate materials, immaculate surfaces, no dust, no fingerprints. Restrained and serious — a designed object, not a toy, not a vintage gumball machine. ABSOLUTELY NO text of any kind, no letters, no words, no numbers, no logo, no maker's mark, no brand name, no label, no watermark. No people, no hands, no room, no window, no shelf, no floor line, no horizon, no props, no gold, no polished mirror chrome, no coloured gels, no lens flare."

gen () {
  local id="$1" material="$2"
  echo "─── $id ───────────────────────────────────────────"
  $HF generate create nano_banana_pro \
    --prompt "$FORM $FIXES $material $CAPSULES $CAMERA $LIGHT $FINISH" \
    --image-references "$REF" \
    --aspect_ratio "4:5" \
    --resolution "4k" \
    --wait --wait-timeout 10m \
    | tee "$OUT/$id.txt"
}

# F1 — warm. Champagne nickel, the register of a fine instrument case.
gen "F1-champagne" \
"Material: every metal part is warm champagne-toned brushed nickel with a fine directional grain, satin and completely non-reflective, the colour of brushed titanium with a trace of warmth. The plinth is the same metal, a low disc. The capsules are warm bone white."

# F2 — cool. Satin stainless, surgical, a stepped plinth like a watch stand.
gen "F2-surgical" \
"Material: every metal part is cool satin stainless steel with an extremely fine bead-blasted texture, surgical and precise, no warmth and no mirror finish. The plinth is a stepped two-tier charcoal base like a watch display stand, matte. The capsules are cool bone white, very slightly grey."

# F3 — the most Braun: a lacquered body, metal reserved for the dial and rim.
gen "F3-lacquer" \
"Material: the pedestal body is deep matte off-white lacquer, the colour and finish of a Braun appliance, with one hairline seam and no metal panelling at all. Metal appears ONLY on the knurled dial, the thin rim around the counter window, the rim around the opening, and the posts holding the cap — all in soft matte nickel. The plinth is a low matte charcoal disc. The capsules are warm bone white."

echo
echo "Done. Results in $OUT/"
