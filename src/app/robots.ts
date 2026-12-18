import type { MetadataRoute } from "next";
import { absoluteUrl, DEMO_MODE } from "@/lib/site";

// Mode maquette : tout le site est fermé aux robots (Disallow: /).
export default function robots(): MetadataRoute.Robots {
  if (DEMO_MODE) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
