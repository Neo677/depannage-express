"use client";

// Loader next/image : sert les fichiers WebP déjà optimisés par
// scripts/optimize-images.mjs (public/images/<nom>-<largeur>.webp) au lieu de
// passer par l'optimiseur d'images à la volée. Aucun coût de calcul sur Vercel.
import manifest from "@/data/image-manifest.json";

const files = manifest as Record<string, { widths: number[] }>;

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const match = src.match(/^\/images\/(.+)\.webp$/);
  const entry = match ? files[match[1]] : undefined;
  if (!match || !entry) return src;
  const best = entry.widths.find((w) => w >= width) ?? entry.widths[entry.widths.length - 1];
  return `/images/${match[1]}-${best}.webp`;
}
