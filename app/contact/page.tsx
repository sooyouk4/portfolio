import type { Metadata } from "next";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Sooyoung Kim is looking for a Summer 2027 internship in design engineering or business strategy. Email, LinkedIn and GitHub.",
};

/** What is shown for each way to reach me, and where it goes. */
const WAYS: { label: string; shown: string; href: string; outside: boolean }[] = [
  { label: "Email", shown: CONTACT.email, href: `mailto:${CONTACT.email}`, outside: false },
  {
    label: "LinkedIn",
    shown: CONTACT.linkedin.replace("https://www.", ""),
    href: CONTACT.linkedin,
    outside: true,
  },
  {
    label: "GitHub",
    shown: CONTACT.github.replace("https://", ""),
    href: CONTACT.github,
    outside: true,
  },
];

/**
 * How to reach me, on a page of its own. The rows are the same label and
 * value rows as the About page, so the two read as one set.
 */
export default function Contact() {
  return (
    <div className="mx-auto max-w-[64rem] px-6 pb-24 pt-16 md:pb-36 md:pt-24">
      <h1 className="display text-[clamp(2.5rem,7vw,5rem)]">Contact</h1>
      <p className="mt-6 max-w-[34rem] text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-[1.42] text-mist-dim">
        I’m looking for a Summer{"\u00a0"}2027 internship in design engineering or
        business strategy. I’d love to hear from you.
      </p>

      <a href={`mailto:${CONTACT.email}`} className="pill mt-9">
        Email me
      </a>

      <dl className="mt-16 md:mt-24">
        {WAYS.map(({ label, shown, href, outside }) => (
          <div
            key={label}
            className="grid gap-x-10 gap-y-2 border-t border-rule py-8 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:py-10"
          >
            <dt className="meta">{label}</dt>
            <dd className="m-0 min-w-0">
              <a
                href={href}
                {...(outside ? { target: "_blank", rel: "noreferrer" } : {})}
                className="link link-bare inline-block max-w-full break-words text-[1.1875rem] leading-[1.35] md:text-[1.3125rem]"
              >
                {shown}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
