/**
 * The capsule-opening clip, as frames a scroll position can ask for.
 *
 * The clip is a Higgsfield render of the capsule opening on black. A <video>
 * cannot be scrubbed smoothly — seeking is slow and worse backwards — so the
 * clip is stepped through once, up front, and each frame kept as a bitmap.
 * After that, showing frame N is a single drawImage.
 *
 * Black is turned into transparency on the way in (brightness becomes alpha,
 * boosted so the capsule itself stays solid), so the frames sit on the page
 * like the still layers do instead of carrying a black square with them.
 */

export const FILM = {
  src: "/machine/capsule-open.mp4",
  frames: 44,
  size: 560,
  /**
   * Where the closed capsule sits inside the clip's square frame, as
   * fractions of the frame. From scripts/make-capsule-frames.mjs.
   */
  capsule: { left: 0.2331, top: 0.3854, width: 0.5336 },
} as const;

const GAIN = 6;
const FLOOR = 12;

/**
 * The capsule turning over in the air (a second Higgsfield render), which the
 * link at the end of a case study steps through as its capsule rolls in. The
 * clip ends level, in the pose of the still capsule.
 */
export const SPIN = {
  src: "/machine/capsule-spin.mp4",
  frames: 36,
  size: 480,
  /** The capsule's width in the clip's frame, as a fraction of the frame. */
  capsule: 0.62,
  /**
   * Cut out as a disc of this diameter instead of by brightness: a turning
   * sphere keeps one outline, and keying by brightness would eat its shadow
   * side.
   */
  disc: 0.614,
  /**
   * The render came out a little narrow: the capsule is 279 wide and 297 tall
   * in a 480 frame. Drawn this much wider it is round again, and the disc
   * meets its edge all the way round. Without it the disc was wider than the
   * capsule and carried a sliver of the clip's black on each side, which
   * shows as a dark rim on a white page.
   */
  stretch: 1.0645,
} as const;

type Clip = { src: string; frames: number; size: number; disc?: number; stretch?: number };

export const loadFilm = (signal: { cancelled: boolean }) => loadFrames(FILM, signal);

export async function loadFrames(
  FILM: Clip,
  signal: { cancelled: boolean },
): Promise<ImageBitmap[]> {
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.src = FILM.src;

  await new Promise<void>((resolve, reject) => {
    video.addEventListener("loadeddata", () => resolve(), { once: true });
    video.addEventListener("error", () => reject(new Error("clip failed to load")), { once: true });
  });

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = FILM.size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  const frames: ImageBitmap[] = [];
  // Stop a hair short of the end: the very last timestamp often decodes blank.
  const span = Math.max(0, video.duration - 0.08);

  for (let i = 0; i < FILM.frames; i++) {
    if (signal.cancelled) return [];
    const seeked = new Promise<void>((r) =>
      video.addEventListener("seeked", () => r(), { once: true }),
    );
    video.currentTime = (i / (FILM.frames - 1)) * span;
    await seeked;

    ctx.clearRect(0, 0, FILM.size, FILM.size);
    const wide = FILM.size * (FILM.stretch ?? 1);
    ctx.drawImage(video, (FILM.size - wide) / 2, 0, wide, FILM.size);
    const image = ctx.getImageData(0, 0, FILM.size, FILM.size);
    const d = image.data;
    if (FILM.disc) {
      const radius = (FILM.disc * FILM.size) / 2;
      const mid = FILM.size / 2;
      for (let y = 0; y < FILM.size; y++) {
        for (let x = 0; x < FILM.size; x++) {
          // One pixel of feather at the rim.
          const edge = radius - Math.hypot(x + 0.5 - mid, y + 0.5 - mid);
          d[(y * FILM.size + x) * 4 + 3] = Math.max(0, Math.min(1, edge)) * 255;
        }
      }
      frames.push(await createImageBitmap(image));
      continue;
    }
    for (let p = 0; p < d.length; p += 4) {
      const r = Math.max(0, d[p] - FLOOR);
      const g = Math.max(0, d[p + 1] - FLOOR);
      const b = Math.max(0, d[p + 2] - FLOOR);
      const a = Math.min(1, (Math.max(r, g, b) / (255 - FLOOR)) * GAIN);
      if (a === 0) {
        d[p + 3] = 0;
        continue;
      }
      // Divide the colour back out so the frame over black is the clip.
      const k = 255 / (255 - FLOOR) / a;
      d[p] = Math.min(255, r * k);
      d[p + 1] = Math.min(255, g * k);
      d[p + 2] = Math.min(255, b * k);
      d[p + 3] = a * 255;
    }
    frames.push(await createImageBitmap(image));
  }
  return frames;
}
