import type { Metadata } from "next";
import { business } from "@/data/business";
import { OG_IMAGE } from "@/data/images";
import { DEMO_MODE } from "./site";

type PageMeta = { title: string; description: string; path: string };

export const robots: Metadata["robots"] = DEMO_MODE
  ? { index: false, follow: false, googleBot: { index: false, follow: false } }
  : { index: true, follow: true };

// Title, description, URL canonique, Open Graph et Twitter pour une page.
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots,
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: business.name,
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
    },
  };
}
