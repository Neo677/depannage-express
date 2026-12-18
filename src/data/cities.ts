// Villes de la zone d'intervention : SOURCE UNIQUE.
// Chaque ville a son propre texte (accès, quartiers, conseils, délai indicatif).
// Délais et distances : estimations depuis le centre de Nice, hors heures de
// pointe, à faire valider par le gérant (voir NOTES.md).
// Pour ajouter une ville : copier un objet, changer le slug et TOUT le texte.

import { typo } from "@/lib/typo";

export type City = {
  slug: string;
  name: string;
  /** « à Antibes », « à Monaco », « au Rouret » */
  inName: string;
  postalCode: string;
  lat: number;
  lng: number;
  distanceKm: number;
  driveTime: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  access: string[];
  areas: string[];
  tips: string[];
  /** Ville desservie par l'A8 : affiche le rappel autoroute */
  highway: boolean;
  nearby: string[];
};

export const NICE = { name: "Nice", lat: 43.7009, lng: 7.2683 };

export const cities: City[] = typo<City[]>([
  {
    slug: "saint-laurent-du-var",
    name: "Saint-Laurent-du-Var",
    inName: "à Saint-Laurent-du-Var",
    postalCode: "06700",
    lat: 43.673,
    lng: 7.19,
    distanceKm: 11,
    driveTime: "15 à 20 min",
    metaTitle: "Dépanneur à Saint-Laurent-du-Var 24h/24, à 15 min de Nice",
    metaDescription:
      "Dépannage, remorquage et enlèvement d'épave à Saint-Laurent-du-Var, de Cap 3000 aux Pugets, 24h/24 et 7j/7. Devis gratuit au 07 60 41 23 78.",
    h1: "Dépanneur à Saint-Laurent-du-Var, juste de l'autre côté du Var",
    intro: [
      "Saint-Laurent-du-Var est la commune la plus proche de notre base : à peine 11 km du centre de Nice. Il faut en général 15 à 20 minutes pour arriver.",
      "Panne au centre commercial, dans les collines ou en sortant de l'aéroport : appelez-nous ou envoyez votre position sur WhatsApp.",
    ],
    access: [
      "Autoroute A8, sortie Saint-Laurent-du-Var.",
      "Bord de mer (RD 6098), entre Nice et Cagnes-sur-Mer.",
      "Pont Napoléon III, depuis le secteur de l'aéroport Nice Côte d'Azur.",
    ],
    areas: ["Centre et vieux village", "Port de Saint-Laurent", "Cap 3000", "Les Pugets", "Montaleigne", "Zones d'activités le long du Var"],
    tips: [
      "Au centre commercial Cap 3000, indiquez le parking, le niveau et l'entrée la plus proche : on vous retrouve plus vite.",
      "L'aéroport Nice Côte d'Azur est juste en face, de l'autre côté du Var. Si vous tombez en panne en sortant de l'aéroport, dites-nous de quel côté du fleuve vous êtes.",
      "Dans les collines des Pugets et de Montaleigne, certaines routes sont étroites et en pente : signalez-le, cela change la façon de charger le véhicule.",
    ],
    highway: true,
    nearby: ["cagnes-sur-mer", "villeneuve-loubet", "antibes"],
  },
  {
    slug: "cagnes-sur-mer",
    name: "Cagnes-sur-Mer",
    inName: "à Cagnes-sur-Mer",
    postalCode: "06800",
    lat: 43.6637,
    lng: 7.1489,
    distanceKm: 15,
    driveTime: "20 à 25 min",
    metaTitle: "Dépanneur à Cagnes-sur-Mer 24h/24 : dépannage, remorquage",
    metaDescription:
      "Dépannage et remorquage à Cagnes-sur-Mer, du Cros-de-Cagnes au Haut-de-Cagnes, 24h/24 et 7j/7. Environ 20 min depuis Nice. Devis gratuit au 07 60 41 23 78.",
    h1: "Dépanneur à Cagnes-sur-Mer, du bord de mer au Haut-de-Cagnes",
    intro: [
      "Du Cros-de-Cagnes au Haut-de-Cagnes, nous intervenons sur toute la commune, de jour comme de nuit.",
      "Cagnes-sur-Mer est à une quinzaine de kilomètres de Nice : comptez 20 à 25 minutes hors heures de pointe.",
    ],
    access: [
      "Autoroute A8, sortie Cagnes-sur-Mer.",
      "Bord de mer (RD 6098), depuis Saint-Laurent-du-Var.",
      "Avenue de Nice et RD 6007, pour rejoindre le centre-ville.",
    ],
    areas: ["Cros-de-Cagnes", "Haut-de-Cagnes", "Centre-ville", "Hippodrome de la Côte d'Azur", "Polygone Riviera", "Val-Fleuri", "Les Collettes"],
    tips: [
      "Le Haut-de-Cagnes est un village perché aux rues étroites et pentues : une dépanneuse ne passe pas partout. Dites-nous où se trouve le véhicule ; si besoin, nous chercherons ensemble l'endroit accessible le plus proche.",
      "Les jours de courses à l'hippodrome et le samedi autour du Polygone Riviera, le secteur est chargé : comptez quelques minutes de plus.",
      "Sur le bord de mer, si la voiture roule encore un peu, rangez-la sur une contre-allée ou un parking pour attendre en sécurité.",
    ],
    highway: true,
    nearby: ["saint-laurent-du-var", "villeneuve-loubet", "le-rouret"],
  },
  {
    slug: "villeneuve-loubet",
    name: "Villeneuve-Loubet",
    inName: "à Villeneuve-Loubet",
    postalCode: "06270",
    lat: 43.6589,
    lng: 7.1219,
    distanceKm: 18,
    driveTime: "environ 25 min",
    metaTitle: "Dépanneur à Villeneuve-Loubet 24h/24, Marina et village",
    metaDescription:
      "Dépannage, remorquage et épaves à Villeneuve-Loubet, de la Marina Baie des Anges au village, 24h/24. Environ 25 min depuis Nice. Devis gratuit au 07 60 41 23 78.",
    h1: "Dépanneur à Villeneuve-Loubet, de la Marina au village",
    intro: [
      "Entre Cagnes-sur-Mer et Antibes, Villeneuve-Loubet est à moins de 20 km de Nice. Nous y arrivons en 25 minutes environ, par l'A8 ou par le bord de mer.",
    ],
    access: [
      "Autoroute A8, sortie Villeneuve-Loubet.",
      "Bord de mer (RD 6098), le long de la Marina Baie des Anges.",
      "Route de Grasse (RD 2085), vers le village et Roquefort-les-Pins.",
    ],
    areas: ["Villeneuve-Loubet Plage", "Marina Baie des Anges", "Village", "Les Maurettes", "Zones commerciales près de l'A8", "Bords du Loup"],
    tips: [
      "À la Marina Baie des Anges, les parkings sont privés : indiquez le bâtiment et l'accès. Il faudra peut-être un badge ou l'accord du gardien pour entrer.",
      "Les grandes zones commerciales sont très fréquentées le samedi : donnez-nous l'entrée de parking la plus proche de votre véhicule.",
      "Le long de la RD 6098, la circulation est rapide : attendez derrière la glissière ou sur le trottoir, jamais entre le véhicule et la route.",
    ],
    highway: true,
    nearby: ["cagnes-sur-mer", "antibes", "biot"],
  },
  {
    slug: "antibes",
    name: "Antibes",
    inName: "à Antibes",
    postalCode: "06600",
    lat: 43.5808,
    lng: 7.1251,
    distanceKm: 24,
    driveTime: "environ 30 min",
    metaTitle: "Dépanneur à Antibes et Juan-les-Pins 24h/24",
    metaDescription:
      "Dépannage, remorquage et enlèvement d'épave à Antibes, Juan-les-Pins et au Cap d'Antibes, 24h/24 et 7j/7. Environ 30 min depuis Nice. Devis gratuit.",
    h1: "Dépanneur à Antibes et Juan-les-Pins, 24h/24",
    intro: [
      "Antibes, Juan-les-Pins, le Cap d'Antibes : nous intervenons sur toute la commune, de jour comme de nuit.",
      "Depuis Nice, il faut compter environ 30 minutes par l'A8, hors heures de pointe.",
    ],
    access: [
      "Autoroute A8, sortie Antibes.",
      "Route du bord de mer (RD 6098), entre Villeneuve-Loubet, Antibes et Golfe-Juan.",
      "RD 6007, l'ancienne nationale 7, vers Biot et Golfe-Juan.",
    ],
    areas: ["Vieil Antibes", "Port Vauban", "Juan-les-Pins", "Cap d'Antibes", "La Fontonne", "Les Semboules", "La Brague"],
    tips: [
      "En été, la circulation est dense autour de Juan-les-Pins et du bord de mer : donnez-nous un repère précis (numéro, plage, commerce) pour gagner du temps.",
      "Dans les parkings souterrains du centre, indiquez le nom du parking et le niveau : la hauteur sous plafond change la façon d'intervenir.",
      "Sur le Cap d'Antibes, les routes sont étroites : signalez si votre véhicule gêne la circulation, nous vous dirons comment attendre en sécurité.",
    ],
    highway: true,
    nearby: ["biot", "villeneuve-loubet", "cannes"],
  },
  {
    slug: "biot",
    name: "Biot",
    inName: "à Biot",
    postalCode: "06410",
    lat: 43.6286,
    lng: 7.0956,
    distanceKm: 25,
    driveTime: "30 à 35 min",
    metaTitle: "Dépanneur à Biot et Sophia Antipolis 24h/24",
    metaDescription:
      "Dépannage et remorquage à Biot, de La Brague à Sophia Antipolis, 24h/24 et 7j/7. 30 à 35 min depuis Nice. Devis gratuit au 07 60 41 23 78.",
    h1: "Dépanneur à Biot, du village à Sophia Antipolis",
    intro: [
      "Le village de Biot, le secteur de La Brague et la partie biotoise de Sophia Antipolis sont dans notre zone d'intervention.",
      "Comptez 30 à 35 minutes depuis Nice, selon l'heure.",
    ],
    access: [
      "Autoroute A8, sortie Antibes, puis direction Biot.",
      "Bord de mer (RD 6098), au niveau de La Brague.",
      "Route de Valbonne, vers Sophia Antipolis.",
    ],
    areas: ["Village de Biot", "La Brague", "Sophia Antipolis (secteur Saint-Philippe)", "Quartiers résidentiels des collines"],
    tips: [
      "Le cœur du village est en grande partie piéton : si votre voiture peut encore rouler un peu, retrouvons-nous sur le parking le plus proche.",
      "Sur les parkings d'entreprises de Sophia Antipolis, donnez-nous le nom du bâtiment et prévenez l'accueil ou la sécurité du site.",
      "Aux heures d'arrivée et de départ des bureaux, les ronds-points de la technopole sont saturés : le délai peut s'allonger.",
    ],
    highway: true,
    nearby: ["antibes", "valbonne", "villeneuve-loubet"],
  },
  {
    slug: "valbonne",
    name: "Valbonne",
    inName: "à Valbonne",
    postalCode: "06560",
    lat: 43.6417,
    lng: 7.0089,
    distanceKm: 30,
    driveTime: "35 à 40 min",
    metaTitle: "Dépanneur à Valbonne Sophia Antipolis 24h/24",
    metaDescription:
      "Dépannage et remorquage à Valbonne et Sophia Antipolis, parkings d'entreprises compris, 24h/24 et 7j/7. 35 à 40 min depuis Nice. Devis gratuit.",
    h1: "Dépanneur à Valbonne et Sophia Antipolis",
    intro: [
      "Du vieux village de Valbonne aux parkings des entreprises de Sophia Antipolis, nous intervenons 24h/24.",
      "Depuis Nice, comptez 35 à 40 minutes hors heures de pointe.",
    ],
    access: [
      "Autoroute A8, sortie Antibes, puis direction Sophia Antipolis.",
      "Routes départementales vers Biot, Mougins et Grasse.",
    ],
    areas: ["Village de Valbonne", "Sophia Antipolis", "Garbejaire", "Haut-Sartoux", "Quartiers résidentiels"],
    tips: [
      "À Sophia Antipolis, les parkings d'entreprise ont souvent une barrière : prévenez l'accueil ou la sécurité pour que la dépanneuse puisse entrer.",
      "Aux heures d'embauche et de sortie des bureaux, les ronds-points de la technopole sont saturés : prévoyez un délai un peu plus long.",
      "Le soir et le week-end, la technopole est très calme : envoyez votre position par WhatsApp, c'est le moyen le plus sûr de vous trouver.",
    ],
    highway: true,
    nearby: ["biot", "mougins", "mouans-sartoux"],
  },
  {
    slug: "le-rouret",
    name: "Le Rouret",
    inName: "au Rouret",
    postalCode: "06650",
    lat: 43.68,
    lng: 7.0067,
    distanceKm: 28,
    driveTime: "environ 40 min",
    metaTitle: "Dépanneur au Rouret 24h/24, sur la route de Grasse",
    metaDescription:
      "Dépannage, remorquage et enlèvement d'épave au Rouret et sur la RD 2085, 24h/24 et 7j/7. Environ 40 min depuis Nice. Devis gratuit au 07 60 41 23 78.",
    h1: "Dépanneur au Rouret, sur la route de Nice à Grasse",
    intro: [
      "Sur la route entre Nice et Grasse, Le Rouret est à environ 40 minutes du centre de Nice. Nous y intervenons de jour comme de nuit.",
    ],
    access: [
      "RD 2085, la route de Grasse, par Villeneuve-Loubet et Roquefort-les-Pins.",
      "Liaisons vers Châteauneuf-Grasse et Opio.",
    ],
    areas: ["Village", "Abords de la RD 2085", "Quartiers résidentiels et chemins des collines"],
    tips: [
      "Beaucoup de maisons sont desservies par des chemins étroits : dites-nous si une dépanneuse peut y faire demi-tour.",
      "Sur la RD 2085, en cas de panne, rangez-vous sur un accotement large ou un parking, feux de détresse allumés.",
      "Une épave à faire enlever dans un jardin ou un garage ? Envoyez-nous une photo de l'accès sur WhatsApp avant le rendez-vous.",
    ],
    highway: false,
    nearby: ["valbonne", "grasse", "villeneuve-loubet"],
  },
  {
    slug: "monaco",
    name: "Monaco",
    inName: "à Monaco",
    postalCode: "98000",
    lat: 43.7384,
    lng: 7.4246,
    distanceKm: 20,
    driveTime: "30 à 35 min",
    metaTitle: "Dépanneur à Monaco 24h/24 : dépannage et remorquage",
    metaDescription:
      "Dépannage et remorquage en Principauté de Monaco, de Monte-Carlo à Fontvieille, 24h/24 et 7j/7. 30 à 35 min depuis Nice. Devis gratuit au 07 60 41 23 78.",
    h1: "Dépanneur à Monaco, de Monte-Carlo à Fontvieille",
    intro: [
      "Monaco est à une vingtaine de kilomètres de Nice. Selon la route et la circulation, comptez 30 à 35 minutes pour arriver en Principauté.",
      "Conditions d'intervention en Principauté : [À COMPLÉTER : autorisations ou règles particulières à Monaco]",
    ],
    access: [
      "Basse Corniche, en bord de mer, par Villefranche-sur-Mer, Beaulieu-sur-Mer et Cap-d'Ail.",
      "Moyenne Corniche, par Èze.",
      "Autoroute A8, sortie Monaco.",
    ],
    areas: ["Monte-Carlo", "La Condamine", "Fontvieille", "Monaco-Ville", "Larvotto", "Moneghetti", "Beausoleil et Cap-d'Ail (communes voisines)"],
    tips: [
      "La Principauté compte de nombreux parkings souterrains : indiquez le nom du parking, le niveau et le numéro de place.",
      "Pendant le Grand Prix et ses préparatifs, beaucoup de rues sont fermées ou modifiées : le délai d'arrivée peut s'allonger.",
      "Près de la frontière, à Beausoleil ou Cap-d'Ail, précisez si vous êtes côté français ou monégasque.",
    ],
    highway: true,
    nearby: ["menton"],
  },
  {
    slug: "menton",
    name: "Menton",
    inName: "à Menton",
    postalCode: "06500",
    lat: 43.7747,
    lng: 7.4975,
    distanceKm: 31,
    driveTime: "35 à 45 min",
    metaTitle: "Dépanneur à Menton 24h/24 : dépannage et remorquage",
    metaDescription:
      "Dépannage, remorquage et enlèvement d'épave à Menton, de Garavan au Careï, 24h/24 et 7j/7. 35 à 45 min depuis Nice. Devis gratuit au 07 60 41 23 78.",
    h1: "Dépanneur à Menton, jusqu'à la frontière italienne",
    intro: [
      "Menton, dernière ville avant l'Italie, est à une trentaine de kilomètres de Nice. Nous y intervenons 24h/24 : comptez 35 à 45 minutes selon la route.",
    ],
    access: [
      "Autoroute A8, sortie Menton.",
      "Basse Corniche, par Monaco et Roquebrune-Cap-Martin.",
      "Moyenne Corniche, par Èze et Roquebrune-Cap-Martin.",
    ],
    areas: ["Vieille ville", "Garavan", "Careï", "Borrigo", "Les Sablettes", "Roquebrune-Cap-Martin (commune voisine)"],
    tips: [
      "En février, la Fête du Citron change la circulation dans le centre : donnez-nous votre position exacte.",
      "Dans les vallées du Careï et du Borrigo, les routes sont sinueuses : un repère visible (pont, chapelle, commerce) nous aide à vous trouver.",
      "Intervention côté italien : [À COMPLÉTER : possible ou non]",
    ],
    highway: true,
    nearby: ["monaco"],
  },
  {
    slug: "cannes",
    name: "Cannes",
    inName: "à Cannes",
    postalCode: "06400",
    lat: 43.5528,
    lng: 7.0174,
    distanceKm: 33,
    driveTime: "35 à 40 min",
    metaTitle: "Dépanneur à Cannes 24h/24 : dépannage, remorquage, épave",
    metaDescription:
      "Dépannage, remorquage et enlèvement d'épave à Cannes, de la Croisette à La Bocca, 24h/24 et 7j/7. 35 à 40 min depuis Nice. Devis gratuit au 07 60 41 23 78.",
    h1: "Dépanneur à Cannes, de la Croisette à La Bocca",
    intro: [
      "Croisette, Suquet, La Bocca, Californie : nous dépannons et remorquons dans tout Cannes, 24h/24.",
      "Comptez 35 à 40 minutes depuis Nice par l'A8, hors heures de pointe.",
    ],
    access: [
      "Autoroute A8, sorties de Cannes et de Mougins.",
      "Pénétrante Cannes–Grasse (RD 6185), vers Le Cannet, Mougins et Grasse.",
      "Boulevard du Midi et Croisette, en bord de mer.",
      "RD 6007, vers La Bocca et Mandelieu-la-Napoule.",
    ],
    areas: ["La Croisette", "Le Suquet", "Centre-ville", "La Bocca", "La Californie", "Palm Beach", "Ranguin", "Le Cannet (commune voisine)"],
    tips: [
      "Pendant le Festival en mai et les grands congrès, l'accès à la Croisette et aux abords du Palais des Festivals est souvent restreint : envoyez votre position par WhatsApp, c'est le plus fiable.",
      "Sur un axe très fréquenté comme la Croisette ou le boulevard Carnot, allumez vos feux de détresse et attendez sur le trottoir.",
      "À La Bocca et dans les zones commerciales, précisez le parking et l'entrée la plus proche.",
    ],
    highway: true,
    nearby: ["mougins", "mandelieu-la-napoule", "antibes"],
  },
  {
    slug: "mougins",
    name: "Mougins",
    inName: "à Mougins",
    postalCode: "06250",
    lat: 43.6,
    lng: 6.995,
    distanceKm: 33,
    driveTime: "35 à 40 min",
    metaTitle: "Dépanneur à Mougins 24h/24 : dépannage et remorquage",
    metaDescription:
      "Dépannage, remorquage et enlèvement d'épave à Mougins, du vieux village à Mougins-le-Haut, 24h/24 et 7j/7. 35 à 40 min depuis Nice. Devis gratuit.",
    h1: "Dépanneur à Mougins, du village à Mougins-le-Haut",
    intro: [
      "Du vieux village perché à Mougins-le-Haut, nous intervenons sur toute la commune, à 35 à 40 minutes de Nice par l'A8.",
    ],
    access: [
      "Autoroute A8, sortie Cannes–Mougins.",
      "Pénétrante Cannes–Grasse (RD 6185).",
      "Routes vers Sophia Antipolis et Valbonne.",
    ],
    areas: ["Vieux village", "Mougins-le-Haut", "Val de Mougins", "Secteurs proches de Sophia Antipolis"],
    tips: [
      "Beaucoup de villas sont desservies par des chemins privés : précisez le portail, le code d'accès éventuel et l'endroit exact du véhicule.",
      "Sur la pénétrante Cannes–Grasse, en cas de panne, sortez du véhicule côté accotement et attendez derrière la glissière.",
      "Une voiture qui ne roule plus depuis longtemps dans une propriété ? Envoyez-nous une photo de l'accès pour préparer l'enlèvement.",
    ],
    highway: true,
    nearby: ["cannes", "mouans-sartoux", "valbonne"],
  },
  {
    slug: "mouans-sartoux",
    name: "Mouans-Sartoux",
    inName: "à Mouans-Sartoux",
    postalCode: "06370",
    lat: 43.6206,
    lng: 6.9706,
    distanceKm: 37,
    driveTime: "40 à 45 min",
    metaTitle: "Dépanneur à Mouans-Sartoux 24h/24, entre Cannes et Grasse",
    metaDescription:
      "Dépannage, remorquage et enlèvement d'épave à Mouans-Sartoux, 24h/24 et 7j/7. 40 à 45 min depuis Nice par la pénétrante. Devis gratuit au 07 60 41 23 78.",
    h1: "Dépanneur à Mouans-Sartoux, entre Mougins et Grasse",
    intro: [
      "Entre Mougins et Grasse, Mouans-Sartoux est desservie par la pénétrante Cannes–Grasse. Depuis Nice, comptez 40 à 45 minutes.",
    ],
    access: [
      "Autoroute A8, sortie Cannes–Mougins, puis pénétrante Cannes–Grasse (RD 6185).",
      "Routes vers Mougins, Valbonne et Grasse.",
    ],
    areas: ["Centre et château", "Abords de la gare", "Zones d'activités", "Quartiers résidentiels"],
    tips: [
      "Le centre est petit et souvent chargé : un point de rendez-vous précis (gare, château, parking) nous fait gagner du temps.",
      "En zone d'activités, indiquez le nom de l'entreprise et le portail par lequel entrer.",
      "Sur la pénétrante, la circulation est rapide : ne restez pas dans le véhicule, attendez derrière la glissière.",
    ],
    highway: false,
    nearby: ["mougins", "grasse", "pegomas"],
  },
  {
    slug: "grasse",
    name: "Grasse",
    inName: "à Grasse",
    postalCode: "06130",
    lat: 43.6589,
    lng: 6.9231,
    distanceKm: 42,
    driveTime: "45 à 50 min",
    metaTitle: "Dépanneur à Grasse 24h/24 : dépannage, remorquage, épave",
    metaDescription:
      "Dépannage, remorquage et enlèvement d'épave à Grasse et dans ses hameaux, 24h/24 et 7j/7. 45 à 50 min depuis Nice. Devis gratuit au 07 60 41 23 78.",
    h1: "Dépanneur à Grasse et dans ses hameaux",
    intro: [
      "Grasse et ses hameaux, de Saint-Jacques à Plascassier, font partie de notre zone. Depuis Nice, comptez 45 à 50 minutes par l'A8 puis la pénétrante Cannes–Grasse.",
      "Le délai est plus long qu'à Nice : nous vous donnons une estimation précise au moment de l'appel.",
    ],
    access: [
      "Pénétrante Cannes–Grasse (RD 6185), depuis l'A8.",
      "Route de Nice (RD 2085), par Le Rouret et Châteauneuf-Grasse.",
      "Route Napoléon (RD 6085), vers le haut pays.",
    ],
    areas: ["Centre historique", "Saint-Jacques", "Saint-Claude", "Saint-Antoine", "Le Plan de Grasse", "Plascassier", "Magagnosc"],
    tips: [
      "Le centre historique est en pente, avec des rues étroites : donnez-nous l'adresse exacte et la rue accessible la plus proche.",
      "L'hiver, les routes des hauteurs peuvent être verglacées tôt le matin. Attendez à l'abri, feux de détresse allumés.",
      "Sur la route Napoléon, au-delà de Grasse, dites-nous jusqu'où vous êtes monté : la zone d'environ 50 km a ses limites.",
    ],
    highway: false,
    nearby: ["mouans-sartoux", "le-rouret", "pegomas"],
  },
  {
    slug: "mandelieu-la-napoule",
    name: "Mandelieu-la-Napoule",
    inName: "à Mandelieu-la-Napoule",
    postalCode: "06210",
    lat: 43.5463,
    lng: 6.9381,
    distanceKm: 42,
    driveTime: "40 à 45 min",
    metaTitle: "Dépanneur à Mandelieu-la-Napoule 24h/24",
    metaDescription:
      "Dépannage, remorquage et enlèvement d'épave à Mandelieu-la-Napoule, de La Napoule à Capitou, 24h/24 et 7j/7. 40 à 45 min depuis Nice. Devis gratuit.",
    h1: "Dépanneur à Mandelieu-la-Napoule, au pied de l'Estérel",
    intro: [
      "À l'ouest de Cannes, au pied du massif de l'Estérel, Mandelieu-la-Napoule marque la limite ouest de notre zone. Comptez 40 à 45 minutes depuis Nice par l'A8.",
    ],
    access: [
      "Autoroute A8, sortie Mandelieu-la-Napoule.",
      "RD 6098, en bord de mer, vers Théoule-sur-Mer et la corniche de l'Estérel.",
      "RD 6007, vers Cannes La Bocca.",
    ],
    areas: ["La Napoule", "Centre-ville", "Capitou", "Minelle", "Ports de plaisance"],
    tips: [
      "Sur la corniche de l'Estérel, la route est sinueuse et étroite : arrêtez-vous dans un renfoncement si vous le pouvez, et signalez-le-nous.",
      "Sur les ports de plaisance, indiquez le quai et l'entrée du parking.",
      "Dans les quartiers bas proches de la Siagne, ne vous engagez jamais sur une route inondée après de fortes pluies.",
    ],
    highway: true,
    nearby: ["cannes", "pegomas"],
  },
  {
    slug: "pegomas",
    name: "Pégomas",
    inName: "à Pégomas",
    postalCode: "06580",
    lat: 43.5967,
    lng: 6.9325,
    distanceKm: 43,
    driveTime: "45 à 50 min",
    metaTitle: "Dépanneur à Pégomas 24h/24, dans la plaine de la Siagne",
    metaDescription:
      "Dépannage, remorquage et enlèvement d'épave à Pégomas et dans la plaine de la Siagne, 24h/24 et 7j/7. 45 à 50 min depuis Nice. Devis gratuit.",
    h1: "Dépanneur à Pégomas, dans la plaine de la Siagne",
    intro: [
      "Dans la plaine de la Siagne, entre Mandelieu-la-Napoule et Grasse, Pégomas est à 45 à 50 minutes de Nice. Nous y intervenons 24h/24.",
    ],
    access: [
      "Autoroute A8, sortie Mandelieu-la-Napoule, puis routes de la plaine de la Siagne.",
      "Liaisons vers La Roquette-sur-Siagne, Mouans-Sartoux et Grasse.",
    ],
    areas: ["Village", "Quartiers de la plaine", "Bords de la Siagne", "Zones d'activités"],
    tips: [
      "Après de fortes pluies, certaines routes de la plaine peuvent être inondées : ne vous engagez jamais sur une route submergée.",
      "Les chemins de campagne sont étroits : donnez-nous un repère (pont, rond-point, commerce).",
      "Une épave à faire partir d'un terrain ? Une photo de l'accès sur WhatsApp nous permet de préparer l'enlèvement.",
    ],
    highway: false,
    nearby: ["mandelieu-la-napoule", "mouans-sartoux", "grasse"],
  },
]);

export function getCity(slug: string) {
  return cities.find((c) => c.slug === slug);
}

/** Villes triées par distance depuis Nice */
export const citiesByDistance = [...cities].sort((a, b) => a.distanceKm - b.distanceKm);
