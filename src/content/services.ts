/**
 * The eight services of the original site, regrouped by kind of object instead of one long list.
 * `summary` and `scope` are new copy for the demo: they describe what such a service usually covers and make no
 * promise on the company's behalf. Before a real launch the business confirms each line.
 */
export type ServiceGroupId = "innen" | "aussen" | "objekt";

export interface Service {
  slug: string;
  name: string;
  group: ServiceGroupId;
  summary: string;
  /** What the service usually covers. */
  scope: readonly string[];
  /** Who typically asks for it. */
  suitedFor: readonly string[];
  /** How often it usually runs. */
  rhythm: string;
}

export const serviceGroups: ReadonlyArray<{ id: ServiceGroupId; title: string; lead: string }> = [
  { id: "innen", title: "Innenräume", lead: "Regelmäßige Reinigung für Büros, Praxen, Treppenhäuser und Gewerbeflächen." },
  { id: "aussen", title: "Fassade und Außenflächen", lead: "Einmalige Einsätze für Glas, Stein und Flächen, die wieder ordentlich aussehen sollen." },
  { id: "objekt", title: "Rund ums Objekt", lead: "Betreuung des Gebäudes über die Reinigung hinaus, zu jeder Jahreszeit." },
];

export const services: readonly Service[] = [
  {
    slug: "unterhaltsreinigung",
    name: "Unterhaltsreinigung",
    group: "innen",
    summary: "Die regelmäßige Reinigung nach festem Plan, abgestimmt auf Nutzung und Größe des Objekts.",
    scope: ["Böden saugen und wischen", "Sanitärräume und Küchen reinigen", "Oberflächen und Griffe abwischen", "Abfall entsorgen"],
    suitedFor: ["Büros", "Praxen", "Treppenhäuser", "Ladenlokale"],
    rhythm: "täglich bis wöchentlich",
  },
  {
    slug: "buero-und-gebaeudereinigung",
    name: "Büro- und Gebäudereinigung",
    group: "innen",
    summary: "Arbeitsplätze, Besprechungsräume und Gemeinschaftsflächen, gereinigt außerhalb der Arbeitszeit.",
    scope: ["Arbeitsplätze und Besprechungsräume", "Empfang und Flure", "Teeküchen und Sanitärräume", "Reinigungsplan je Bereich"],
    suitedFor: ["Bürogebäude", "Verwaltungen", "Kanzleien"],
    rhythm: "nach Reinigungsplan",
  },
  {
    slug: "desinfektionsreinigung",
    name: "Desinfektionsreinigung",
    group: "innen",
    summary: "Reinigung mit anschließender Desinfektion für Räume mit erhöhten Hygieneanforderungen.",
    scope: ["Kontaktflächen desinfizieren", "Sanitär- und Behandlungsräume", "Mittel passend zur Oberfläche", "Nachweis über die Durchführung"],
    suitedFor: ["Praxen", "Pflegeeinrichtungen", "Gastronomie"],
    rhythm: "regelmäßig oder nach Bedarf",
  },
  {
    slug: "glas-und-fensterreinigung",
    name: "Glas- und Fensterreinigung",
    group: "aussen",
    summary: "Fenster, Rahmen und Glasflächen innen und außen, vom Schaufenster bis zur Glasfassade.",
    scope: ["Glasflächen innen und außen", "Rahmen und Falze", "Schaufenster und Glastüren", "Wintergärten und Überdachungen"],
    suitedFor: ["Büros", "Ladenlokale", "Privathaushalte"],
    rhythm: "mehrmals im Jahr",
  },
  {
    slug: "bauendreinigung",
    name: "Baureinigung",
    group: "aussen",
    summary: "Nach Bau oder Renovierung: Staub, Reste und Schutzfolien entfernen, bis die Räume bezugsfertig sind.",
    scope: ["Grobreinigung während der Bauphase", "Feinreinigung vor der Übergabe", "Fenster, Böden und Sanitär", "Entfernen von Folien und Etiketten"],
    suitedFor: ["Bauträger", "Handwerksbetriebe", "Eigentümer"],
    rhythm: "einmalig je Bauabschnitt",
  },
  {
    slug: "pflaster-und-natursteinreinigung",
    name: "Pflaster- und Natursteinreinigung",
    group: "aussen",
    summary: "Wege, Einfahrten und Terrassen von Moos, Algen und hartnäckigem Schmutz befreien.",
    scope: ["Reinigung passend zum Stein", "Moos und Algen entfernen", "Fugen schonend behandeln", "Flächen auf Wunsch nachbehandeln"],
    suitedFor: ["Wohnanlagen", "Gewerbehöfe", "Privatgrundstücke"],
    rhythm: "einmalig oder jährlich",
  },
  {
    slug: "graffitireinigung",
    name: "Graffitireinigung",
    group: "aussen",
    summary: "Graffiti von Fassaden, Toren und Mauern entfernen, ohne den Untergrund zu beschädigen.",
    scope: ["Untergrund prüfen", "Passendes Verfahren wählen", "Farbe entfernen", "Fläche auf Wunsch schützen"],
    suitedFor: ["Hausverwaltungen", "Gewerbeobjekte", "Kommunen"],
    rhythm: "einmalig nach Vorfall",
  },
  {
    slug: "hausmeister-und-winterdienstservice",
    name: "Hausmeister- und Winterdienst",
    group: "objekt",
    summary: "Kleine Reparaturen, Kontrollgänge und Pflege des Grundstücks, im Winter Räumen und Streuen.",
    scope: ["Kontrollgänge und kleine Reparaturen", "Pflege von Außenanlagen", "Schnee räumen und streuen", "Meldung von Schäden"],
    suitedFor: ["Wohnanlagen", "Gewerbeimmobilien", "Hausverwaltungen"],
    rhythm: "laufend, Winterdienst saisonal",
  },
];

export function findService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function servicesOf(group: ServiceGroupId): Service[] {
  return services.filter((service) => service.group === group);
}
