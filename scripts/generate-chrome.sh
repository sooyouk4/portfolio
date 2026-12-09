#!/usr/bin/env bash
# Ninth round. Three notes from Sooyoung on K2:
#
#   1. Is the floating disc on top earning its place? L1 and L3 delete it and
#      close the sphere with a small flush cap at the apex instead — no posts,
#      no umbrella. L2 keeps it, so the two can be compared directly.
#      (F3 showed what happens with no cap at all: the sphere reads as an open
#      fishbowl. So "remove the disc" has to mean "cap it flush", not "remove
#      the top".)
#   2. The collection opening is too small — enlarge it.
#   3. Go back to the ORIGINAL photograph's chrome colour rather than the
#      matte nickel. L1 and L2 are polished chrome; L3 is a brighter chrome
#      tone held at satin, in case full mirror reads as vintage.
#
#   bash scripts/generate-chrome.sh

set -euo pipefail
cd "$(dirname "$0")/.."
HF=./node_modules/.bin/higgsfield
OUT=art/directions

FORM="A capsule-dispensing machine. THE REFERENCE IMAGE gives the object and must be followed closely: a large clear glass sphere packed completely full of matte alabaster capsules, a rounded collar beneath the sphere, a cylinder below that, and a stepped two-tier matte charcoal plinth. Keep that silhouette and those proportions."

FACE="On the front of the cylinder, strictly symmetrical about the vertical centre line: the sculpted crank handle on its round projecting boss in the upper half, and the rectangular collection opening directly beneath it in the lower half, with a clear band of untouched metal between them so the two never touch. THE COLLECTION OPENING IS LARGE — distinctly bigger than in the reference image, wide and tall enough that a capsule the size of those in the sphere would pass through it easily with room to spare. It is a generous, confident rectangular mouth, not a small slot. There is NO counter window and NO small rectangular window anywhere on the machine: the rest of the face is plain unbroken metal."

HANDLE="The crank handle is a sculpted grip with a soft S-curve wave profile machined from solid metal — the part a hand grips and turns — mounted on a plain round boss that projects from the body, the handle standing further proud of the boss. No angular housing, no faceted bezel, no bracket, no surround, no hinged door."

CAPSULES="The glass sphere is packed completely full of capsules right to the very top, no empty space, no dark void inside. The capsules are matte alabaster, the surface of unglazed porcelain, each a two-part sphere with one fine crisp equator seam. All identical, one colour, no printing."

CAMERA="Straight-on product photograph, camera level with the object's midpoint, no tilt, no perspective distortion, 100mm macro lens. Object centred, filling about 80 percent of the frame height."

LIGHT="Museum vitrine lighting. One large soft softbox high and to the camera's left, one dim cool bounce low on the right, one narrow crisp specular running down the left curve of the glass. Background is an empty near-black charcoal void falling off smoothly to pure black at the lower right. Deep blacks, no grey haze, and the light source itself is never visible in frame. Soft contact shadow under the plinth."

FINISH="Photoreal product photography at the level of a fine watch campaign. Physically accurate materials, immaculate surfaces. Restrained and serious — a designed object, not a toy, and NOT a vintage American gumball machine. ABSOLUTELY NO text, no letters, no words, no numbers, no logo, no maker's mark, no brand name, no label, no watermark. No people, no hands, no room, no window, no shelf, no floor line, no horizon, no props, no gold, no coloured gels, no lens flare."

run () {
  echo "─── $1 ───────────────────────────────────────────"
  $HF generate create nano_banana_pro \
    --prompt "$FORM $2 $3 $FACE $HANDLE $CAPSULES $CAMERA $LIGHT $FINISH" \
    --image-references "art/master/machine-master-ref.png" \
    --aspect_ratio "4:5" --resolution "4k" \
    --wait --wait-timeout 10m | tee "$OUT/$1.txt"
}

CHROME="EVERY METAL PART IS POLISHED CHROME — bright, specular, mirror-finished, with crisp reflections and strong highlights, the warm silver of chromed steel on a fine appliance. Not matte, not brushed, not satin, not nickel."
SATIN="EVERY METAL PART IS BRIGHT SATIN CHROME — the colour and brightness of polished chrome but held at a satin sheen, so it is luminous and clearly silver with soft broad highlights rather than hard mirror reflections. Brighter and cooler than brushed nickel."

NOLID="THE DISC AND POSTS ON TOP ARE DELETED. There is no floating plate above the sphere and no posts holding anything. Instead the sphere is closed at its apex by a small neat circular cap of the same metal, flush against the glass and following its curve, no larger than a quarter of the sphere's width. From a distance the object reads as one clean glass orb."
LID="Keep the flat circular disc lid on four slender posts above the sphere, as in the reference image."

run "L1-chrome-nolid"  "$CHROME" "$NOLID"
run "L2-chrome-lid"    "$CHROME" "$LID"
run "L3-satin-nolid"   "$SATIN"  "$NOLID"

echo; echo "Done."
