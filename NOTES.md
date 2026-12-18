# Notes de projet : maquette Dépanneur Express

Maquette réalisée le 18 décembre 2026. Ce fichier liste les choix faits, tout ce qui reste à compléter, les images
récupérées et les scores mesurés.

## ⚠️ Droits des photos : à vérifier avant toute mise en ligne définitive

Toutes les photos du site viennent du site actuel (`depannage-express-06.fr`, créé avec Local.fr). **Certaines
peuvent être des images fournies par Local.fr dans le cadre de l'abonnement** (photos de banque d'images), et non
des photos appartenant à l'entreprise. Leur réutilisation hors de Local.fr n'est pas forcément autorisée.

- Probablement prises par l'entreprise (dépanneuse floquée « Dépanneur Express » et numéro visibles) :
  `remorquage-voiture-nice`, `depanneuse-nuit-nice`, `utilitaire-plateau-depanneuse-nice`, et sans doute
  `voiture-blanche-plateau-depanneuse`, `rapatriement-voiture-sport-plateau`, `chargement-voiture-sport-depanneuse`,
  `transport-minibus-depanneuse`, `remorquage-scooter-nuit-nice`.
- D'aspect « banque d'images », à vérifier en priorité : `enlevement-vehicule-accidente`,
  `voiture-accidentee-depanneuse`, `gardiennage-vehicule-local-ferme`, `changement-roue-depannage`.
- Le logo est celui du site actuel : vérifier qui en détient les droits (entreprise ou Local.fr).

Aucune photo n'a été prise ailleurs sur le web. Le mieux reste que le gérant fournisse ses propres photos
(dépanneuses, interventions de nuit, local de gardiennage).

## Choix faits

### Technique
- **Next.js 16.5.3** (dernière version stable), App Router, TypeScript, React 19.3, Tailwind CSS 4.3. Projet créé
  avec `create-next-app` 16.5.3.
- **Pages 100 % statiques.** L'option `cacheComponents` proposée par `create-next-app` a été retirée : elle sert au
  rendu dynamique, inutile ici. Les 15 pages villes sont générées au build (`generateStaticParams`,
  `dynamicParams = false` : toute autre ville renvoie une 404).
- **Images** : pré-optimisées en WebP par `scripts/optimize-images.mjs` (sharp), puis servies par `next/image` avec
  un loader personnalisé (`src/lib/image-loader.ts`) qui choisit le bon fichier. Pas d'optimisation à la volée, donc
  aucun coût d'optimisation d'images sur Vercel.
- **Largeurs** : 640, 1024 et 1600 px comme demandé, **plus 320 px** pour les vignettes de la liste des services
  (elles pesaient 16 à 43 Ko en 640 px pour un affichage à 104 px ; 6 à 13 Ko en 320 px). Les photos d'origine font
  souvent 800 px de large : elles ne sont jamais agrandies, la plus grande variante fait alors 800 px.
- **Image du hero** : la propriété `priority` est dépréciée depuis Next.js 16. Remplacée par l'équivalent
  recommandé : `preload` + `loading="eager"` + `fetchPriority="high"`, avec dimensions explicites.
- **Polices** auto-hébergées par `next/font` : Barlow Condensed 800 italique pour les titres (inspirée de la
  signalétique routière, proche du lettrage du logo) et Atkinson Hyperlegible 400/700 pour le texte (conçue pour la
  lisibilité). Atkinson Hyperlegible *Next* a été écartée : Next.js n'a pas ses métriques de repli, ce qui produisait
  un warning au build et un risque de décalage de mise en page. Une seule graisse de titre pour limiter le poids.
- **Liens internes sans préchargement** (`prefetch={false}`) : l'accueil contient plus de 40 liens ; les précharger
  tous aurait alourdi le chargement mobile au-delà de l'objectif de 500 Ko.
- **JavaScript client minimal** : trois petits composants (bouton WhatsApp avec position, menu mobile, formulaire de
  rappel). Le menu (`<details>`) et la FAQ fonctionnent sans JavaScript.
- **Pas de `vercel.json`** : les en-têtes de sécurité (`X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`, HSTS, COOP) et le cache des images (30 jours) sont déclarés dans
  `next.config.ts`, que Vercel applique. Pas de Content-Security-Policy stricte : elle demanderait des nonces, donc
  un rendu dynamique ; c'est une amélioration possible.
- **Mode maquette** piloté par `NEXT_PUBLIC_DEMO_MODE` (vrai par défaut) : bandeau, `noindex, nofollow`
  (y compris `googlebot`) et `Disallow: /`.
- **URL du site** : `NEXT_PUBLIC_SITE_URL`, sinon le domaine de production Vercel
  (`VERCEL_PROJECT_PRODUCTION_URL`), sinon `http://localhost:3000`.
- **Typographie** : les espaces insécables avant « ? ! : ; » sont ajoutées automatiquement aux textes des fichiers
  de données (`src/lib/typo.ts`), pour éviter un « ? » seul en début de ligne sur mobile.

### Fonctionnel
- **WhatsApp** : tous les boutons ouvrent `https://wa.me/33760412378` (plus jamais un appel). Au clic, le navigateur
  demande l'autorisation de localisation ; si elle est accordée, un lien Google Maps vers la position est ajouté au
  message pré-rempli. Refus ou absence de JavaScript : WhatsApp s'ouvre avec le message par défaut. Le site n'envoie
  ni n'enregistre la position.
- **Formulaire de rappel sans serveur** : il compose un message et l'ouvre dans WhatsApp. Un bouton « Envoyer par
  e-mail » (`mailto:`) apparaît automatiquement dès qu'une adresse e-mail est renseignée dans `business.ts`.
- **Carte légère** : schéma SVG dessiné à partir des coordonnées réelles des villes (trait de côte simplifié). Aucun
  service tiers, aucun cookie, quelques kilo-octets. Un lien ouvre l'itinéraire dans Google Maps.
- **Facebook** : le lien du site actuel pointait vers `facebook.com`. Il est masqué tant que la vraie page n'est pas
  renseignée (`facebookUrl` dans `business.ts`).
- **Avis** : seule la note réelle est affichée (4,4/5, 33 avis Google). Aucun avis n'a été inventé ; des
  emplacements à compléter sont prévus.
- **Rappel autoroute** (borne d'urgence ou 112, dépanneur agréé, tarif réglementé) affiché sur les pages dépannage,
  remorquage, utilitaires/poids lourds, FAQ, sur les pages des villes desservies par l'A8, et rappelé sur la page
  Tarifs. La formulation ne dit pas si Dépanneur Express est agréé ou non sur un tronçon : à préciser par le gérant.
- **Délai de 30 min** : la promesse du site actuel est reprise pour Nice, avec la mention que le délai exact est
  donné à l'appel, selon la position et la circulation. Les villes ont un délai indicatif propre.
- **15 pages villes** au lieu des 8 minimum : toutes les villes de la zone, chacune avec un texte différent (accès,
  axes, quartiers, conseils locaux, délai). Nice est couverte par l'accueil et les pages de service.
- **Page « Autres services » du site actuel** (lavage, pneus neufs, pièces détachées) : non reprise, hors sujet.
- **Données structurées** : `TowingService` n'existe pas dans le vocabulaire schema.org ; le type
  `AutomotiveBusiness` est utilisé (avec `@id`, adresse, téléphone, horaires 24/7, `areaServed`, `aggregateRating`,
  catalogue de services). Pages de service : `Service` relié à l'entreprise. Pages internes : `BreadcrumbList`.
  FAQ : `FAQPage` (les réponses encore « à compléter » en sont exclues). À noter : Google n'affiche pas d'étoiles
  pour une note déclarée par l'entreprise elle-même sur sa propre fiche (règle des avis « auto-promotionnels ») ; la
  donnée reste valide mais ne produira pas d'étoiles dans les résultats.
- **Logo dans l'en-tête et le pied de page** : texte alternatif vide volontairement (image décorative placée à côté
  du nom écrit en toutes lettres, règle WCAG). Toutes les autres images ont un texte alternatif descriptif.
- **Mesures locales sur le port 3100** : le port 3000 était occupé par un autre programme de la machine.

## Problèmes du site actuel : corrections

| Problème | Correction |
| --- | --- |
| Performance mobile 48/100, affichage complet en 14 s, 4,5 Mo | Performance 99 à 100, LCP 0,8 à 2,3 s (simulation 4G lente), accueil à 358 Kio |
| Peu de pages, pas de page épaves ni villes | 6 pages de service dont une page épaves détaillée, 15 pages villes, tarifs, FAQ, contact, mentions légales |
| Bandeau cookies en anglais | Aucun cookie ni traceur, donc pas de bandeau |
| Lien Facebook vers facebook.com | Lien masqué tant que la vraie page n'est pas fournie |
| Bouton WhatsApp qui lance un appel | Lien `wa.me` avec message pré-rempli et position |
| Textes hors sujet (lavage, pneus neufs) | Retirés |
| Images sans texte alternatif | Textes alternatifs descriptifs partout |

## Liste de tous les [À COMPLÉTER]

Surlignés en jaune sur le site. Recherche rapide : `grep -rn "À COMPLÉTER\|XX €" src`.

### Entreprise et mentions légales
- Capital social (`mentions-legales`)
- Numéro RCS et greffe (`mentions-legales`)
- Numéro de TVA intracommunautaire (`mentions-legales`)
- Nom et qualité du directeur de la publication (`mentions-legales`)
- Nom et coordonnées du médiateur de la consommation (`mentions-legales`, obligatoire pour une activité auprès de particuliers)
- Contact pour les données personnelles (`mentions-legales`)
- Adresse e-mail de contact (`business.ts` : `email`, affichée sur contact et mentions légales)
- Adresse de la fiche Google Business Profile (`business.ts` : `googleReviewsUrl`, accueil)
- 2 ou 3 extraits d'avis Google réels, avec l'accord de leurs auteurs (accueil)
- Lien de la page Facebook, si elle existe (`business.ts` : `facebookUrl`)
- Droits des photos reprises du site actuel (`mentions-legales`, voir l'avertissement plus haut)

### Prix (`src/data/services.ts`, tableau `pricing`, page Tarifs et accueil)
Tous les montants sont affichés « XX € » :
- Dépannage sur place à Nice : à partir de XX € TTC
- Remorquage dans Nice : à partir de XX € TTC
- Remorquage autour de Nice : XX € TTC + XX € par km
- Rapatriement longue distance : environ XX € par km
- Enlèvement d'épave : XX € TTC, et gratuit dans certains cas ?
- Utilitaires et camping-cars : à partir de XX € TTC
- Gardiennage : XX € TTC par jour (aussi sur la page gardiennage)
- Majoration nuit, week-end et jours fériés : oui ou non, et montant (aussi dans la FAQ)
- Moyens de paiement acceptés (page Tarifs et FAQ)

### Services
- Garages partenaires : liste et noms (accueil, page dépannage)
- Travail avec des sociétés d'assistance ? (page remorquage, FAQ)
- Transport du conducteur et des passagers : possible ou non, nombre de places (page remorquage, FAQ)
- Épaves : gratuit ou payant, et dans quels cas (page épaves, FAQ)
- Épaves : présence du propriétaire obligatoire ou procuration possible
- Épaves : nom du centre VHU agréé partenaire
- Épaves : véhicules acceptés (camping-cars, poids lourds, véhicules sans roues ou brûlés ?)
- Épaves : cas particuliers acceptés (carte grise perdue, propriétaire décédé, véhicule gagé…) et documents demandés
- Rapatriement : destinations couvertes (France entière, Italie, Monaco ?)
- Rapatriement : délai entre la demande et l'enlèvement du véhicule
- Poids lourds : tonnage maximum, matériel, partenaires (page utilitaires/poids lourds, FAQ)
- Gardiennage : lieu, type de stockage (couvert, fermé, surveillé ?), horaires de restitution
- Gardiennage : documents demandés à la restitution

### Villes
- Monaco : autorisations ou règles particulières pour intervenir en Principauté
- Menton : intervention côté italien possible ou non

### À faire valider par le gérant (rédigé, mais à relire)
- Délais et distances indicatifs depuis Nice pour chaque ville (`cities.ts` : `driveTime`, `distanceKm`) : estimations
  hors heures de pointe.
- Repères locaux des pages villes (axes routiers, quartiers, conseils) : rédigés à partir de la géographie connue de
  la Côte d'Azur, sans numéros de sortie d'autoroute pour éviter les erreurs.
- Dépanneur Express est-il agréé sur un tronçon d'autoroute ? Si oui, le rappel autoroute peut le mentionner.
- Interventions décrites (« tentative de redémarrage », « pose de votre roue de secours », « dépannage pour rejoindre
  une station ») : reformulation des services listés sur le site actuel, à confirmer.
- Démarches épaves (carte grise barrée « cédé pour destruction », certificat de non-gage de moins de 15 jours,
  certificat de destruction délivré par le centre VHU agréé, stationnement abusif au-delà de 7 jours) : règles
  générales en vigueur, à vérifier sur service-public.fr avant mise en ligne.

## Images récupérées

Inventaire complet (URL d'origine, nom local, dimensions, page) : `scraping/images.json`. 47 URL d'images trouvées
dans les 5 pages et leurs feuilles de style, 43 téléchargées, 4 en échec.

### Utilisées sur le site

| Fichier d'origine | Dimensions | Page du site actuel | Nouveau nom (largeurs WebP) |
| --- | --- | --- | --- |
| panne auto depannage à Nice.jpg | 800×500 | / | `remorquage-voiture-nice` (320, 640, 800) : hero, image de partage |
| Dépannage en urgence à Nice.webp | 800×500 | /service-de-remorquage | `depanneuse-nuit-nice` (320, 640, 800) |
| Dépanneur auto à Nice.jpg | 800×500 | / | `voiture-blanche-plateau-depanneuse` (320, 640, 800) |
| Entretien d'une voiture à Nice.webp | 800×500 | /service-de-depannage | `utilitaire-plateau-depanneuse-nice` (320, 640, 800) |
| Remorquage-de-véhicules-sur-longues-distances-à-Nice .jpg | 800×450 | / | `rapatriement-voiture-sport-plateau` (320, 640, 800) |
| Remorquage-de-véhicules -à-Nice.webp | 800×500 | /service-de-remorquage | `chargement-voiture-sport-depanneuse` (320, 640, 800) |
| Service-de-transport-à-Nice.webp | 800×500 | /service-de-remorquage | `transport-minibus-depanneuse` (320, 640, 800) |
| service de remorquage à Nice.jpg | 800×500 | / | `remorquage-scooter-nuit-nice` (320, 640, 800) |
| changement de roue à Nice.jpg | 800×500 | / | `changement-roue-depannage` (320, 640, 800) |
| Service-de-gardiennage--à-Nice.jpg | 800×500 | / | `gardiennage-vehicule-local-ferme` (320, 640, 800) |
| Remorquage à nice.webp | 1920×900 | /service-de-remorquage | `voiture-accidentee-depanneuse` (320, 640, 1024, 1600) |
| Dépanneurs-automobiles-à-Nice .jpg | 1920×900 | / | `enlevement-vehicule-accidente` (320, 640, 1024, 1600) |
| Logo d'un Spécialiste du remorquage courte et longue distance à nice.png | 661×624 | toutes | `logo-depanneur-express` (128, 256), icônes, favicon |

Les 4 photos citées dans la consigne (« Dépanneur auto », « panne auto depannage », « service de remorquage »,
« changement de roue ») ont bien été récupérées et sont utilisées.

### Récupérées mais non utilisées
- Texte incrusté dans l'image (illisible et non traduisible) : `Autres-services.jpg`, `gardiennage.jpg`,
  `Service-de-dépannage.jpg`, `Service de remorquage.webp`.
- Hors sujet (services retirés) : `Changement-de-pneus à-Nice .jpg`, `Lavage-automobile à-Nice .jpg`,
  `Des-pièces-détachées-à-Nice .jpg`.
- Sans intérêt pour le propos : `Sécurité automobile-à-Nice.webp` (rangée de voitures neuves).
- Doublon plus petit du logo : `Logo-map-dépanneur-express.png` (250×250).

### Ignorées
- Icônes et pictogrammes génériques de Local.fr (adresse, téléphone, Facebook, Google, WhatsApp, marqueurs de carte,
  « rapide », « devis gratuit », « prix compétitifs », « 24/24 », « zone d'intervention ») et images de moins de 200 px.
- Miniatures recadrées générées par Local.fr (`media/cache/auto_tmb_600`, `map_logo`) : doublons des originaux.

### En échec
- 4 miniatures WebP générées par Local.fr (`media/cache/auto_tmb_webp_600/…` de « changement de roue »,
  « Dépanneur auto », « panne auto depannage », « service de remorquage ») : erreur HTTP 403. Sans conséquence : les
  originaux JPEG de ces 4 photos ont été récupérés. Aucun placeholder n'a donc été nécessaire (le composant `Photo`
  en affiche un, neutre, si un fichier venait à manquer).

## Scores Lighthouse

Lighthouse 13.9.0, profil mobile par défaut (Moto G Power émulé, 4G lente simulée), Chrome headless, build de
production servie par `next start` sur `http://localhost:3100`.

### Mode maquette (`NEXT_PUBLIC_DEMO_MODE=true`, configuration livrée)

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | Poids |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 99 | 100 | 100 | 69* | 2,2 s | 0 | 358 Kio |
| `/depannage-nice` | 100 | 100 | 100 | 69* | 1,4 s | 0 | 250 Kio |
| `/remorquage-nice` | 100 | 100 | 100 | 69* | 0,9 s | 0 | 290 Kio |
| `/enlevement-epave-nice` | 99 | 100 | 100 | 69* | 2,0 s | 0 | 328 Kio |
| `/depanneur/antibes` | 100 | 100 | 100 | 69* | 0,9 s | 0 | 228 Kio |
| `/faq` | 100 | 100 | 100 | 69* | 0,9 s | 0 | 227 Kio |
| `/contact` | 100 | 100 | 100 | 69* | 0,8 s | 0 | 226 Kio |

\* Seul l'audit « La page peut être indexée » échoue, **volontairement** : c'est l'effet du `noindex` du mode
maquette. Tous les autres audits SEO passent.

### Mode vrai site (`NEXT_PUBLIC_DEMO_MODE=false`)

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | Poids |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 99 | 100 | 100 | 100 | 2,2 s | 0 | 357 Kio |
| `/enlevement-epave-nice` | 99 | 100 | 100 | 100 | 2,3 s | 0 | 328 Kio |
| `/depanneur/cannes` | 100 | 100 | 100 | 100 | 0,9 s | 0 | 228 Kio |
| `/faq` | 100 | 100 | 100 | 100 | 0,9 s | 0 | 227 Kio |
| `/contact` | 100 | 100 | 100 | 100 | 0,8 s | 0 | 226 Kio |
| `/tarifs` | 100 | 100 | 100 | 100 | 0,8 s | 0 | 223 Kio |
| `/mentions-legales` | 100 | 100 | 100 | 100 | 0,8 s | 0 | 222 Kio |

Objectifs : performance ≥ 95, accessibilité, bonnes pratiques et SEO ≥ 95 (hors `noindex` volontaire), CLS < 0,05,
accueil < 500 Ko : atteints. Le LCP de l'accueil (2,2 s simulé) est la photo du hero, 62 Ko en WebP ; le seul levier
restant serait une photo plus légère.

## Autres vérifications faites
- `npm run build` : 33 routes pré-rendues, aucune erreur ni warning. `npm run lint` : aucun problème.
- Robot de liens sur la build : 82 URL testées (pages, images, icônes), aucune erreur ; un seul numéro
  (`tel:+33760412378`) et un seul lien WhatsApp (`https://wa.me/33760412378`) sur tout le site ; titles et meta
  descriptions tous différents ; un seul H1 par page ; JSON-LD valide (JSON) sur chaque page.
- URL inconnues (`/depanneur/paris`, `/nimporte`) : vraie 404 avec bouton d'appel.
- Relecture à 390 px de large (accueil, épaves, Monaco, contact, tarifs, menu ouvert) et à 1280 px (accueil).
