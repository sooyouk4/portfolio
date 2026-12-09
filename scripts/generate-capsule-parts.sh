#!/usr/bin/env bash
# The capsule that comes OUT of the machine, as its own renders.
#
# Until now the dispensed capsule was drawn in CSS, and next to a photoreal
# machine it was the least convincing thing on the page. Sooyoung asked for it
# to come from Higgsfield like everything else.
#
#   closed   one capsule, alone, same material and light as the ones in the sphere
#   open     the SAME capsule opened: base below, lid lifted clear above it,
#            a clear gap of background between the two so they can be cut apart
#            and animated as separate layers
#
# `open` is generated from `closed` as its reference, so the two agree.
#
#   bash scripts/generate-capsule-parts.sh closed
#   bash scripts/generate-capsule-parts.sh open

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/capsule
mkdir -p "$OUT"

COMMON="Opaque warm matte white, the soft ivory of unglazed porcelain, perfectly smooth, no printing. Lit by one large soft source high on the camera's left, never visible in frame, with a gentle falloff into shadow on the lower right. The background is PURE FLAT BLACK, completely empty, no floor, no surface, no reflection, no cast shadow, no gradient, no vignette. The object floats. Photoreal product photograph at the level of a fine watch campaign, razor sharp, 100mm lens. ABSOLUTELY NO text, no letters, no numbers, no logo, no brand name, no label, no watermark, no people, no hands, no props, no lens flare."

case "${1:-}" in
  closed)
    $HF generate create nano_banana_pro \
      --prompt "THE REFERENCE IMAGE shows a capsule machine whose glass sphere is full of white capsules. Render ONE of those capsules, alone, large, centred, filling about 60 percent of the frame width: a perfect sphere made of two hemispherical halves that meet at one fine crisp seam running exactly HORIZONTALLY around its equator. Straight-on view, camera level with the seam, so the seam is a straight horizontal line across the middle. Same material, same colour and same lighting as the capsules in the reference. $COMMON" \
      --image-references "art/master/machine-master-ref.png" \
      --aspect_ratio "1:1" --resolution "4k" \
      --wait --wait-timeout 10m 2>&1 | tee "$OUT/closed.txt"
    ;;
  open)
    $HF generate create nano_banana_pro \
      --prompt "THE REFERENCE IMAGE shows a closed two-part capsule. Render THE SAME capsule OPENED, as two separate hollow hemispherical shells, same material, same colour, same lighting, same size. THE BASE: the lower half, sitting upright in the lower part of the frame like a bowl, seen from very slightly above so a thin ellipse of its hollow interior and its clean thin rim are visible. THE LID: the upper half, floating in the upper part of the frame directly above the base, upright like a dome, tilted back a little so a sliver of its hollow underside and thin rim shows. There is a WIDE CLEAR GAP OF EMPTY BLACK between the lid and the base — they do not touch or overlap anywhere. Both shells are thin-walled, hollow and EMPTY: nothing inside them. $COMMON" \
      --image-references "art/capsule/closed-ref.png" \
      --aspect_ratio "4:5" --resolution "4k" \
      --wait --wait-timeout 10m 2>&1 | tee "$OUT/open.txt"
    ;;
  *) echo "usage: $0 closed|open"; exit 1 ;;
esac
