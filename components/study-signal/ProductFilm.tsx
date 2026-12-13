import { ASSETS } from "./content";

/**
 * The one-minute product film, with the browser's own controls.
 *
 * Nothing loads until it is played: the poster is a frame from the film.
 * The film has no sound.
 */
export function ProductFilm({ className = "" }: { className?: string }) {
  return (
    <figure className={`ss-rise ${className}`}>
      <video
        src={`${ASSETS}/tent-film.mp4`}
        poster={`${ASSETS}/tent-film-poster.webp`}
        controls
        playsInline
        preload="none"
        aria-label="StudySignal product film, one minute, no sound. It opens with the question of why a study group cannot focus, then shows the device, its light key and its three modes."
        className="block aspect-video w-full rounded-2xl bg-black md:rounded-3xl"
      />
      <figcaption className="meta mt-4 leading-[1.45]">
        The product film, one minute, no sound. I made it after the class.
      </figcaption>
    </figure>
  );
}
