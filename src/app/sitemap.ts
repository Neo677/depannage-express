import type { MetadataRoute } from "next";
import { cities } from "@/data/cities";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    ...services.map((s) => ({ path: s.path, priority: 0.9 })),
    ...cities.map((c) => ({ path: `/depanneur/${c.slug}`, priority: 0.8 })),
    { path: "/tarifs", priority: 0.7 },
    { path: "/faq", priority: 0.7 },
    { path: "/contact", priority: 0.7 },
    { path: "/mentions-legales", priority: 0.2 },
  ];
  return paths.map(({ path, priority }) => ({ url: absoluteUrl(path), lastModified, priority }));
}
