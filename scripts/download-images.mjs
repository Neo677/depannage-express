// Télécharge avec curl chaque image listée dans scraping/urls.json vers
// scraping/raw/, puis écrit scraping/images.json (URL d'origine, nom local,
// dimensions, pages où l'image a été trouvée, statut).
// Usage : node scripts/extract-images.mjs && node scripts/download-images.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = new URL("..", import.meta.url).pathname;
const RAW_DIR = join(ROOT, "scraping/raw");
mkdirSync(RAW_DIR, { recursive: true });

const MIN_SIZE = 200; // px : en dessous, l'image est ignorée
// Icônes génériques fournies par Local.fr (adresse, téléphone, réseaux, carte…)
const GENERIC_ICON =
  /(^|\/)(icone-[^/]*|marker-[^/]*|adresse|rapide|devis gratuit|prix comp[ée]titifs|disponibilit[ée] 24-24|zone-d.intervention)\.(png|jpe?g|webp)$/i;

const slug = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-(?=\.)|-$/g, "");

const urls = JSON.parse(readFileSync(join(ROOT, "scraping/urls.json"), "utf8"));
const out = [];

for (const { url, pages } of urls) {
  const name = decodeURIComponent(url.split("/").pop());
  const cache = url.match(/\/media\/cache\/([^/]+)\//);
  const local = (cache ? `${cache[1]}--` : "") + slug(name);
  const file = join(RAW_DIR, local);
  const entry = { url, originalName: name, localFile: `scraping/raw/${local}`, pages };

  try {
    if (!existsSync(file) || statSync(file).size === 0) {
      execFileSync("curl", ["-sSfL", "-A", "Mozilla/5.0", "--max-time", "60", "-o", file, url], { stdio: "pipe" });
    }
    const meta = await sharp(file).metadata();
    Object.assign(entry, {
      status: "ok",
      width: meta.width,
      height: meta.height,
      format: meta.format,
      bytes: statSync(file).size,
    });
    if (cache) entry.ignored = `variante redimensionnée par Local.fr (${cache[1]}) d'une image déjà récupérée`;
    else if (GENERIC_ICON.test(name)) entry.ignored = "icône ou pictogramme générique Local.fr";
    else if (Math.min(meta.width, meta.height) < MIN_SIZE) entry.ignored = `trop petite (< ${MIN_SIZE} px)`;
  } catch (err) {
    entry.status = "failed";
    entry.error = (err.stderr?.toString().trim() || String(err.message || err)).split("\n")[0];
    if (cache) entry.ignored = `variante générée par Local.fr (${cache[1]}) refusée par le serveur ; l'original est récupéré`;
  }
  out.push(entry);
  const dims = entry.width ? `${entry.width}x${entry.height}` : "-";
  console.log(`${entry.status.padEnd(6)} ${dims.padEnd(10)} ${entry.ignored ? "[ignorée] " : ""}${name}`);
}

writeFileSync(join(ROOT, "scraping/images.json"), JSON.stringify(out, null, 2) + "\n");
const failed = out.filter((e) => e.status === "failed").length;
console.log(`\n${out.length - failed} téléchargées, ${failed} en échec -> scraping/images.json`);
