import { company } from "@/src/content/company";
import { services } from "@/src/content/services";

/**
 * LocalBusiness from the same data the pages show. No rating, no address and no phone: the demo states only
 * what its content files hold.
 */
export function localBusinessJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    description: company.claim,
    areaServed: company.region,
    address: { "@type": "PostalAddress", addressLocality: company.city, addressCountry: "DE" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Leistungen",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.name, description: service.summary },
      })),
    },
  };
}
