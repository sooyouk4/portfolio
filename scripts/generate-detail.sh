#!/usr/bin/env bash
# Sixth round. Sooyoung's three corrections to H1:
#
#   1. the cap on top must be a ROUNDED DOME, not the flat disc H1 has
#      (art/ref/cap-domed.png)
#   2. the turn mechanism must be the plain ROUND KNURLED DIAL, projecting
#      from the body as a simple cylinder (art/ref/dial-round.png)
#   3. no angular faceted housing, and not sitting awkwardly in the middle
#      of the face
#
# Round F taught that a reference beats prose, so each correction gets its own
# reference image rather than a sentence. I1 also carries H1 for the overall
# form; I2 leaves H1 out and writes the form in text, in case H1 drags its
# angular mechanism back in. Whichever holds the corrections wins.
#
#   bash scripts/generate-detail.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/directions

DIAL="THE TURN MECHANISM, shown in the reference image of a knurled dial: a plain ROUND dial with a deeply knurled rim and a smooth flat face, projecting straight out from the body as a simple cylinder, like the volume knob of a high-end amplifier. It sits on the LEFT of the face, low and clearly off-centre. It is NOT housed in anything: no faceted housing, no angular bezel, no bracket, no plate, no surround, no hinged door, no lever. The dial meets the curved body directly. Nothing else projects from the machine anywhere."

CAP="THE CAP ON TOP, shown in the reference image of a domed cap: a smoothly ROUNDED DOME of matte nickel, a shallow curved mushroom shape, resting on four very slender nickel posts above the glass sphere. It is a dome, NOT a flat disc and NOT a flat plate."

FACE="On the face of the body, to the right of the dial: a small dark recessed rectangular counter window, and beside it a plain rectangular collection opening. Both flush with the surface, both unframed, aligned with the dial on one horizontal line with generous even spacing."

CAPSULES="The glass sphere is packed completely full of capsules right to the very top, no empty space, no dark void inside. The capsules are matte alabaster, the surface of unglazed porcelain, each a two-part sphere with one fine crisp equator seam. All identical, one colour, no printing."

CAMERA="Straight-on product photograph, camera level with the object's midpoint, no tilt, no perspective distortion, 100mm macro lens. Object centred, filling about 80 percent of the frame height."

LIGHT="Museum vitrine lighting. One large soft softbox high and to the camera's left, one dim cool bounce low on the right, one narrow crisp specular running down the left curve of the glass. Background is an empty near-black charcoal void, about #111113, falling off smoothly to pure black at the lower right. Deep blacks, no grey haze. Soft contact shadow under the base."

FINISH="Photoreal product photography at the level of a fine watch campaign. Physically accurate materials, immaculate surfaces. Restrained and serious — a designed object, not a toy, and NOT a vintage American gumball machine. ABSOLUTELY NO text, no letters, no words, no numbers, no logo, no maker's mark, no brand name, no label, no watermark. No people, no hands, no room, no window, no shelf, no floor line, no horizon, no props, no gold, no polished mirror chrome, no coloured gels, no lens flare."

echo "─── I1-domed-dial (form from H1) ──────────────────"
$HF generate create nano_banana_pro \
  --prompt "A capsule-dispensing machine. THE FIRST REFERENCE IMAGE gives the overall form and materials: a large clear glass sphere resting in a shallow matte nickel collar, a short squat cylinder below it, and a stepped two-tier matte charcoal plinth. Keep that silhouette, those proportions and that soft matte brushed nickel. TWO THINGS FROM IT MUST CHANGE, and the other reference images show how. $CAP $DIAL $FACE $CAPSULES $CAMERA $LIGHT $FINISH" \
  --image-references "art/directions/H1-collar-mech.png" \
  --image-references "art/ref/cap-domed.png" \
  --image-references "art/ref/dial-round.png" \
  --aspect_ratio "4:5" --resolution "4k" \
  --wait --wait-timeout 10m | tee "$OUT/I1-domed-dial.txt"

echo "─── I2-domed-dial-clean (form from text) ──────────"
$HF generate create nano_banana_pro \
  --prompt "A capsule-dispensing machine designed as a gallery object. A large perfectly spherical globe of thick clear optical crystal resting in a shallow collar of soft matte brushed nickel that grips its bottom quarter. Below the collar, a short squat cylinder of the same matte nickel, much shorter than the sphere is tall. The whole thing stands on a stepped two-tier matte charcoal plinth, like a watch display stand. $CAP $DIAL $FACE $CAPSULES $CAMERA $LIGHT $FINISH" \
  --image-references "art/ref/cap-domed.png" \
  --image-references "art/ref/dial-round.png" \
  --aspect_ratio "4:5" --resolution "4k" \
  --wait --wait-timeout 10m | tee "$OUT/I2-domed-dial-clean.txt"

echo; echo "Done."
