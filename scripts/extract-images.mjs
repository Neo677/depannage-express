// Extrait toutes les URLs d'images des pages HTML (et de leurs feuilles CSS)
// du site actuel, puis écrit scraping/urls.json.
// Usage : node scripts/extract-images.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const HTML_DIR = join(ROOT, "scraping/html");
const CSS_DIR = join(ROOT, "scraping/css");
const SITE = "https://www.depannage-express-06.fr";

const PAGES = {
  "index.html": "/",
  "service-de-depannage.html": "/service-de-depannage",
  "service-de-remorquage.html": "/service-de-remorquage",
  "autres-services.html": "/autres-services",
  "contact.html": "/contact",
};

const IMG_EXT = /\.(jpe?g|png|webp|avif|gif)(\?|#|$)/i;

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

// Normalise une URL : décode ce qui est déjà encodé, puis ré-encode chaque
// segment du chemin (espaces -> %20, é -> %C3%A9, espace insécable -> %C2%A0…).
function normalize(raw) {
  let u = decodeEntities(raw.trim()).replace(/^['"]|['"]$/g, "");
  if (u.startsWith("//")) u = "https:" + u;
  if (u.startsWith("/")) u = SITE + u;
  if (!/^https?:\/\//.test(u)) return null;
  const url = new URL(u.replace(/ /g, "%20"));
  const segments = url.pathname.split("/").map((seg) => {
    let decoded = seg;
    try {
      decoded = decodeURIComponent(seg);
    } catch {
      /* segment déjà brut */
    }
    return encodeURIComponent(decoded).replace(/'/g, "%27");
  });
  return `${url.origin}${segments.join("/")}`;
}

function collect(text, found) {
  const patterns = [
    // (["']) + \2 : l'URL peut contenir l'autre type de guillemet (Logo d'un…)
    /<img[^>]+?\s(src)\s*=\s*(["'])(.*?)\2/gi,
    /\s(data-src)\s*=\s*(["'])(.*?)\2/gi,
    /\s(data-(?:bg|background|lazy))\s*=\s*(["'])(.*?)\2/gi,
    /(url)\(\s*(&quot;|["']?)(.+?)\2\s*\)/gi,
    /(href)\s*=\s*(["'])([^"]+?\.(?:jpe?g|png|webp|avif|gif))\2/gi,
    /(["(\s])()(https?:\/\/[^"()\s<>]+?\.(?:jpe?g|png|webp|avif|gif))(?=["')\s])/gi,
  ];
  for (const re of patterns) {
    for (const m of text.matchAll(re)) found.add(m[3]);
  }
  // srcset : liste "url 600w, url 2x"
  for (const m of text.matchAll(/\ssrcset\s*=\s*["']([^"']+)["']/gi)) {
    for (const part of m[1].split(",")) {
      const url = part.trim().split(/\s+/)[0];
      if (url) found.add(url);
    }
  }
}

const byUrl = new Map();
function add(raw, page) {
  const url = normalize(raw);
  if (!url || !IMG_EXT.test(url)) return;
  if (!byUrl.has(url)) byUrl.set(url, new Set());
  byUrl.get(url).add(page);
}

for (const file of readdirSync(HTML_DIR).filter((f) => f.endsWith(".html"))) {
  const page = PAGES[file] ?? file;
  const html = readFileSync(join(HTML_DIR, file), "utf8");
  const found = new Set();
  collect(html, found);
  // Feuilles CSS propres au site (images de fond des bandeaux)
  for (const m of html.matchAll(/href="\/css\/(\d+)\.css/g)) {
    const cssPath = join(CSS_DIR, `${m[1]}.css`);
    if (existsSync(cssPath)) collect(readFileSync(cssPath, "utf8"), found);
  }
  for (const raw of found) add(raw, page);
}

const list = [...byUrl.entries()]
  .map(([url, pages]) => ({ url, pages: [...pages].sort() }))
  .sort((a, b) => a.url.localeCompare(b.url));

writeFileSync(join(ROOT, "scraping/urls.json"), JSON.stringify(list, null, 2) + "\n");
console.log(`${list.length} URLs d'images trouvées -> scraping/urls.json`);
for (const { url } of list) console.log("  " + decodeURIComponent(url.split("/").pop()));
