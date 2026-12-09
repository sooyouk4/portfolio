#!/usr/bin/env bash
# Twelfth round: capsule size only. Two readings of "2x bigger":
#   P1 — 2x the ORIGINAL size, i.e. about 1.2x the current master
#   P2 — 2x the CURRENT master
# Each uses a guide from scripts/make-capsule-guide.mjs as its reference.
#
#   bash scripts/generate-capsule-size.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/directions

run () {
  local id="$1" guide="$2" count="$3"
  $HF generate create nano_banana_pro \
    --prompt "THE REFERENCE IMAGE is a rough photo-collage of a capsule-dispensing machine, made to fix the SIZE OF THE CAPSULES inside its glass sphere. Re-render it as one seamless, flawless photoreal product photograph. Keep EVERYTHING outside the capsules exactly as the reference shows it: the same large glass sphere with its small chrome cap flush on the apex, the same chrome collar, the same short chrome cylinder with the S-curve crank handle inside its round boss and the rectangular collection opening close beneath it, the same stepped chrome plinth, the same proportions, the same framing, the same lighting and background. Keep the capsules at EXACTLY the large size the reference shows — $count of them visible — and repair what is rough: they must be complete, perfectly round, sharply focused spheres in a natural loose heap that fills the sphere up to the cap, with no cropped, cut-off or blurred capsules and no hard edge across the pile. The capsules are warm matte alabaster white like unglazed porcelain, each a two-part sphere with one fine crisp equator seam, no printing. THE SPHERE IS REAL GLASS, NOT PLASTIC: thick optical crystal, a bright polished edge where it meets the collar, only the faintest cool tint in its thickest edge, one narrow razor-sharp specular down its left curve, true refraction bending the capsules nearest the edge. Every metal part is polished mirror chrome. Straight-on product photograph, no tilt, 100mm lens. Museum vitrine lighting from a large soft source high on the camera's left, never visible in frame. Empty near-black charcoal background. Photoreal, at the level of a fine watch campaign. ABSOLUTELY NO text, no letters, no numbers, no logo, no brand name, no label, no watermark, no people, no hands, no props, no gold, no lens flare." \
    --image-references "$guide" \
    --aspect_ratio "4:5" --resolution "4k" \
    --wait --wait-timeout 10m > "$OUT/$id.txt" 2>&1
  echo "$id: $(tail -1 "$OUT/$id.txt")"
}

run "P1-capsule-1.2x" "art/master/capsule-guide-a.png" "about twenty-five" &
run "P2-capsule-2x"   "art/master/capsule-guide-b.png" "about ten" &
wait
