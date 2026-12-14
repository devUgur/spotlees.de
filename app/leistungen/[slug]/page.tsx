import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteForm } from "@/src/components/QuoteForm";
import { Reveal } from "@/src/components/Reveal";
import { findService, serviceGroups, services } from "@/src/content/services";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = findService((await params).slug);
  return service ? { title: service.name, description: service.summary } : {};
}

export default async function ServicePage({ params }: PageProps) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const group = serviceGroups.find((entry) => entry.id === service.group);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <Link href="/#leistungen" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand">
        <ArrowLeft aria-hidden="true" className="size-4" /> Alle Leistungen
      </Link>
      <div className="mt-6 grid gap-12 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">{group?.title}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">{service.name}</h1>
          <p className="mt-5 text-lg text-muted">{service.summary}</p>

          <Reveal className="mt-10">
            <h2 className="text-2xl">Typischer Umfang</h2>
            <ul className="mt-4 grid gap-3">
              {service.scope.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-10">
            <dl className="grid gap-6 rounded-card border border-line bg-mist p-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold uppercase tracking-widest text-brand">Turnus</dt>
                <dd className="mt-1">{service.rhythm}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-widest text-brand">Häufig angefragt von</dt>
                <dd className="mt-1">{service.suitedFor.join(", ")}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <aside aria-label="Anfrage">
          <h2 className="text-2xl">Angebot für {service.name}</h2>
          <div className="mt-4">
            <QuoteForm preselected={service.name} />
          </div>
        </aside>
      </div>
    </div>
  );
}
