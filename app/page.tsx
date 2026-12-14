import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { HeroVisual } from "@/src/components/HeroVisual";
import { QuoteForm } from "@/src/components/QuoteForm";
import { Reveal } from "@/src/components/Reveal";
import { SectionHeading } from "@/src/components/SectionHeading";
import { company } from "@/src/content/company";
import { processSteps, values } from "@/src/content/process";
import { serviceGroups, servicesOf } from "@/src/content/services";
import { localBusinessJsonLd } from "@/src/lib/jsonld";

const section = "mx-auto max-w-6xl px-4 sm:px-6";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }} />

      <section className={`${section} grid items-center gap-10 py-14 md:grid-cols-2 md:py-20`}>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">{company.region}</p>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl">Saubere Gebäude, verlässlich betreut.</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            {company.name} reinigt und betreut Büros, Praxen, Wohnanlagen und Gewerbeflächen. Nach einer Begehung vor
            Ort erhalten Sie ein unverbindliches Angebot.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#anfrage"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-action px-7 font-semibold text-ink transition-colors hover:bg-action-deep"
            >
              Angebot anfragen <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="#leistungen"
              className="inline-flex min-h-12 items-center rounded-full border border-brand px-7 font-semibold text-brand transition-colors hover:bg-brand-soft"
            >
              Leistungen ansehen
            </Link>
          </div>
        </div>
        <HeroVisual />
      </section>

      <section id="leistungen" className="bg-mist py-16 sm:py-20">
        <div className={section}>
          <Reveal>
            <SectionHeading
              eyebrow="Leistungen"
              title="Reinigung und Betreuung für jedes Objekt"
              lead="Acht Leistungen in drei Bereichen, jede mit eigener Seite zu Umfang und Turnus."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {serviceGroups.map((group, index) => (
              <Reveal key={group.id} delay={index * 80} className="h-full">
                <div className="flex h-full flex-col rounded-card border border-line bg-paper p-6">
                  <h3 className="text-2xl">{group.title}</h3>
                  <p className="mt-2 text-sm text-muted">{group.lead}</p>
                  <ul className="mt-5 grid gap-1">
                    {servicesOf(group.id).map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/leistungen/${service.slug}/`}
                          className="group flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 font-medium transition-colors hover:bg-brand-soft"
                        >
                          {service.name}
                          <ArrowRight
                            aria-hidden="true"
                            className="size-4 shrink-0 text-brand transition-transform group-hover:translate-x-1"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="ablauf" className={`${section} py-16 sm:py-20`}>
        <Reveal>
          <SectionHeading eyebrow="Ablauf" title="In vier Schritten zur ersten Reinigung" />
        </Reveal>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 80}>
                <p className="font-display text-5xl text-brand">{index + 1}</p>
                <h3 className="mt-3 text-xl">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section id="ueber-uns" className="bg-brand-deep py-16 text-paper sm:py-20">
        <div className={`${section} grid gap-10 lg:grid-cols-2`}>
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-soft">Über uns</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Ein Dortmunder Unternehmen für Gebäudemanagement und Reinigung</h2>
            <p className="mt-5 text-brand-soft">
              Bei {company.shortName} stehen die Mitarbeiter und ihre Zusammenarbeit im Mittelpunkt: ehrlich, offen
              und direkt, mit Wertschätzung und Respekt. Daraus entsteht die Qualität, die Kunden sehen.
            </p>
          </Reveal>
          <ul className="grid gap-4">
            {values.map((value, index) => (
              <li key={value.title}>
                <Reveal delay={index * 60} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-action" />
                  <p>
                    <span className="font-semibold">{value.title}.</span>{" "}
                    <span className="text-brand-soft">{value.text}</span>
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="anfrage" className="bg-mist py-16 sm:py-20">
        <div className={`${section} grid gap-10 lg:grid-cols-[2fr_3fr]`}>
          <Reveal>
            <SectionHeading
              eyebrow="Anfrage"
              title="Unverbindliches Angebot in zwei Minuten anfragen"
              lead="Ein paar Angaben zum Objekt genügen. Danach folgt die Begehung vor Ort."
            />
            <p className="mt-6 text-sm text-muted">
              Telefon und E-Mail des Unternehmens sind in dieser Demo bewusst nicht aufgeführt.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <QuoteForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
