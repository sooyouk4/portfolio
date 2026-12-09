#!/usr/bin/env bash
# Three style directions for the capsule machine.
#
# One prompt per industrial-design language; the camera, lighting and finish
# text is identical in all three, because the point of the exercise is to
# compare the OBJECT, not three different photographs.
#
#   bash scripts/generate-directions.sh
#
# Output lands in public/machine/directions/.

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/directions
mkdir -p "$OUT"

# ── The three paragraphs every prompt shares ──────────────────────────────────
CAMERA="Straight-on product photograph, camera level with the object's midpoint, no tilt, no perspective distortion, 85mm lens, slight telephoto compression. Object centred, fully in frame, filling about 72 percent of the frame height."

LIGHT="Lit by one large soft studio softbox high and to the camera's left, roughly 45 degrees up and 30 degrees to the side, with a single dim cool bounce card low on the right. The background is an empty near-black charcoal studio void, about #111113, falling off smoothly to pure black at the lower right, like a vast sheet of dark silk lit from very far away. The matte off-white body glows warm against that darkness. Soft directional shadows, a soft contact shadow under the base."

FINISH="Photoreal product photography for a premium appliance catalogue. Physically accurate materials. Restrained, precise, industrial-design grade, serious — not a toy. No text, no logos, no labels, no branding, no watermark, no people, no hands, no floor line, no horizon, no props, no gold, no chrome mirror, no coloured gels, no lens flare, no sparkles."

gen () {
  local id="$1" body="$2"
  echo "─── $id ───────────────────────────────────────────"
  $HF generate create nano_banana_pro \
    --prompt "$body $CAMERA $LIGHT $FINISH" \
    --aspect_ratio "4:5" \
    --resolution "4k" \
    --wait --wait-timeout 10m \
    | tee "$OUT/$id.txt"
}

gen "A-rational" \
"A vertical capsule-vending machine designed as a premium household appliance in the Dieter Rams tradition. Matte off-white moulded body. A perfectly clear glass dome on top, holding about five pale muted capsules — soft dust blue, muted terracotta, grey-green, pale grey-violet, and one clear frosted one. A brushed-aluminium rotary dial low on the LEFT of the face. A narrow dark charcoal channel running down the CENTRE of the face into a wider charcoal collection tray at the bottom. A small recessed dark rectangular counter window on the RIGHT of the face, unlit and empty. A charcoal plinth base. Strict symmetry in the dome, deliberate asymmetry across the face. No visible fasteners. Every edge softly radiused. All surfaces completely matte except the glass dome and the dial."

gen "B-instrument" \
"A vertical capsule-vending machine designed as a precision instrument. Matte off-white anodised aluminium body with visible machined panel seams and four small recessed hex fasteners at the corners of the face. A thick clear glass dome on top, holding about five pale muted capsules — soft dust blue, muted terracotta, grey-green, pale grey-violet, and one clear frosted one. A large deeply knurled brushed-aluminium rotary dial, oversized relative to the body, low on the LEFT of the face. A narrow dark charcoal channel down the CENTRE into a wider charcoal tray. A small recessed rectangular counter window on the RIGHT, unlit. A charcoal machined plinth with a visible chamfer. Mechanical, exact, engineered, built to be serviced."

gen "C-monolith" \
"A vertical capsule-vending machine as a single soft monolithic form. Matte off-white body with no visible seams and no fasteners, body and dome collar flowing into one another as one continuous moulded shape. An unusually large clear glass dome, taller than a hemisphere, holding about five pale muted capsules — soft dust blue, muted terracotta, grey-green, pale grey-violet, and one clear frosted one. A small flush brushed-aluminium dial set almost level with the face, low on the LEFT. A narrow dark charcoal slot down the CENTRE into a shallow charcoal tray. A small recessed counter window on the RIGHT. A low wide charcoal plinth. Generous radii everywhere, no hard edges, quiet and monumental."

echo
echo "Done. Results in $OUT/"
