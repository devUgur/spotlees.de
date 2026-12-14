import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { DemoBanner } from "@/src/components/DemoBanner";
import { Footer } from "@/src/components/Footer";
import { Header } from "@/src/components/Header";
import { company } from "@/src/content/company";

export const metadata: Metadata = {
  title: { default: `${company.name}: ${company.claim}`, template: `%s | ${company.shortName}` },
  description:
    "Gebäudereinigung, Glasreinigung, Baureinigung und Hausmeisterdienst in Dortmund und Umgebung. Unverbindliches Angebot nach persönlicher Begehung.",
  // A portfolio demo must not compete with the company's own site in search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#083f45" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2"
        >
          Zum Inhalt springen
        </a>
        <DemoBanner />
        <Header />
        <main id="inhalt">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
