// Typographie française : espace insécable avant « ? ! : ; » et à l'intérieur
// des guillemets, pour éviter qu'un « ? » se retrouve seul en début de ligne.
// Appliqué automatiquement aux fichiers de données : on y écrit des espaces
// normales, sans se soucier des insécables.
const NBSP = "\u00a0";

export function fr(text: string): string {
  return text.replace(/ ([?!:;»])/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`);
}

export function typo<T>(value: T): T {
  if (typeof value === "string") return fr(value) as T;
  if (Array.isArray(value)) return value.map(typo) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, typo(v)])) as T;
  }
  return value;
}
