#!/usr/bin/env bash
# Fifth round: the turning mechanism PROJECTS from the face.
#
# Sooyoung's note: the flush dial is wrong, the turn mechanism should stand
# proud of the body. The reference crop (art/ref/mechanism.png, cut from the
# original photograph) shows exactly that — a faceted metal housing that juts
# out from the face with a large round turn knob set into it, chamfered on
# every side, with a hinged collection door below it.
#
# Two references per call, each supplying one thing, and the prompt says which
# is which. Round F showed that a reference beats prose; this round uses that
# rather than fighting it — the form comes from one image, the mechanism from
# the other, and the text only has to say how they join.
#
#   bash scripts/generate-mechanism.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
MECH=art/ref/mechanism.png
OUT=art/directions
mkdir -p "$OUT"

MECHANISM="THE SECOND REFERENCE IMAGE shows the turning mechanism, and the machine must use that mechanism. It is a faceted metal housing that PROJECTS OUTWARD from the face of the body, standing clearly proud of the surface, its sides cut into flat chamfered facets that each catch the light differently. Set into the centre of that housing is a large round turn knob with a sculpted grip. Directly below the housing, a small hinged collection door of the same metal, also standing proud. The whole assembly reads as one solid machined block bolted to the face — heavy, mechanical, the one part of the object a hand actually touches. Render it in the same soft matte brushed nickel as the rest of the metal: satin, fine directional grain, no mirror chrome, no polish."

CAPSULES="The glass sphere is packed completely full of capsules right to the very top, no empty space, no dark void inside. The capsules are matte alabaster, the surface of unglazed porcelain, each a two-part sphere with one fine crisp equator seam. All identical, one colour, no printing."

CAMERA="Straight-on product photograph, camera level with the object's midpoint, no tilt, no perspective distortion, 100mm macro lens. Object centred, filling about 80 percent of the frame height."

LIGHT="Museum vitrine lighting. One large soft softbox high and to the camera's left, one dim cool bounce low on the right, one narrow crisp specular running down the left curve of the glass. Background is an empty near-black charcoal void, about #111113, falling off smoothly to pure black at the lower right. Deep blacks, no grey haze. Soft contact shadow under the base."

FINISH="Photoreal product photography at the level of a fine watch campaign. Physically accurate materials, immaculate surfaces. Restrained and serious — a designed object, not a toy, and NOT a vintage American gumball machine. ABSOLUTELY NO text, no letters, no words, no numbers, no logo, no maker's mark, no brand name, no label, no watermark. No people, no hands, no room, no window, no shelf, no floor line, no horizon, no props, no gold, no polished mirror chrome, no coloured gels, no lens flare."

gen () {
  local id="$1" form_ref="$2" body="$3"
  echo "─── $id ───────────────────────────────────────────"
  $HF generate create nano_banana_pro \
    --prompt "$body $MECHANISM $CAPSULES $CAMERA $LIGHT $FINISH" \
    --image-references "$form_ref" \
    --image-references "$MECH" \
    --aspect_ratio "4:5" --resolution "4k" \
    --wait --wait-timeout 10m | tee "$OUT/$id.txt"
}

# H1 — the collar form, which packed the sphere best, with the projecting mechanism.
gen "H1-collar-mech" "art/directions/G3-collar.png" \
"THE FIRST REFERENCE IMAGE is the machine's form and must be followed exactly: a large clear glass sphere resting in a shallow matte nickel collar, a thin flat nickel disc on slender posts above it, a short squat cylinder below the collar, and a stepped two-tier matte charcoal plinth. Keep that silhouette, those proportions and those materials. Change only the front of the cylinder, as follows."

# H2 — the column form, the more gallery-like of the two.
gen "H2-column-mech" "art/directions/G1-column.png" \
"THE FIRST REFERENCE IMAGE is the machine's form and must be followed exactly: a large clear glass sphere, a thin flat nickel disc on slender posts above it, and a slim machined nickel column below it that is narrower than the sphere, standing on a low matte charcoal disc. Keep that silhouette, those proportions and those materials. Change only the front of the column, as follows. A small dark recessed rectangular counter window stays on the column below the mechanism."

echo
echo "Done. Results in $OUT/"
