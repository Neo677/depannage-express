import Image from "next/image";
import { photo } from "@/data/images";
import { business } from "@/data/business";

// Logo récupéré sur le site actuel + nom en toutes lettres.
export function Logo({ inverted = false }: { inverted?: boolean }) {
  const logo = photo("logo-depanneur-express");
  return (
    <span className="flex items-center gap-2.5">
      {logo.available ? (
        <span className={`grid size-12 shrink-0 place-items-center rounded-full ${inverted ? "bg-white" : ""}`}>
          <Image src={logo.src} alt="" width={48} height={45} sizes="48px" className="h-auto w-11" />
        </span>
      ) : null}
      <span className="leading-none">
        <span className={`block font-display text-[1.45rem] font-extrabold italic ${inverted ? "text-white" : "text-ink"}`}>
          {business.name}
        </span>
        <span className={`mt-0.5 block text-[0.8125rem] ${inverted ? "text-white/80" : "text-muted"}`}>
          Dépannage {business.hours.label}
        </span>
      </span>
    </span>
  );
}
