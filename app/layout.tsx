import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LenisProvider } from "@/lib/scroll/LenisProvider";
import { CaseTop } from "@/components/site/CaseTop";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { TintDefs } from "@/components/machine/Tint";
import { GROUND_FIRST } from "@/lib/tints";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sooyoung Kim — Design Engineer",
    template: "%s — Sooyoung Kim",
  },
  description:
    "Design engineer. I design and build interfaces in code. Selected work in internal tools and product interfaces.",
  // Share images need a full address. Set NEXT_PUBLIC_SITE_URL to the real
  // domain when there is one; on Vercel the deployment's own address is used.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3001"),
  ),
  openGraph: { type: "website", siteName: "Sooyoung Kim" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: GROUND_FIRST }} />
        <LenisProvider>
          <a
            href="#main"
            className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:bg-body focus-visible:px-4 focus-visible:py-2 focus-visible:text-void"
          >
            Skip to content
          </a>
          <TintDefs />
          <Suspense>
            <CaseTop />
          </Suspense>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
