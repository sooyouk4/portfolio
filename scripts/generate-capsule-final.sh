#!/usr/bin/env bash
# Thirteenth round. Decisions from Sooyoung: capsules stay opaque warm white
# (transparent dropped), size midway between P1 and P2 (1.55x the O1 master),
# and the sphere is NOT packed to the top — a little empty glass above the heap.
# Reference: node scripts/make-capsule-guide.mjs 1.55 art/master/capsule-guide-mid.png 170
#
#   bash scripts/generate-capsule-final.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/directions

run () {
  $HF generate create nano_banana_pro \
    --prompt "THE REFERENCE IMAGE is a rough photo-collage of a capsule-dispensing machine, made to fix the SIZE of the capsules inside its glass sphere and HOW FULL the sphere is. Re-render it as one seamless, flawless photoreal product photograph. Keep EVERYTHING outside the capsules exactly as the reference shows it: the same large glass sphere with its small chrome cap flush on the apex, the same chrome collar, the same short chrome cylinder with the S-curve crank handle inside its round boss and the rectangular collection opening close beneath it, the same stepped chrome plinth, the same proportions, framing, lighting and background. Keep the capsules at EXACTLY the large size the reference shows, about sixteen of them visible. THE SPHERE IS NOT PACKED FULL: the capsules form a natural loose heap, highest in the middle, that fills roughly the lower four fifths of the sphere and leaves a modest band of EMPTY CLEAR GLASS above it, beneath the cap, through which the dark background shows. Repair what is rough in the collage: every capsule is a complete, perfectly round, sharply focused sphere resting naturally on the ones beneath it under gravity, the top of the heap is an uneven natural surface of whole capsules with no cut-off, cropped, squashed or blurred capsules and no smooth arc or hard edge across it, and the empty glass above is clean and transparent with no smudge or dark haze. The capsules are opaque warm matte white, the soft ivory of unglazed porcelain, exactly the tone in the reference, each a two-part sphere with one fine crisp equator seam, all identical, no printing. THE BIG SPHERE IS REAL GLASS, NOT PLASTIC: thick optical crystal, a bright polished edge where it meets the collar, only the faintest cool tint in its thickest edge, one narrow razor-sharp specular down its left curve. Every metal part is polished mirror chrome. Straight-on product photograph, no tilt, 100mm lens. Museum vitrine lighting from a large soft source high on the camera's left, never visible in frame. Empty near-black charcoal background. Photoreal, at the level of a fine watch campaign. ABSOLUTELY NO text, no letters, no numbers, no logo, no brand name, no label, no watermark, no people, no hands, no props, no gold, no lens flare." \
    --image-references "art/master/capsule-guide-mid.png" \
    --aspect_ratio "4:5" --resolution "4k" \
    --wait --wait-timeout 10m > "$OUT/$1.txt" 2>&1
  echo "$1: $(tail -1 "$OUT/$1.txt")"
}
run "R1-mid" &
run "R2-mid" &
wait
