#!/usr/bin/env bash
# Seventh round. Sooyoung's clarification, which corrects my last reading:
#
#   · What was good about H1 was not its angular housing but the HANDLE inside
#     it — the sculpted S-curve crank grip you actually put a hand on and turn
#     (art/ref/handle-crank.png). A knurled knob is not that. This machine
#     needs a real crank.
#   · The lid goes back to H1's FLAT DISC on posts. The domed cap is out.
#
# So: H1's cap and H1's handle, with H1's faceted housing deleted. The handle
# sits on a plain round boss that projects from the body.
#
#   bash scripts/generate-crank.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/directions

HANDLE="THE TURNING HANDLE, shown in the close-up reference image: a sculpted CRANK HANDLE with a soft S-curve wave profile, two lobes swelling and tapering across its length, machined from solid matte nickel. This is the part a hand grips and turns, and it must read that way at a glance — substantial, comfortable, obviously grippable. It is mounted on a plain ROUND boss that projects out from the body like a short cylinder, and the handle itself stands further proud of that boss, so the whole assembly steps outward from the curved surface. The boss is perfectly circular and completely plain: NO angular housing, NO faceted bezel, NO polygonal plate, NO bracket, NO surround, NO hinged door, NO lever. Just a round boss and the sculpted crank handle on it."

CAP="The lid on top is a FLAT CIRCULAR DISC of matte nickel, thin and perfectly flat, resting on four very slender nickel posts above the glass sphere. A flat plate, not a dome."

CAPSULES="The glass sphere is packed completely full of capsules right to the very top, no empty space, no dark void inside. The capsules are matte alabaster, the surface of unglazed porcelain, each a two-part sphere with one fine crisp equator seam. All identical, one colour, no printing."

CAMERA="Straight-on product photograph, camera level with the object's midpoint, no tilt, no perspective distortion, 100mm macro lens. Object centred, filling about 80 percent of the frame height."

LIGHT="Museum vitrine lighting. One large soft softbox high and to the camera's left, one dim cool bounce low on the right, one narrow crisp specular running down the left curve of the glass. Background is an empty near-black charcoal void, about #111113, falling off smoothly to pure black at the lower right. Deep blacks, no grey haze, and the light source itself is never visible in frame. Soft contact shadow under the base."

FINISH="Photoreal product photography at the level of a fine watch campaign. Physically accurate materials, immaculate surfaces. Restrained and serious — a designed object, not a toy, and NOT a vintage American gumball machine. ABSOLUTELY NO text, no letters, no words, no numbers, no logo, no maker's mark, no brand name, no label, no watermark. No people, no hands, no room, no window, no shelf, no floor line, no horizon, no props, no gold, no polished mirror chrome, no coloured gels, no lens flare."

FORM="A capsule-dispensing machine. THE FIRST REFERENCE IMAGE gives the form and materials: a large clear glass sphere packed full, resting in a shallow matte nickel collar, a short squat cylinder below it, and a stepped two-tier matte charcoal plinth, all in soft matte brushed nickel. Keep that silhouette and those proportions, and keep its flat disc lid. ONE THING MUST CHANGE: delete the angular faceted mechanism on the front of the cylinder completely and replace it as described."

run () {
  local id="$1" face="$2"
  echo "─── $id ───────────────────────────────────────────"
  $HF generate create nano_banana_pro \
    --prompt "$FORM $HANDLE $face $CAP $CAPSULES $CAMERA $LIGHT $FINISH" \
    --image-references "art/directions/H1-collar-mech.png" \
    --image-references "art/ref/handle-crank.png" \
    --aspect_ratio "4:5" --resolution "4k" \
    --wait --wait-timeout 10m | tee "$OUT/$id.txt"
}

# J1 — crank low and left, the face read as an instrument panel.
run "J1-crank-left" \
"The round boss and its crank handle sit on the LEFT of the cylinder, low and clearly off-centre. To their right, flush with the surface and unframed: a small dark recessed rectangular counter window, then a plain rectangular collection opening."

# J2 — crank dead centre, the way a real gachapon is built, face symmetrical.
run "J2-crank-centre" \
"The round boss and its crank handle sit DEAD CENTRE on the front of the cylinder, on the vertical centre line. Directly below the handle, a plain rectangular collection opening, also centred. A small dark recessed rectangular counter window sits flush on the left, balanced by nothing on the right. Strictly symmetrical about the centre line except for that window."

echo; echo "Done."
