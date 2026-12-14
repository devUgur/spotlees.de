/**
 * The single source for facts about the business. Header, footer, contact section and structured data read it.
 * Source: the original 2024 site (legacy/frontend). Phone, e-mail, street address and the owner's name are left out
 * on purpose: this is a public demo, not the company's official site.
 */
export const company = {
  name: "Spotlees Facility Management",
  shortName: "Spotlees",
  claim: "Gebäudereinigung und Objektbetreuung in Dortmund",
  city: "Dortmund",
  region: "Dortmund und Umgebung",
  /** As stated on the original site; the days were not named there. */
  hours: "7 bis 17 Uhr",
  demo: {
    notice: "Demo: kein offizieller Auftritt des Unternehmens",
    author: "Ugur Özdamar",
    authorUrl: "https://uguroezdamar.com",
    imprintUrl: "https://uguroezdamar.com/de/imprint",
    privacyUrl: "https://uguroezdamar.com/de/privacy",
  },
} as const;
