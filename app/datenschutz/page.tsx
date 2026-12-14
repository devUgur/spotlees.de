import type { Metadata } from "next";

import { company } from "@/src/content/company";

export const metadata: Metadata = { title: "Datenschutz" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl">Datenschutz</h1>
      <p className="mt-6">
        Diese Seite ist eine Demo aus dem Portfolio von {company.demo.author} und kein offizieller Auftritt von{" "}
        {company.name}. Die Demo setzt keine Cookies, lädt keine Dienste Dritter und speichert keine Eingaben; das Formular versendet nichts.
      </p>
      <p className="mt-4">
        <a className="font-semibold text-brand underline underline-offset-4" href={company.demo.privacyUrl}>
          Datenschutzerklärung des Entwicklers
        </a>
      </p>
    </div>
  );
}
