import { business } from "@/data/business";
import { ClockIcon, FileIcon, StarRating, TruckIcon } from "./icons";

// Bandeau de confiance : uniquement des éléments vérifiés (note Google
// affichée telle quelle, promesses déjà présentes sur le site actuel).
export function TrustBar() {
  return (
    <div className="border-b border-line bg-asphalt">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line sm:grid-cols-4">
        <li className="flex flex-col justify-center gap-1 bg-asphalt px-4 py-4 sm:px-6">
          <span className="flex items-center gap-2">
            <StarRating value={business.rating.value} className="h-4" />
            <strong className="text-lg">{business.rating.display}/5</strong>
          </span>
          <span className="text-[0.9375rem] text-muted">
            {business.rating.count} avis {business.rating.source}
          </span>
        </li>
        <li className="flex items-center gap-3 bg-asphalt px-4 py-4 sm:px-6">
          <ClockIcon className="size-7 shrink-0 text-signal" />
          <span className="leading-tight">
            <strong className="block text-lg">24h/24</strong>
            <span className="text-[0.9375rem] text-muted">7j/7, jours fériés</span>
          </span>
        </li>
        <li className="flex items-center gap-3 bg-asphalt px-4 py-4 sm:px-6">
          <FileIcon className="size-7 shrink-0 text-signal" />
          <span className="leading-tight">
            <strong className="block text-lg">Devis gratuit</strong>
            <span className="text-[0.9375rem] text-muted">prix annoncé avant</span>
          </span>
        </li>
        <li className="flex items-center gap-3 bg-asphalt px-4 py-4 sm:px-6">
          <TruckIcon className="size-7 shrink-0 text-signal" />
          <span className="leading-tight">
            <strong className="block text-lg">Tous véhicules</strong>
            <span className="text-[0.9375rem] text-muted">auto, moto, utilitaire</span>
          </span>
        </li>
      </ul>
    </div>
  );
}
