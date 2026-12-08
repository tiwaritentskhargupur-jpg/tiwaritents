import { business } from "@/site.config";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: business.description,
    image: `${business.siteUrl}${business.hero.image}`,
    telephone: business.phoneDisplay,
    founder: business.owner,
    foundingDate: String(business.since),
    hasMap: business.mapsUrl,
    url: business.siteUrl,
    alternateName: ["Tiwari Tent House", "तिवारी टेंट हाउस"],
    makesOffer: business.services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.imageAlt, alternateName: service.cardTitle },
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: business.addressLine,
      addressLocality: "Khargupur",
      addressRegion: business.region,
      postalCode: business.postalCode,
      addressCountry: business.countryCode,
    },
    areaServed: ["Khargupur", "Gonda"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
