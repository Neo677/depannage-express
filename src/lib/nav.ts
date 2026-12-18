import { services } from "@/data/services";

export const mainNav = [
  { href: "/depannage-nice", label: "Dépannage" },
  { href: "/remorquage-nice", label: "Remorquage" },
  { href: "/enlevement-epave-nice", label: "Épaves" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const serviceNav = services.map((s) => ({ href: s.path, label: s.name }));

export const infoNav = [
  { href: "/tarifs", label: "Tarifs indicatifs" },
  { href: "/faq", label: "Questions fréquentes" },
  { href: "/contact", label: "Contact" },
  { href: "/mentions-legales", label: "Mentions légales" },
];
