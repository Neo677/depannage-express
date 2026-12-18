// Photos du site : textes alternatifs et dimensions.
// Les fichiers sont produits par `npm run images` (scripts/optimize-images.mjs)
// à partir des photos du site actuel. Les largeurs disponibles sont lues dans
// image-manifest.json par le loader next/image (src/lib/image-loader.ts).
import manifest from "./image-manifest.json";

type ManifestEntry = { src: string; width: number; height: number; widths: number[] };
const files = manifest as Record<string, ManifestEntry>;

const ALTS = {
  "remorquage-voiture-nice":
    "Dépanneuse plateau Dépanneur Express transportant un coupé gris dans une rue de Nice",
  "depanneuse-nuit-nice": "Dépanneuse Dépanneur Express chargée d'une voiture sombre, de nuit",
  "voiture-blanche-plateau-depanneuse": "Coupé blanc chargé sur le plateau d'une dépanneuse",
  "utilitaire-plateau-depanneuse-nice":
    "Fourgonnette blanche transportée sur le plateau de la dépanneuse Dépanneur Express",
  "rapatriement-voiture-sport-plateau":
    "Voiture de sport rouge arrimée sur le plateau d'une dépanneuse, prête pour le transport",
  "chargement-voiture-sport-depanneuse":
    "Dépanneur fixant les sangles d'une voiture de sport rouge sur le plateau",
  "transport-minibus-depanneuse": "Minibus blanc transporté sur une dépanneuse plateau",
  "remorquage-scooter-nuit-nice": "Scooter sanglé sur le plateau d'une dépanneuse, de nuit",
  "changement-roue-depannage": "Intervention sur la roue d'une berline dans un atelier",
  "gardiennage-vehicule-local-ferme": "Coupé ancien gris stationné dans un local fermé",
  "voiture-accidentee-depanneuse":
    "Voiture accidentée chargée sur une dépanneuse plateau au bord de la route",
  "enlevement-vehicule-accidente": "Véhicule accidenté chargé sur un camion de dépannage équipé d'une grue",
  "logo-depanneur-express": "Logo Dépanneur Express, assistance dépannage 24/24",
} as const;

export type PhotoKey = keyof typeof ALTS;

export type Photo = {
  key: PhotoKey;
  /** Chemin logique : le loader ajoute la largeur (-640, -1024…). */
  src: string;
  alt: string;
  width: number;
  height: number;
  available: boolean;
};

export function photo(key: PhotoKey): Photo {
  const file = files[key];
  return {
    key,
    src: `/images/${key}.webp`,
    alt: ALTS[key],
    width: file?.width ?? 800,
    height: file?.height ?? 500,
    available: Boolean(file),
  };
}

export const OG_IMAGE = {
  url: "/images/og-depanneur-express-nice.jpg",
  width: 1200,
  height: 630,
  alt: "Dépanneuse Dépanneur Express dans une rue de Nice, avec le numéro 07 60 41 23 78",
};
