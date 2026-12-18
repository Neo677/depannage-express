// Réglages globaux pilotés par variables d'environnement (voir .env.example).

function resolveSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  // Sur Vercel, à défaut de NEXT_PUBLIC_SITE_URL, on prend le domaine de production.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** URL publique du site, sans slash final : base des URL canoniques, du sitemap et d'Open Graph. */
export const SITE_URL = resolveSiteUrl();

/**
 * Mode maquette : bandeau « non officielle » + noindex/nofollow + Disallow: /.
 * Activé par défaut. Mettre NEXT_PUBLIC_DEMO_MODE=false pour le vrai site.
 */
export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
