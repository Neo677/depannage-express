// Optimise les photos récupérées sur le site actuel (scraping/raw/) pour le
// nouveau site : WebP en plusieurs largeurs, noms kebab-case descriptifs,
// logo, icônes et image de partage (Open Graph).
//
// Usage : npm run images   (après node scripts/download-images.mjs)
//
// Sorties :
//   public/images/<nom>-<largeur>.webp   photos (320, 640, 1024, 1600 px, sans agrandissement)
//   public/images/logo-depanneur-express-<largeur>.webp
//   public/images/og-depanneur-express-nice.jpg   image de partage 1200x630
//   src/app/icon.png, src/app/apple-icon.png, src/app/favicon.ico
//   src/data/image-manifest.json   largeurs et dimensions réellement produites
import { mkdirSync, writeFileSync, existsSync, rmSync, readdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = new URL("..", import.meta.url).pathname;
const RAW = join(ROOT, "scraping/raw");
const OUT = join(ROOT, "public/images");
const WIDTHS = [320, 640, 1024, 1600]; // 320 : vignettes
const QUALITY = 70;

// Fichier brut -> nom final. Les textes alternatifs sont dans src/data/images.ts.
const PHOTOS = {
  "panne-auto-depannage-a-nice.jpg": "remorquage-voiture-nice",
  "depannage-en-urgence-a-nice.webp": "depanneuse-nuit-nice",
  "depanneur-auto-a-nice.jpg": "voiture-blanche-plateau-depanneuse",
  "entretien-d-une-voiture-a-nice.webp": "utilitaire-plateau-depanneuse-nice",
  "remorquage-de-vehicules-sur-longues-distances-a-nice.jpg": "rapatriement-voiture-sport-plateau",
  "remorquage-de-vehicules-a-nice.webp": "chargement-voiture-sport-depanneuse",
  "service-de-transport-a-nice.webp": "transport-minibus-depanneuse",
  "service-de-remorquage-a-nice.jpg": "remorquage-scooter-nuit-nice",
  "changement-de-roue-a-nice.jpg": "changement-roue-depannage",
  "service-de-gardiennage-a-nice.jpg": "gardiennage-vehicule-local-ferme",
  "remorquage-a-nice.webp": "voiture-accidentee-depanneuse",
  "depanneurs-automobiles-a-nice.jpg": "enlevement-vehicule-accidente",
};
const LOGO = "logo-d-un-specialiste-du-remorquage-courte-et-longue-distance-a-nice.png";
const OG_SOURCE = "panne-auto-depannage-a-nice.jpg";

mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(OUT)) rmSync(join(OUT, f)); // repart d'un dossier propre

const manifest = {};
let total = 0;

for (const [raw, name] of Object.entries(PHOTOS)) {
  const src = join(RAW, raw);
  if (!existsSync(src)) {
    console.warn(`MANQUANTE ${raw} -> placeholder utilisé sur le site`);
    continue;
  }
  const { width, height } = await sharp(src).metadata();
  // Largeurs demandées, plafonnées à la largeur d'origine (pas d'agrandissement).
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];
  for (const w of widths) {
    const file = join(OUT, `${name}-${w}.webp`);
    const info = await sharp(src).resize({ width: w }).webp({ quality: QUALITY, effort: 6 }).toFile(file);
    total += info.size;
    console.log(`${name}-${w}.webp`.padEnd(48), `${info.width}x${info.height}`.padEnd(10), `${(info.size / 1024).toFixed(1)} Ko`);
  }
  manifest[name] = { src: `/images/${name}-${widths.at(-1)}.webp`, width, height, widths };
}

// Logo : WebP transparent, 2 tailles (affichage 56 px et 112 px en 2x)
const logoSrc = join(RAW, LOGO);
if (existsSync(logoSrc)) {
  const { width, height } = await sharp(logoSrc).metadata();
  const widths = [128, 256];
  for (const w of widths) {
    const info = await sharp(logoSrc).resize({ width: w }).webp({ quality: 85, alphaQuality: 90 }).toFile(join(OUT, `logo-depanneur-express-${w}.webp`));
    total += info.size;
    console.log(`logo-depanneur-express-${w}.webp`.padEnd(48), `${info.width}x${info.height}`.padEnd(10), `${(info.size / 1024).toFixed(1)} Ko`);
  }
  manifest["logo-depanneur-express"] = { src: `/images/logo-depanneur-express-256.webp`, width, height, widths };

  // Icônes : logo centré sur fond blanc carré
  const square = async (size, pad) =>
    sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
      .composite([{ input: await sharp(logoSrc).resize({ width: size - pad * 2, height: size - pad * 2, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(), gravity: "center" }])
      .png({ compressionLevel: 9, palette: true });
  await (await square(192, 8)).toFile(join(ROOT, "src/app/icon.png"));
  await (await square(180, 12)).toFile(join(ROOT, "src/app/apple-icon.png"));
  // favicon.ico : conteneur ICO avec deux PNG (32 et 48 px)
  // (PNG RGBA obligatoire dans un .ico : pas de palette ici)
  const pngs = await Promise.all(
    [32, 48].map(async (s) => ({ s, buf: await (await square(s, 1)).ensureAlpha().png({ palette: false }).toBuffer() })),
  );
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach(({ s, buf }, i) => {
    const o = 6 + i * 16;
    header.writeUInt8(s, o);
    header.writeUInt8(s, o + 1);
    header.writeUInt16LE(1, o + 4);
    header.writeUInt16LE(32, o + 6);
    header.writeUInt32LE(buf.length, o + 8);
    header.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  writeFileSync(join(ROOT, "src/app/favicon.ico"), Buffer.concat([header, ...pngs.map((p) => p.buf)]));
  console.log("icônes : src/app/icon.png, apple-icon.png, favicon.ico");
} else {
  console.warn("Logo manquant : le site affiche le logo texte seul.");
}

// Image de partage Open Graph / Twitter : vraie photo + bandeau texte
const ogSrc = join(RAW, OG_SOURCE);
if (existsSync(ogSrc)) {
  const W = 1200, H = 630, BAND = 190;
  const photo = await sharp(ogSrc).resize({ width: W, height: H - BAND, fit: "cover", position: "centre" }).toBuffer();
  const svg = `<svg width="${W}" height="${BAND}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${BAND}" fill="#26292d"/>
    <rect width="${W}" height="10" fill="#d7261e"/>
    <text x="56" y="88" font-family="DejaVu Sans Condensed, Liberation Sans Narrow, sans-serif" font-weight="bold" font-size="54" fill="#ffffff">Dépanneur Express, Nice</text>
    <text x="56" y="146" font-family="DejaVu Sans Condensed, Liberation Sans Narrow, sans-serif" font-size="34" fill="#f5b81c">Dépannage, remorquage et épaves 24h/24, 7j/7</text>
    <text x="${W - 56}" y="88" text-anchor="end" font-family="DejaVu Sans Condensed, Liberation Sans Narrow, sans-serif" font-weight="bold" font-size="46" fill="#ffffff">07 60 41 23 78</text>
  </svg>`;
  const info = await sharp({ create: { width: W, height: H, channels: 3, background: "#26292d" } })
    .composite([{ input: photo, top: 0, left: 0 }, { input: Buffer.from(svg), top: H - BAND, left: 0 }])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(join(OUT, "og-depanneur-express-nice.jpg"));
  console.log("og-depanneur-express-nice.jpg".padEnd(48), "1200x630".padEnd(10), `${(info.size / 1024).toFixed(1)} Ko`);
}

writeFileSync(join(ROOT, "src/data/image-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`\n${Object.keys(manifest).length} images, ${(total / 1024).toFixed(0)} Ko de WebP -> public/images/`);
