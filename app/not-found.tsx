import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Not found" };

/**
 * An address with nothing at it: one capsule that has rolled off by itself.
 * The root app/not-found also answers every unmatched address.
 */
export default function NotFound() {
  return (
    <section className="relative mx-auto flex min-h-[82svh] max-w-[64rem] flex-col justify-center overflow-x-clip px-6">
      <Image
        src="/machine/capsule-away.webp"
        alt=""
        width={1920}
        height={1074}
        sizes="100vw"
        preload
        style={{ maxWidth: "none" }}
        className="pointer-events-none absolute bottom-0 right-0 w-[max(100%,56rem)] max-w-none translate-x-[12%] select-none"
      />
      <div className="relative">
        <h1 className="display max-w-[12ch] text-[clamp(2.5rem,7vw,5rem)]">This capsule rolled away.</h1>
        <p className="mt-5 max-w-[26rem] text-[1.1875rem] leading-[1.4] text-mist-dim">
          There is no page at this address. The rest are still in the machine.
        </p>
        <Link href="/" className="pill mt-8">
          Back to the machine
        </Link>
      </div>
    </section>
  );
}
