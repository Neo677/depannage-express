import { business } from "@/data/business";
import { PhoneIcon } from "./icons";

type Props = { label?: string; className?: string; size?: "lg" | "md" };

// Bouton d'appel : lien tel: vers le numéro de business.ts
export function CallButton({ label, className = "", size = "lg" }: Props) {
  const text = label ?? `Appeler le ${business.phone.display}`;
  const sizing = size === "lg" ? "min-h-16 px-6 text-xl" : "min-h-12 px-5 text-lg";
  return (
    <a
      href={business.phone.href}
      className={`inline-flex items-center justify-center gap-3 rounded-md bg-signal font-bold text-white shadow-[0_3px_0_#7d140f] transition-colors hover:bg-signal-dark active:translate-y-px ${sizing} ${className}`}
    >
      <PhoneIcon className={size === "lg" ? "size-6 shrink-0" : "size-5 shrink-0"} />
      <span>{text}</span>
    </a>
  );
}
