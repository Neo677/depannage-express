import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Barlow_Condensed } from "next/font/google";
import { business } from "@/data/business";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileCallBar } from "@/components/MobileCallBar";
import { robots } from "@/lib/metadata";
import { businessSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Polices auto-hébergées par next/font (aucune requête vers Google au chargement).
// Titres : Barlow Condensed extra-grasse italique, inspirée de la signalétique
// routière et du lettrage du logo. Une seule graisse = un seul fichier.
const display = Barlow_Condensed({
  weight: "800",
  style: "italic",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-barlow-condensed",
});

// Texte : Atkinson Hyperlegible, dessinée pour la lisibilité.
const sans = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-atkinson",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${business.name} : dépannage et remorquage 24h/24 à Nice`,
  description:
    "Dépannage, remorquage et enlèvement d'épaves à Nice et sur la Côte d'Azur, 24h/24 et 7j/7. Intervention en 30 min, devis gratuit. Appelez le 07 60 41 23 78.",
  applicationName: business.name,
  robots,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#26292d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body className="flex min-h-dvh flex-col pb-[calc(5rem+env(safe-area-inset-bottom))] antialiased lg:pb-0">
        <a
          href="#contenu"
          className="on-dark sr-only z-[60] rounded-md bg-ink px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Aller au contenu
        </a>
        <DemoBanner />
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
        <JsonLd data={businessSchema()} />
      </body>
    </html>
  );
}
