import Link from "next/link";

import { company } from "@/src/content/company";
import { services } from "@/src/content/services";

export function Footer() {
  return (
    <footer className="mt-24 bg-brand-deep text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl">{company.shortName}</p>
          <p className="mt-2 text-sm text-brand-soft">{company.claim}</p>
          <p className="mt-4 text-sm text-brand-soft">Erreichbar von {company.hours}.</p>
        </div>
        <nav aria-label="Leistungen">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-brand-soft">Leistungen</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link className="underline-offset-4 hover:underline" href={`/leistungen/${service.slug}/`}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Rechtliches">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-brand-soft">Rechtliches</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            <li>
              <Link className="underline-offset-4 hover:underline" href="/impressum/">
                Impressum
              </Link>
            </li>
            <li>
              <Link className="underline-offset-4 hover:underline" href="/datenschutz/">
                Datenschutz
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-sm text-brand-soft">{company.demo.notice}.</p>
        </nav>
      </div>
    </footer>
  );
}
