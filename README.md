# Dépanneur Express : maquette du nouveau site

Proposition de nouveau site pour **Dépanneur Express** (SAS DEPANNEUR EXPRESS), dépannage et remorquage 24h/24 à Nice.
Site statique Next.js, pensé pour le mobile et pour générer des appels.

> **Statut : maquette non officielle.** Tant que le gérant n'a pas validé le projet, le site affiche un bandeau
> « Maquette de démonstration » et interdit l'indexation (voir « Passer du mode maquette au vrai site »).
> Les choix faits, les informations à compléter et les scores Lighthouse sont dans [NOTES.md](NOTES.md).

## Installation

Node.js 20.9 ou plus récent.

```bash
npm install
npm run dev        # http://localhost:3000
```

Version de production en local :

```bash
npm run build
npm run start      # http://localhost:3000 (ou : npx next start -p 3100)
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production : toutes les pages sont pré-rendues en HTML statique |
| `npm run start` | Sert la build de production |
| `npm run lint` | Vérification ESLint |
| `npm run scrape` | Re-télécharge les images du site actuel dans `scraping/raw/` (curl) |
| `npm run images` | Re-génère les images optimisées de `public/images/`, les icônes et l'image de partage |

## Déploiement sur Vercel

Aucune configuration particulière : Vercel détecte Next.js tout seul. Les en-têtes de cache et de sécurité sont
déclarés dans `next.config.ts`, il n'y a donc pas de `vercel.json`.

### Par la ligne de commande

```bash
npx vercel          # premier déploiement : crée le projet et une URL de prévisualisation
npx vercel --prod   # mise en production
```

La première commande demande de se connecter à un compte Vercel et pose quelques questions (garder les réponses
proposées par défaut).

### Par GitHub

1. Créer un dépôt vide sur GitHub, puis pousser ce projet :
   ```bash
   git remote add origin https://github.com/<compte>/<depot>.git
   git push -u origin main
   ```
2. Sur [vercel.com/new](https://vercel.com/new), importer le dépôt. Laisser les réglages proposés (framework Next.js).
3. Chaque `git push` sur `main` redéploie le site ; chaque autre branche reçoit une URL de prévisualisation.

### Variables d'environnement

À renseigner dans Vercel (*Settings > Environment Variables*) ou dans un fichier `.env.local` en local
(modèle : [.env.example](.env.example)).

| Variable | Valeur par défaut | Rôle |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | domaine de production Vercel, sinon `http://localhost:3000` | URL canoniques, sitemap, robots.txt, images de partage |
| `NEXT_PUBLIC_DEMO_MODE` | `true` | Bandeau maquette + `noindex, nofollow` + `Disallow: /` |

Ces variables sont lues **au moment du build** : après un changement, relancer un déploiement.

## Passer du mode maquette au vrai site

1. Compléter tous les champs `[À COMPLÉTER : …]` et les prix `XX €` (liste complète dans NOTES.md). Ils sont surlignés
   en jaune sur le site, impossible de les rater.
2. Vérifier les droits des photos (voir l'avertissement dans NOTES.md).
3. Dans Vercel, mettre `NEXT_PUBLIC_DEMO_MODE` à `false` et `NEXT_PUBLIC_SITE_URL` à l'adresse définitive
   (par exemple `https://www.depannage-express-06.fr`), puis redéployer.
4. Brancher le nom de domaine dans Vercel (*Settings > Domains*).
5. Déclarer le sitemap (`/sitemap.xml`) dans Google Search Console.

Avec `NEXT_PUBLIC_DEMO_MODE=false`, le bandeau disparaît, les pages passent en `index, follow` et `robots.txt`
autorise l'exploration et indique le sitemap.

## Modifier le contenu

Tout le contenu est centralisé dans `src/data/`. Une information n'est écrite qu'à un seul endroit.

| Pour modifier… | Fichier |
| --- | --- |
| Le numéro de téléphone, WhatsApp, l'adresse, les horaires, la note Google, l'e-mail, le lien Facebook | `src/data/business.ts` |
| Un prix (remplacer les `XX €`), les moyens de paiement | `src/data/services.ts` (tableau `pricing` en bas du fichier) |
| Le texte d'un service | `src/data/services.ts` |
| Une ville (texte, axes, quartiers, délai) | `src/data/cities.ts` |
| Une question de la FAQ, le rappel autoroute | `src/data/faq.ts` |
| Le texte alternatif d'une photo | `src/data/images.ts` |

**Changer le numéro de téléphone.** Dans `business.ts`, modifier `PHONE_E164` (format international `+33…`),
`phone.display` (format affiché) et `whatsapp.url` (`https://wa.me/33…`, sans le `+`). Tous les boutons d'appel, la
barre mobile, le pied de page et les données structurées suivent.

**Changer un prix.** Dans `services.ts`, remplacer `XX €` par le montant dans le tableau `pricing`, par exemple
`"à partir de 79 € TTC"`. Le tableau de la page Tarifs et l'aperçu de l'accueil sont mis à jour.

**Ajouter une ville.** Dans `cities.ts`, copier un bloc de ville existant, changer le `slug` (il devient l'adresse
`/depanneur/<slug>`), les coordonnées et **tout le texte** : une page qui ne change que le nom de la ville est mal vue
par Google. La page, le sitemap, le pied de page, la carte et les listes de villes se mettent à jour seuls.

**Écrire du texte.** Écrire avec des espaces normales : les espaces insécables avant « ? ! : ; » sont ajoutées
automatiquement. Pour signaler une information manquante, écrire `[À COMPLÉTER : description]` : elle sera surlignée.

## Images

Les photos viennent du site actuel. `npm run scrape` les télécharge dans `scraping/raw/` (non versionné) et trace
leur origine dans `scraping/images.json`. `npm run images` (`scripts/optimize-images.mjs`, avec sharp) produit :

- `public/images/<nom>-<largeur>.webp` en 320, 640, 1024 et 1600 px (sans agrandir une photo plus petite) ;
- le logo en WebP, `src/app/icon.png`, `apple-icon.png` et `favicon.ico` ;
- l'image de partage `public/images/og-depanneur-express-nice.jpg` (1200 x 630, à partir d'une vraie photo) ;
- `src/data/image-manifest.json`, lu par le loader `next/image` (`src/lib/image-loader.ts`) pour servir la bonne
  largeur sans optimisation à la volée.

Pour remplacer une photo : déposer le fichier dans `scraping/raw/`, l'associer à un nom dans la table `PHOTOS` de
`scripts/optimize-images.mjs`, ajouter son texte alternatif dans `src/data/images.ts`, puis lancer `npm run images`.

## Structure

```
src/
  app/                     pages (App Router) : accueil, 6 services, depanneur/[ville], tarifs, faq,
                           contact, mentions-legales, not-found, sitemap.ts, robots.ts
  components/              en-tête, barre d'appel mobile, bouton WhatsApp, carte de zone (SVG)…
  data/                    contenus (business, services, cities, faq, images)
  lib/                     site (variables d'environnement), metadata, schema (JSON-LD), typo
scripts/                   extraction, téléchargement et optimisation des images
scraping/                  HTML et CSS du site actuel, inventaire des images
```

JavaScript côté client limité à trois petits composants : bouton WhatsApp avec position, menu mobile (qui fonctionne
aussi sans JavaScript) et formulaire de rappel. Aucun cookie, aucun script de suivi.
