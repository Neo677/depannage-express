// Coordonnées et informations de l'entreprise : SOURCE UNIQUE.
// Modifier un numéro, une adresse ou une note ici met à jour tout le site
// (boutons d'appel, WhatsApp, pied de page, données structurées, mentions légales).

const PHONE_E164 = "+33760412378";

export const business = {
  name: "Dépanneur Express",
  legalName: "SAS DEPANNEUR EXPRESS",
  legalForm: "SAS",
  siren: "947 871 596",
  tagline: "Dépannage et remorquage 24h/24 à Nice",

  address: {
    street: "2 ter rue Spitalieri",
    postalCode: "06000",
    city: "Nice",
    region: "Provence-Alpes-Côte d'Azur",
    country: "FR",
  },

  phone: {
    display: "07 60 41 23 78",
    e164: PHONE_E164,
    href: `tel:${PHONE_E164}`,
  },

  whatsapp: {
    // Lien officiel WhatsApp : ouvre une conversation, ne lance pas d'appel.
    url: "https://wa.me/33760412378",
    defaultMessage: "Bonjour, j'ai besoin d'un dépannage.",
  },

  // null = information non fournie : le site affiche un champ [À COMPLÉTER]
  // ou masque le lien (jamais de lien vide vers facebook.com).
  email: null as string | null,
  facebookUrl: null as string | null,
  googleReviewsUrl: null as string | null,

  hours: {
    label: "24h/24, 7j/7",
    long: "Ouvert 24 heures sur 24, 7 jours sur 7, y compris la nuit, le week-end et les jours fériés",
  },

  // Note Google affichée telle quelle. Ne jamais inventer d'avis.
  rating: {
    value: 4.4,
    display: "4,4",
    count: 33,
    source: "Google",
  },

  // Promesses déjà présentes sur le site actuel
  promises: {
    responseTime: "30 min",
    freeQuote: "Devis gratuit",
    prices: "Prix compétitifs",
    vehicles: "Tous types de véhicules",
  },

  zone: {
    radiusKm: 50,
    label: "dans un rayon d'environ 50 km autour de Nice",
  },

  currentSite: "https://www.depannage-express-06.fr",
} as const;

export const fullAddress = `${business.address.street}, ${business.address.postalCode} ${business.address.city}`;

export function whatsappLink(message: string = business.whatsapp.defaultMessage) {
  return `${business.whatsapp.url}?text=${encodeURIComponent(message)}`;
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${business.name}, ${fullAddress}`,
)}`;
