import { typo } from "@/lib/typo";

// Questions fréquentes : SOURCE UNIQUE (page /faq, extraits sur l'accueil et
// les pages de service, données structurées FAQPage).

export type FaqItem = { id: string; question: string; answer: string[] };

export const HIGHWAY_NOTICE = typo({
  title: "En panne sur l'autoroute ou une voie express ?",
  text: [
    "Sur l'autoroute et les voies express, appelez les secours depuis une borne d'urgence orange ou en composant le 112.",
    "Seul un dépanneur agréé pour ce tronçon peut intervenir, à un tarif réglementé fixé par l'État : c'est l'opérateur qui reçoit votre appel qui le fait venir.",
  ],
});

export const faq: FaqItem[] = typo<FaqItem[]>([
  {
    id: "delai",
    question: "En combien de temps arrivez-vous ?",
    answer: [
      "À Nice, nous annonçons une intervention en 30 minutes environ. Le délai exact dépend de l'endroit où vous êtes et de la circulation : nous vous le donnons au moment de l'appel.",
      "Pour les villes autour de Nice, un délai indicatif est donné sur la page de chaque ville.",
    ],
  },
  {
    id: "prix",
    question: "Combien coûte un dépannage ?",
    answer: [
      "Le prix dépend de l'intervention, de la distance et parfois de l'heure. Le devis est gratuit : vous connaissez le prix au téléphone, avant notre venue.",
      "Des tarifs indicatifs sont affichés sur la page Tarifs.",
    ],
  },
  {
    id: "nuit-week-end",
    question: "Intervenez-vous la nuit, le week-end et les jours fériés ?",
    answer: [
      "Oui. Nous sommes joignables 24h/24 et 7j/7, jours fériés compris.",
      "Majoration la nuit, le week-end ou les jours fériés : [À COMPLÉTER : oui ou non, et montant]",
    ],
  },
  {
    id: "papiers-epave",
    question: "Quels papiers faut-il pour faire enlever une épave ?",
    answer: [
      "Prévoyez une pièce d'identité du propriétaire, la carte grise barrée avec la mention « cédé pour destruction », datée et signée, et un certificat de non-gage de moins de 15 jours.",
      "Le certificat de non-gage (certificat de situation administrative) se demande gratuitement en ligne, sur le site officiel du ministère de l'Intérieur.",
    ],
  },
  {
    id: "prix-epave",
    question: "L'enlèvement d'une épave est-il payant ?",
    answer: ["[À COMPLÉTER : gratuit ou payant, et dans quels cas]. Le devis est gratuit et le prix vous est annoncé avant le rendez-vous."],
  },
  {
    id: "autoroute",
    question: "Je suis en panne sur l'autoroute : qui appeler ?",
    answer: [
      "Sur l'autoroute et les voies express, appelez les secours depuis une borne d'urgence orange ou en composant le 112.",
      "Seul un dépanneur agréé pour ce tronçon peut intervenir, à un tarif réglementé fixé par l'État.",
      "Une fois votre véhicule sorti de l'autoroute par le dépanneur agréé, nous pouvons prendre le relais : remorquage vers votre garage, gardiennage ou rapatriement.",
    ],
  },
  {
    id: "paiement",
    question: "Quels moyens de paiement acceptez-vous ?",
    answer: ["[À COMPLÉTER : espèces, carte bancaire, virement, chèque…]"],
  },
  {
    id: "en-attendant",
    question: "Que faire en attendant le dépanneur ?",
    answer: [
      "Allumez vos feux de détresse et enfilez votre gilet jaune avant de sortir. Placez le triangle à 30 mètres au moins si vous pouvez le faire sans danger.",
      "Faites sortir les passagers du côté opposé à la circulation et attendez à l'abri, derrière la glissière s'il y en a une.",
    ],
  },
  {
    id: "position",
    question: "Comment vous indiquer où je suis ?",
    answer: [
      "Le plus simple : le bouton WhatsApp du site. Il prépare un message avec votre position, que vous n'avez plus qu'à envoyer.",
      "Vous pouvez aussi partager votre position directement dans WhatsApp, ou nous donner au téléphone une adresse, un numéro de rue ou un repère visible.",
    ],
  },
  {
    id: "ou-emmener",
    question: "Où emmenez-vous mon véhicule ?",
    answer: [
      "Où vous voulez : au garage de votre choix, chez vous, chez un garage partenaire, ou en gardiennage si le garage ne peut pas le recevoir tout de suite.",
    ],
  },
  {
    id: "assurance",
    question: "Mon assurance peut-elle prendre en charge le dépannage ?",
    answer: [
      "Si votre contrat comprend une assistance, appelez d'abord le numéro de votre assisteur : il peut prendre en charge le dépannage ou le remorquage.",
      "[À COMPLÉTER : Dépanneur Express travaille-t-il avec des sociétés d'assistance ?]",
    ],
  },
  {
    id: "passagers",
    question: "Pouvez-vous transporter les passagers ?",
    answer: ["[À COMPLÉTER : possible ou non, et combien de places dans la dépanneuse]"],
  },
  {
    id: "vehicules",
    question: "Quels véhicules pouvez-vous dépanner ?",
    answer: [
      "Tous types de véhicules : voitures, motos et scooters, utilitaires, minibus, camping-cars.",
      "Poids lourds : [À COMPLÉTER : tonnage maximum]",
    ],
  },
  {
    id: "zone",
    question: "Jusqu'où intervenez-vous ?",
    answer: [
      "Dans un rayon d'environ 50 km autour de Nice : de Mandelieu-la-Napoule et Grasse à Menton et Monaco.",
      "Au-delà, nous proposons le rapatriement de véhicule sur longue distance.",
    ],
  },
]);

export function getFaq(ids: string[]) {
  return ids.map((id) => {
    const item = faq.find((f) => f.id === id);
    if (!item) throw new Error(`Question inconnue : ${id}`);
    return item;
  });
}
