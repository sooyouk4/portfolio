#!/usr/bin/env bash
# Fourth round. Why this one is built differently:
#
# Round F passed E's own render in as the image reference and asked for a long
# list of corrections. Almost none of them landed — the model anchored to the
# reference's composition and overrode the text. Packing the globe full,
# narrowing the pedestal and removing the front bracket were all ignored in F1
# and F2; F3 took the "packed full" instruction and in exchange threw away the
# cap entirely.
#
# Lesson: a strong image reference wins against prose corrections. So:
#   G1 and G3 carry NO image reference at all — the object is written from
#      scratch, now that we know exactly what it should be.
#   G2 goes back to the ORIGINAL photograph rather than to E, because that
#      photograph already has the two things E lost: a globe packed to the top,
#      and a pedestal narrower than the sphere.
#
# The reference is used for form only. Text, logos and branding are forbidden
# in every prompt — the original carries a maker's name on the glass and none
# of it may be reproduced.
#
#   bash scripts/generate-pedestal.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/directions
mkdir -p "$OUT"

CAPSULES="The glass sphere is packed completely full of capsules, right up to the very top, with no empty space and no dark void anywhere inside — a dense solid mass of pale spheres pressing against the glass on every side. The capsules are matte alabaster, the surface of unglazed porcelain rather than plastic, each a two-part sphere with one fine crisp equator seam. All identical, one colour, no printing."

CAMERA="Straight-on product photograph, camera level with the object's midpoint, no tilt, no perspective distortion, 100mm macro lens. Object centred, filling about 80 percent of the frame height."

LIGHT="Museum vitrine lighting. One large soft softbox high and to the camera's left, one dim cool bounce low on the right, and a single narrow crisp specular highlight running down the left curve of the glass. Background is an empty near-black charcoal void, about #111113, with a long smooth falloff into pure black at the lower right. Deep blacks, no grey haze. A soft contact shadow under the base."

FINISH="Photoreal product photography at the level of a fine watch or a luxury fragrance campaign. Physically accurate materials, immaculate surfaces, no dust. Restrained and serious — a designed object, not a toy, and NOT a vintage American gumball machine. ABSOLUTELY NO text, no letters, no words, no numbers, no logo, no maker's mark, no brand name, no label, no watermark. No people, no hands, no room, no window, no shelf, no floor line, no horizon, no props, no gold, no polished mirror chrome, no coloured gels, no lens flare."

gen () {
  local id="$1" body="$2" ref="${3:-}"
  echo "─── $id ───────────────────────────────────────────"
  if [ -n "$ref" ]; then
    $HF generate create nano_banana_pro \
      --prompt "$body $CAPSULES $CAMERA $LIGHT $FINISH" \
      --image-references "$ref" \
      --aspect_ratio "4:5" --resolution "4k" \
      --wait --wait-timeout 10m | tee "$OUT/$id.txt"
  else
    $HF generate create nano_banana_pro \
      --prompt "$body $CAPSULES $CAMERA $LIGHT $FINISH" \
      --aspect_ratio "4:5" --resolution "4k" \
      --wait --wait-timeout 10m | tee "$OUT/$id.txt"
  fi
}

# G1 — the column. The pedestal becomes a slim machined cylinder, the way a
#      museum mounts a single object. No reference image.
gen "G1-column" \
"A capsule-dispensing machine designed as a gallery object. A large perfectly spherical globe of thick clear optical crystal, with a visible polished rim where it opens. On top of the sphere, a thin flat disc of soft matte brushed nickel — a lid, not a mushroom cap — resting on four very slender nickel posts. The sphere sits on a SLIM CYLINDRICAL COLUMN of soft matte brushed nickel, noticeably narrower than the sphere's diameter and about as tall as the sphere is wide, so the sphere clearly dominates the object. The column carries exactly three things on its front, aligned on one vertical centre line with generous even spacing: a large deeply knurled matte nickel rotary dial near the top, a small dark recessed rectangular counter window below it, and a clean rectangular collection opening at the bottom. Nothing else — no bracket, no lever, no flap, no hinge. The column stands on a low matte charcoal disc. Every metal edge is precisely machined with a fine chamfer catching one thin highlight."

# G2 — faithful to the original photograph's proportions, in matte nickel.
gen "G2-faithful" \
"Take the form, proportions and construction of the reference machine exactly: a large clear glass sphere packed full, a shallow domed cap on top held by slender posts, and a compact pedestal body below that is narrower than the sphere. Keep that silhouette. But render every metal part in soft matte brushed nickel with a fine directional grain — satin, completely non-reflective, no mirror chrome anywhere. Replace the front mechanism with exactly three clean elements: a large deeply knurled matte nickel rotary dial at the left, a small dark recessed rectangular counter window at the right, and a plain rectangular collection opening below them. No bracket, no lever, no flap. The body is matte off-white lacquer, the colour and finish of a Braun appliance, with a single hairline seam. The base is a low matte charcoal plate." \
"art/ref/globe-machine.png"

# G3 — almost no body at all: the sphere resting in a machined collar.
gen "G3-collar" \
"A capsule-dispensing machine reduced to almost nothing. A large perfectly spherical globe of thick clear optical crystal, packed full, resting in a shallow machined collar of soft matte brushed nickel that grips only the bottom quarter of the sphere. On top, a thin flat matte nickel disc on four slender posts. Beneath the collar, a short squat cylinder — much shorter than the sphere is tall — carrying only a large deeply knurled matte nickel rotary dial on its left and a plain rectangular collection opening on its right, with a small dark recessed counter window between them. The whole thing stands on a stepped two-tier matte charcoal plinth, like a watch display stand. Extremely minimal: the sphere is almost the entire object and the mechanism is the smallest thing that could possibly work."

echo
echo "Done. Results in $OUT/"
