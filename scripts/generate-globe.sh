#!/usr/bin/env bash
# Second round: the glass-globe machine.
#
# Driven by a reference photograph of a real display machine, supplied by
# Sooyoung. The reference is used for FORM ONLY — proportion, materials,
# mechanism. Every prompt explicitly forbids text, logos and branding, because
# the reference carries a maker's name on the glass and none of that may be
# reproduced. What we are taking is the shape of the object, which is the
# shape of a gachapon machine generally.
#
#   bash scripts/generate-globe.sh
#
# Output lands in art/directions/.

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
REF=art/ref/globe-machine.png
OUT=art/directions
mkdir -p "$OUT"

# ── Shared, word for word, so only the object differs ─────────────────────────
CAMERA="Straight-on product photograph, camera level with the object's midpoint, no tilt, no perspective distortion, 85mm lens, slight telephoto compression. Object centred, fully in frame, filling about 76 percent of the frame height."

LIGHT="Lit by one large soft studio softbox high and to the camera's left, roughly 45 degrees up and 30 degrees to the side, with a single dim cool bounce card low on the right. The background is an empty near-black charcoal studio void, about #111113, falling off smoothly to pure black at the lower right, like a vast sheet of dark silk lit from very far away. The pale body and the bone-white capsules glow warm against that darkness. Soft directional shadows and a soft contact shadow under the base."

CAPSULES="The glass globe is packed completely full with many identical matte bone-white capsules, each a two-part sphere with a visible equator seam. They are all the same colour — no tints, no pattern, no printing on them. A dense mass of pale spheres seen through glass."

FINISH="Photoreal product photography for a premium appliance catalogue. Physically accurate materials. Restrained, precise, serious — a designed object, not a toy. ABSOLUTELY NO text of any kind, no letters, no words, no numbers, no logo, no maker's mark, no brand name, no label, no signage, no watermark. No people, no hands, no window, no room, no shelf, no floor line, no horizon, no props, no gold, no coloured gels, no lens flare."

gen () {
  local id="$1" body="$2"
  echo "─── $id ───────────────────────────────────────────"
  $HF generate create nano_banana_pro \
    --prompt "$body $CAPSULES $CAMERA $LIGHT $FINISH" \
    --image-references "$REF" \
    --aspect_ratio "4:5" \
    --resolution "4k" \
    --wait --wait-timeout 10m \
    | tee "$OUT/$id.txt"
}

# D — faithful to the reference's own language: polished chrome and cream enamel.
gen "D-globe-chrome" \
"Take the form and construction of the reference machine exactly: a large perfectly spherical clear glass globe sitting on a compact pedestal body, with a polished chrome domed cap on top of the globe held by slender chrome posts, and a heavy polished chrome dispensing mechanism on the front of the body below. Reproduce that silhouette and those materials. The body is warm cream enamel, almost white. The base is a polished chrome plate. Add one clearly turnable brushed-chrome rotary knob on the front of the body, to the left of the dispensing mechanism, sized to be gripped. Remove everything else."

# E — the same silhouette, Braun-ified: matte nickel instead of polished chrome.
gen "E-globe-matte" \
"Take the form and construction of the reference machine — a large perfectly spherical clear glass globe on a compact pedestal body, a domed cap on top of the globe held by slender posts, a dispensing mechanism on the front of the body below — but render every metal part in soft matte brushed nickel rather than polished chrome, with no mirror reflections. Simplify the front mechanism to one clean recessed rectangular collection opening. The body is matte off-white, the colour of a Braun appliance, with a single hairline seam. Add one large deeply knurled matte nickel rotary dial on the front of the body to the left of the opening, and a small dark recessed rectangular counter window to the right of it, unlit. The base is a low matte charcoal plinth. Restrained, Dieter Rams, instrument-grade."

echo
echo "Done. Results in $OUT/"
