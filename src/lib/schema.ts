// Données structurées JSON-LD (schema.org), construites depuis src/data.
import { business } from "@/data/business";
import { cities } from "@/data/cities";
import { services, type Service } from "@/data/services";
import type { FaqItem } from "@/data/faq";
import { OG_IMAGE } from "@/data/images";
import { absoluteUrl, SITE_URL } from "./site";

export const BUSINESS_ID = `${SITE_URL}/#entreprise`;

const areaServed = [
  { "@type": "City", name: "Nice" },
  ...cities.map((c) => ({ "@type": "City", name: c.name })),
];

const stripTodo = (s: string) => s.replace(/\s*\[À COMPLÉTER[^\]]*\]/g, "").trim();

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    // « TowingService » n'existe pas dans schema.org : AutomotiveBusiness est
    // le type le plus proche reconnu par Google (voir NOTES.md).
    "@type": "AutomotiveBusiness",
    "@id": BUSINESS_ID,
    name: business.name,
    legalName: business.legalName,
    description:
      "Dépannage, remorquage, enlèvement d'épaves, rapatriement et gardiennage de véhicules à Nice et dans un rayon d'environ 50 km, 24h/24 et 7j/7.",
    url: absoluteUrl("/"),
    telephone: business.phone.e164,
    image: [absoluteUrl(OG_IMAGE.url)],
    logo: absoluteUrl("/images/logo-depanneur-express-256.webp"),
    identifier: { "@type": "PropertyValue", propertyID: "SIREN", value: business.siren.replace(/\s/g, "") },
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      postalCode: business.address.postalCode,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating.value,
      reviewCount: business.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services de dépannage",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(s.path) },
      })),
    },
    ...(business.facebookUrl ? { sameAs: [business.facebookUrl] } : {}),
  };
}

export function serviceSchema(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.serviceType,
    description: stripTodo(s.metaDescription),
    url: absoluteUrl(s.path),
    provider: {
      "@type": "AutomotiveBusiness",
      "@id": BUSINESS_ID,
      name: business.name,
      telephone: business.phone.e164,
    },
    areaServed,
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    // Les réponses encore « à compléter » ne sont pas exposées aux moteurs.
    mainEntity: items
      .filter((f) => stripTodo(f.answer.join(" ")).length > 0)
      .map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: stripTodo(f.answer.join(" ")) },
      })),
  };
}
