import { useEffect } from "react";
import { SITE_NAME, SITE_URL } from "@/hooks/useSeo";

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const OWNER_ID = `${SITE_URL}/#chelsea`;

/**
 * Site-wide Organization / WebSite / Person graph. Kept in a module (never in
 * index.html) and injected once at app level.
 */
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": BUSINESS_ID,
      name: SITE_NAME,
      description:
        "Certified wedding planning serving North Country and Upstate New York. Full-service wedding planning, month-of coordination, day-of coordination, and personalized planning coaching.",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/logo.jpg`,
      logo: `${SITE_URL}/images/logo.jpg`,
      email: "Chelsea@oneinamillerevents.com",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "North Country",
        addressRegion: "NY",
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "State", name: "New York" },
        { "@type": "Place", name: "North Country, NY" },
        { "@type": "Place", name: "Upstate NY" },
      ],
      sameAs: [
        "https://www.facebook.com/people/One-in-a-Miller-Events/100090509880860",
      ],
      knowsAbout: [
        "wedding planning",
        "month-of coordination",
        "day-of coordination",
        "wedding day coordination",
        "wedding planning coaching",
      ],
      founder: { "@id": OWNER_ID },
      employee: { "@id": OWNER_ID },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Wedding Planning Services",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Full-Service Planning — Ever After",
            price: "1500",
            priceCurrency: "USD",
            description:
              "Comprehensive full-service wedding planning from engagement through the entire wedding weekend.",
          },
          {
            "@type": "Offer",
            name: "Month-of Coordination — Forever and Always",
            price: "1000",
            priceCurrency: "USD",
            description:
              "Professional coordination in the final weeks leading up to the wedding.",
          },
          {
            "@type": "Offer",
            name: "Day-of Coordination — The Big Day",
            price: "800",
            priceCurrency: "USD",
            description:
              "Timeline, vendor, and logistics coordination beginning two weeks before the wedding and full management on the day.",
          },
          {
            "@type": "Offer",
            name: "Personalized Guidance Coaching & Timeline Creation",
            price: "100",
            priceCurrency: "USD",
            description:
              "Flexible, personalized wedding planning guidance and timeline creation by session.",
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { "@id": BUSINESS_ID },
    },
    {
      "@type": "Person",
      "@id": OWNER_ID,
      name: "Chelsea",
      jobTitle: "Owner & Lead Wedding Planner",
      email: "Chelsea@oneinamillerevents.com",
      worksFor: { "@id": BUSINESS_ID },
      knowsAbout: ["wedding planning", "day-of coordination"],
    },
  ],
};

/**
 * Injects or replaces a single JSON-LD block identified by `id`.
 */
export function useJsonLd(id: string, schema: unknown) {
  const serialized = JSON.stringify(schema);

  useEffect(() => {
    document.getElementById(id)?.remove();

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    script.textContent = serialized;
    document.head.appendChild(script);

    return () => {
      document.getElementById(id)?.remove();
    };
  }, [id, serialized]);
}

export function useSiteSchema() {
  useJsonLd("site-business-jsonld", siteSchema);
}