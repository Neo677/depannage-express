import Image from "next/image";
import { photo, type PhotoKey } from "@/data/images";

type Props = {
  name: PhotoKey;
  sizes: string;
  className?: string;
  /** Image principale au-dessus de la ligne de flottaison (LCP) */
  priority?: boolean;
};

// Photo du site actuel, optimisée et servie en WebP (voir src/lib/image-loader.ts).
// Si le fichier n'a pas pu être récupéré, un bloc neutre de même format s'affiche.
export function Photo({ name, sizes, className = "", priority = false }: Props) {
  const p = photo(name);
  if (!p.available) {
    return (
      <div
        role="img"
        aria-label={p.alt}
        className={`flex items-center justify-center bg-asphalt text-center text-sm text-muted ${className}`}
        style={{ aspectRatio: `${p.width} / ${p.height}` }}
      >
        Photo à fournir
      </div>
    );
  }
  return (
    <Image
      src={p.src}
      alt={p.alt}
      width={p.width}
      height={p.height}
      sizes={sizes}
      className={className}
      {...(priority ? { preload: true, loading: "eager" as const, fetchPriority: "high" as const } : {})}
    />
  );
}
