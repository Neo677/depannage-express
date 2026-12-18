// Services et tarifs : SOURCE UNIQUE.
// Les mentions « [À COMPLÉTER : …] » et « XX € » s'affichent surlignées sur le
// site tant qu'elles ne sont pas remplacées par la vraie information.
import type { PhotoKey } from "./images";
import { typo } from "@/lib/typo";

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] };

export type Section = { title: string; blocks: Block[] };

export type Service = {
  slug: string;
  path: string;
  name: string;
  navLabel: string;
  summary: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  image: PhotoKey;
  secondaryImage?: PhotoKey;
  highlightsTitle: string;
  highlights: string[];
  sections: Section[];
  /** Rappel autoroute / voie express obligatoire */
  highwayNotice: boolean;
  serviceType: string;
  faqIds: string[];
};

const p = (text: string): Block => ({ type: "p", text });
const list = (...items: string[]): Block => ({ type: "list", items });

export const services: Service[] = typo<Service[]>([
  {
    slug: "depannage-nice",
    path: "/depannage-nice",
    name: "Dépannage sur place",
    navLabel: "Dépannage",
    summary: "Batterie à plat, crevaison, panne d'essence : on vient à vous pour vous remettre en route.",
    h1: "Dépannage auto sur place à Nice, 24h/24",
    metaTitle: "Dépannage auto à Nice 24h/24 : batterie, crevaison, panne",
    metaDescription:
      "Batterie à plat, crevaison ou panne d'essence à Nice ? Dépanneur Express intervient sur place 24h/24 et 7j/7. Devis gratuit au 07 60 41 23 78.",
    intro: [
      "Votre voiture ne démarre plus, un pneu est crevé ou le réservoir est vide ? Appelez-nous. Nous venons à vous, où que vous soyez à Nice et dans les environs.",
      "Si la panne se règle sur place, vous repartez au volant. Sinon, nous remorquons le véhicule vers le garage de votre choix.",
    ],
    image: "changement-roue-depannage",
    secondaryImage: "depanneuse-nuit-nice",
    highlightsTitle: "Les pannes que nous réglons sur place",
    highlights: [
      "Batterie à plat : tentative de redémarrage sur place.",
      "Crevaison : pose de votre roue de secours.",
      "Panne d'essence ou de gazole : dépannage pour rejoindre une station.",
      "Autre panne : si le véhicule ne peut pas repartir, remorquage vers un garage.",
    ],
    sections: [
      {
        title: "En attendant notre arrivée",
        blocks: [
          list(
            "Allumez vos feux de détresse.",
            "Enfilez votre gilet jaune avant de sortir du véhicule.",
            "Placez le triangle à 30 mètres au moins, seulement si vous pouvez le faire sans danger.",
            "Faites sortir les passagers du côté opposé à la circulation et mettez-vous à l'abri, derrière la glissière s'il y en a une.",
          ),
        ],
      },
      {
        title: "Ce qu'il faut nous dire au téléphone",
        blocks: [
          list(
            "L'adresse exacte, ou votre position envoyée par WhatsApp.",
            "La marque et le modèle du véhicule.",
            "Ce qui se passe : ne démarre plus, pneu à plat, plus de carburant, voyant allumé…",
            "Où se trouve le véhicule : rue, parking extérieur, parking souterrain (avec le niveau).",
          ),
          p("Ces informations nous permettent de vous donner un devis gratuit et un délai d'arrivée dès l'appel."),
        ],
      },
      {
        title: "Si la voiture ne repart pas",
        blocks: [
          p(
            "Nous chargeons le véhicule et l'emmenons au garage de votre choix, chez vous, ou chez un garage partenaire. [À COMPLÉTER : nom des garages partenaires]",
          ),
          p("Si le garage est fermé, le véhicule peut être gardé en attendant : voir le gardiennage de véhicule."),
        ],
      },
      {
        title: "Partout dans Nice",
        blocks: [
          p(
            "Centre-ville et avenue Jean-Médecin, Vieux-Nice, port Lympia, Promenade des Anglais, Libération, Riquier, Saint-Roch, Cimiez, Nice-Nord, Saint-Isidore, Arénas et le secteur de l'aéroport, l'Ariane, Fabron, Magnan : nous intervenons dans tous les quartiers.",
          ),
        ],
      },
    ],
    highwayNotice: true,
    serviceType: "Dépannage automobile sur place",
    faqIds: ["delai", "prix", "nuit-week-end", "en-attendant"],
  },
  {
    slug: "remorquage-nice",
    path: "/remorquage-nice",
    name: "Remorquage",
    navLabel: "Remorquage",
    summary: "Votre véhicule ne roule plus ? Chargement sur plateau et transport, sur courte ou longue distance.",
    h1: "Remorquage de véhicule à Nice, courte et longue distance",
    metaTitle: "Remorquage voiture à Nice 24h/24 : courte et longue distance",
    metaDescription:
      "Remorquage de voiture, deux-roues ou utilitaire à Nice et sur la Côte d'Azur, 24h/24 et 7j/7, courte et longue distance. Devis gratuit au 07 60 41 23 78.",
    intro: [
      "Panne, accident ou véhicule immobilisé : nous chargeons votre véhicule sur le plateau de la dépanneuse et l'emmenons là où vous le souhaitez.",
      "Le devis est gratuit et vous connaissez le prix avant le chargement.",
    ],
    image: "remorquage-voiture-nice",
    secondaryImage: "remorquage-scooter-nuit-nice",
    highlightsTitle: "Ce que nous remorquons",
    highlights: [
      "Voitures, en panne ou accidentées.",
      "Motos et scooters.",
      "Utilitaires et camping-cars : voir la page dédiée.",
      "Véhicules de collection ou de prestige, transportés sur plateau.",
    ],
    sections: [
      {
        title: "Comment se passe un remorquage",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Vous appelez", text: "Ou vous envoyez votre position sur WhatsApp. On vous donne le prix et le délai d'arrivée." },
              { title: "On charge le véhicule", text: "Le véhicule est hissé et sanglé sur le plateau de la dépanneuse." },
              { title: "On le dépose", text: "Au garage de votre choix, chez vous, chez un garage partenaire ou en gardiennage." },
            ],
          },
          p("Transport du conducteur et des passagers avec le véhicule : [À COMPLÉTER : possible ou non, et combien de places]"),
        ],
      },
      {
        title: "Courte et longue distance",
        blocks: [
          p("Dans Nice et dans un rayon d'environ 50 km, du massif de l'Estérel à Menton, nous remorquons votre véhicule de jour comme de nuit."),
          p("Pour un trajet plus long, par exemple pour ramener une voiture dans votre région, voir le rapatriement de véhicule."),
        ],
      },
      {
        title: "Assurance et assistance",
        blocks: [
          p(
            "Si votre contrat d'assurance comprend une assistance, appelez d'abord votre assisteur : le remorquage peut être pris en charge. [À COMPLÉTER : Dépanneur Express travaille-t-il avec des sociétés d'assistance ?]",
          ),
        ],
      },
    ],
    highwayNotice: true,
    serviceType: "Remorquage de véhicules",
    faqIds: ["autoroute", "ou-emmener", "assurance", "passagers"],
  },
  {
    slug: "enlevement-epave-nice",
    path: "/enlevement-epave-nice",
    name: "Enlèvement d'épave",
    navLabel: "Épaves",
    summary: "Une voiture hors d'usage à faire partir ? On vient la chercher, avec les bons papiers.",
    h1: "Enlèvement d'épave à Nice et sur la Côte d'Azur",
    metaTitle: "Enlèvement d'épave à Nice : papiers, déroulé, rendez-vous",
    metaDescription:
      "Faire enlever une épave ou une voiture hors d'usage à Nice : papiers à prévoir (carte grise, pièce d'identité, non-gage), déroulé et rendez-vous au 07 60 41 23 78.",
    intro: [
      "Une voiture qui ne roule plus encombre votre garage, votre jardin ou une place de parking ? Nous venons la chercher.",
      "Voici ce qu'il faut préparer pour que l'enlèvement se fasse en une seule fois, sans mauvaise surprise.",
    ],
    image: "enlevement-vehicule-accidente",
    secondaryImage: "voiture-accidentee-depanneuse",
    highlightsTitle: "Les papiers à préparer",
    highlights: [
      "Une pièce d'identité du propriétaire, c'est-à-dire du titulaire de la carte grise.",
      "La carte grise du véhicule (certificat d'immatriculation), barrée par le propriétaire avec la mention « cédé pour destruction », la date et sa signature.",
      "Un certificat de non-gage (certificat de situation administrative) de moins de 15 jours. Il se demande gratuitement en ligne, sur le site officiel du ministère de l'Intérieur.",
      "Les clés du véhicule, si vous les avez.",
    ],
    sections: [
      {
        title: "Comment se déroule l'enlèvement",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Vous nous contactez",
                text: "Par téléphone ou sur WhatsApp, avec l'adresse, des photos du véhicule et de son accès (rue, cour, garage, parking).",
              },
              {
                title: "On vérifie les papiers et on fixe un rendez-vous",
                text: "Nous vous disons si le dossier est complet et convenons d'un créneau. Le prix vous est annoncé avant.",
              },
              {
                title: "On enlève le véhicule",
                text: "Le jour du rendez-vous, nous chargeons l'épave sur la dépanneuse. Présence du propriétaire : [À COMPLÉTER : obligatoire ou procuration possible]",
              },
              {
                title: "Le véhicule part en centre agréé",
                text: "Il est remis à un centre VHU agréé (véhicules hors d'usage). [À COMPLÉTER : nom du centre partenaire] C'est ce centre qui délivre le certificat de destruction et déclare la destruction à l'administration.",
              },
              {
                title: "Vous résiliez l'assurance",
                text: "Une fois le certificat de destruction reçu, vous pouvez résilier l'assurance du véhicule.",
              },
            ],
          },
        ],
      },
      {
        title: "Quels véhicules ?",
        blocks: [
          p("Voitures, utilitaires, motos et scooters, qu'ils roulent encore ou non, accidentés ou immobilisés depuis longtemps."),
          p("Autres cas : [À COMPLÉTER : camping-cars, poids lourds, véhicules sans roues ou brûlés acceptés ?]"),
        ],
      },
      {
        title: "Combien ça coûte ?",
        blocks: [
          p("Prix de l'enlèvement : [À COMPLÉTER : gratuit ou payant, et dans quels cas]. Dans tous les cas, le devis est gratuit et le prix est annoncé avant le rendez-vous."),
        ],
      },
      {
        title: "Cas particuliers",
        blocks: [
          p("Carte grise perdue, propriétaire décédé, véhicule gagé ou au nom d'une autre personne : appelez-nous pour en parler avant de fixer un rendez-vous. [À COMPLÉTER : cas acceptés et documents demandés]"),
        ],
      },
      {
        title: "Une épave dans la rue : attention à la fourrière",
        blocks: [
          p("Un véhicule laissé plus de 7 jours de suite au même endroit sur la voie publique est en stationnement abusif. Il peut être mis en fourrière, à vos frais. Mieux vaut organiser l'enlèvement avant."),
        ],
      },
    ],
    highwayNotice: false,
    serviceType: "Enlèvement d'épaves et de véhicules hors d'usage",
    faqIds: ["papiers-epave", "prix-epave", "prix"],
  },
  {
    slug: "rapatriement-vehicule",
    path: "/rapatriement-vehicule",
    name: "Rapatriement de véhicule",
    navLabel: "Rapatriement",
    summary: "Véhicule immobilisé loin de chez vous ou acheté dans une autre région : transport longue distance sur plateau.",
    h1: "Rapatriement de véhicule longue distance, depuis ou vers Nice",
    metaTitle: "Rapatriement de véhicule longue distance depuis Nice",
    metaDescription:
      "Panne loin de chez vous, achat d'un véhicule, retour au garage : Dépanneur Express transporte votre voiture sur plateau, depuis ou vers Nice. Devis gratuit.",
    intro: [
      "Votre voiture est immobilisée loin de votre domicile ? Vous avez acheté un véhicule dans une autre région ? Nous le transportons sur plateau, sans qu'il ait à rouler.",
    ],
    image: "rapatriement-voiture-sport-plateau",
    secondaryImage: "chargement-voiture-sport-depanneuse",
    highlightsTitle: "Quand faire appel au rapatriement",
    highlights: [
      "Panne ou accident pendant un séjour sur la Côte d'Azur : retour du véhicule vers votre garage habituel.",
      "Achat d'un véhicule d'occasion : transport depuis chez le vendeur.",
      "Véhicule qui ne roule pas à déplacer d'une ville à une autre.",
      "Véhicule de collection ou de prestige à transporter sans kilomètres au compteur.",
    ],
    sections: [
      {
        title: "Destinations",
        blocks: [p("Distances et destinations couvertes : [À COMPLÉTER : France entière, pays voisins (Italie, Monaco) ?]")],
      },
      {
        title: "Pour préparer votre devis",
        blocks: [
          list(
            "Les adresses de départ et d'arrivée.",
            "La marque et le modèle du véhicule.",
            "Son état : il roule ou non, il a ses clés ou non.",
            "La date souhaitée.",
            "Une personne à contacter au départ et à l'arrivée.",
          ),
          p("Délai habituel de prise en charge : [À COMPLÉTER : délai entre la demande et l'enlèvement du véhicule]"),
        ],
      },
      {
        title: "Assurance et assistance",
        blocks: [
          p("Si votre véhicule est couvert par une assistance, vérifiez d'abord votre contrat : le rapatriement peut être pris en charge."),
        ],
      },
    ],
    highwayNotice: false,
    serviceType: "Rapatriement et transport de véhicules",
    faqIds: ["assurance", "zone", "prix"],
  },
  {
    slug: "depannage-poids-lourds-utilitaires",
    path: "/depannage-poids-lourds-utilitaires",
    name: "Utilitaires, camping-cars et poids lourds",
    navLabel: "Utilitaires et poids lourds",
    summary: "Fourgon, camping-car ou poids lourd immobilisé : dépannage et remorquage adaptés au gabarit.",
    h1: "Dépannage d'utilitaires, camping-cars et poids lourds à Nice",
    metaTitle: "Dépannage utilitaire, camping-car et poids lourd à Nice",
    metaDescription:
      "Fourgon, camping-car ou poids lourd en panne à Nice ou sur la Côte d'Azur ? Dépannage et remorquage 24h/24 et 7j/7. Devis gratuit au 07 60 41 23 78.",
    intro: [
      "Un utilitaire immobilisé, c'est une journée de travail perdue. Un camping-car en panne, ce sont des vacances qui s'arrêtent. Appelez-nous, de jour comme de nuit.",
    ],
    image: "utilitaire-plateau-depanneuse-nice",
    secondaryImage: "transport-minibus-depanneuse",
    highlightsTitle: "Les véhicules concernés",
    highlights: [
      "Fourgonnettes et fourgons d'artisans, de livreurs ou de loueurs.",
      "Minibus et véhicules de transport de personnes.",
      "Camping-cars et vans aménagés.",
      "Poids lourds : [À COMPLÉTER : tonnage maximum et moyens disponibles]",
    ],
    sections: [
      {
        title: "Utilitaires et fourgons",
        blocks: [
          p("Quand c'est possible, nous dépannons sur place pour que vous repreniez votre tournée. Sinon, nous remorquons le véhicule vers votre garage ou votre dépôt."),
        ],
      },
      {
        title: "Camping-cars et vans",
        blocks: [
          p("Au téléphone, donnez-nous la longueur, la hauteur et le poids total autorisé (PTAC) inscrits sur la carte grise. Sur une aire ou dans un camping, indiquez l'emplacement exact."),
        ],
      },
      {
        title: "Poids lourds",
        blocks: [
          p("[À COMPLÉTER : moyens pour les poids lourds (matériel, partenaires, tonnage)]. Appelez-nous pour vérifier ensemble la solution adaptée à votre véhicule."),
        ],
      },
      {
        title: "Les informations utiles",
        blocks: [
          list(
            "Le type de véhicule, son PTAC et ses dimensions.",
            "Le chargement à bord, s'il y en a un.",
            "Le lieu exact : zone d'activités, chantier, quai de livraison, aire de stationnement.",
            "Les contraintes d'accès : portail, hauteur, rue étroite.",
          ),
        ],
      },
    ],
    highwayNotice: true,
    serviceType: "Dépannage et remorquage d'utilitaires, camping-cars et poids lourds",
    faqIds: ["vehicules", "autoroute", "prix"],
  },
  {
    slug: "gardiennage-vehicule-nice",
    path: "/gardiennage-vehicule-nice",
    name: "Gardiennage de véhicule",
    navLabel: "Gardiennage",
    summary: "Le véhicule doit attendre l'expert ou le garage ? Nous le gardons pendant ce temps.",
    h1: "Gardiennage de véhicule à Nice",
    metaTitle: "Gardiennage de véhicule à Nice après panne ou accident",
    metaDescription:
      "Besoin de faire garder votre véhicule après un remorquage, en attendant l'expert ou le garage ? Dépanneur Express propose le gardiennage à Nice. Devis gratuit.",
    intro: [
      "Après une panne ou un accident, le véhicule doit parfois attendre : le passage d'un expert, une place au garage, une décision de l'assurance. Nous pouvons le garder pendant ce temps.",
    ],
    image: "gardiennage-vehicule-local-ferme",
    secondaryImage: "voiture-blanche-plateau-depanneuse",
    highlightsTitle: "Dans quels cas",
    highlights: [
      "En attente du passage de l'expert de l'assurance.",
      "En attente d'une place chez votre garagiste.",
      "Après un rapatriement, avant que vous puissiez récupérer le véhicule.",
      "En attendant un enlèvement d'épave.",
    ],
    sections: [
      {
        title: "Où est gardé le véhicule",
        blocks: [p("[À COMPLÉTER : lieu de gardiennage, type de stockage (couvert, fermé, surveillé ?) et horaires de restitution]")],
      },
      {
        title: "Tarif",
        blocks: [p("Gardiennage : XX € TTC par jour. Le prix est annoncé avant la prise en charge.")],
      },
      {
        title: "Récupérer votre véhicule",
        blocks: [p("Prévenez-nous à l'avance pour convenir d'un rendez-vous. Documents demandés : [À COMPLÉTER : pièce d'identité, carte grise ?]")],
      },
    ],
    highwayNotice: false,
    serviceType: "Gardiennage de véhicules",
    faqIds: ["ou-emmener", "prix", "paiement"],
  },
]);

export const extraService = typo({
  name: "Orientation vers des garages partenaires",
  text: "Si la réparation ne peut pas se faire sur place, nous vous orientons vers un garage partenaire. [À COMPLÉTER : liste des garages partenaires]",
});

export function getService(slug: string) {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Service inconnu : ${slug}`);
  return s;
}

// ---------------------------------------------------------------------------
// Tarifs indicatifs. Remplacer « XX € » par les vrais montants.
// Aucun prix n'a été inventé.
// ---------------------------------------------------------------------------
export type PriceRow = { label: string; detail: string; price: string; servicePath?: string };

export const pricing: PriceRow[] = typo<PriceRow[]>([
  {
    label: "Dépannage sur place à Nice",
    detail: "Batterie, crevaison, panne de carburant",
    price: "à partir de XX € TTC",
    servicePath: "/depannage-nice",
  },
  {
    label: "Remorquage dans Nice",
    detail: "Vers le garage de votre choix ou votre domicile",
    price: "à partir de XX € TTC",
    servicePath: "/remorquage-nice",
  },
  {
    label: "Remorquage autour de Nice",
    detail: "Dans un rayon d'environ 50 km",
    price: "XX € TTC + XX € par km",
    servicePath: "/remorquage-nice",
  },
  {
    label: "Rapatriement longue distance",
    detail: "Transport sur plateau, au-delà de la zone",
    price: "sur devis, environ XX € par km",
    servicePath: "/rapatriement-vehicule",
  },
  {
    label: "Enlèvement d'épave",
    detail: "Avec carte grise, pièce d'identité et non-gage",
    price: "XX € TTC [À COMPLÉTER : gratuit dans certains cas ?]",
    servicePath: "/enlevement-epave-nice",
  },
  {
    label: "Utilitaires et camping-cars",
    detail: "Selon le gabarit et le poids",
    price: "à partir de XX € TTC",
    servicePath: "/depannage-poids-lourds-utilitaires",
  },
  {
    label: "Poids lourds",
    detail: "Selon le tonnage",
    price: "sur devis",
    servicePath: "/depannage-poids-lourds-utilitaires",
  },
  {
    label: "Gardiennage",
    detail: "Par jour de garde",
    price: "XX € TTC par jour",
    servicePath: "/gardiennage-vehicule-nice",
  },
  {
    label: "Nuit, week-end et jours fériés",
    detail: "Majoration éventuelle",
    price: "XX € [À COMPLÉTER : majoration ou non]",
  },
]);

export const paymentMethods = typo("[À COMPLÉTER : moyens de paiement acceptés (espèces, carte bancaire, virement…)]");
