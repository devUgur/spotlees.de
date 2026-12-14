import Link from "next/link";

import { company } from "@/src/content/company";

const links = [
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/#ablauf", label: "Ablauf" },
  { href: "/#ueber-uns", label: "Über uns" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2" aria-label={`${company.name}, Startseite`}>
          <span className="font-display text-2xl font-medium tracking-tight text-brand-deep">{company.shortName}</span>
          <span className="hidden text-xs uppercase tracking-widest text-muted sm:inline">Facility Management</span>
        </Link>
        <nav aria-label="Hauptnavigation" className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-mist"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#anfrage"
            className="inline-flex min-h-11 items-center rounded-full bg-action px-5 text-sm font-semibold text-ink transition-colors hover:bg-action-deep"
          >
            Angebot anfragen
          </Link>
        </nav>
      </div>
    </header>
  );
}
