import type { Metadata } from "next";

import { company } from "@/src/content/company";

export const metadata: Metadata = { title: "Impressum" };

export default function ImprintPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl">Impressum</h1>
      <p className="mt-6">
        Diese Seite ist eine Demo aus dem Portfolio von {company.demo.author} und kein offizieller Auftritt von{" "}
        {company.name}. Verantwortlich für die Demo ist ihr Entwickler; die Angaben des Unternehmens sind hier bewusst nicht wiedergegeben.
      </p>
      <p className="mt-4">
        <a className="font-semibold text-brand underline underline-offset-4" href={company.demo.imprintUrl}>
          Impressum des Entwicklers
        </a>
      </p>
    </div>
  );
}
