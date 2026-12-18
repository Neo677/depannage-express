import { business } from "@/data/business";
import { PhoneIcon } from "./icons";
import { WhatsAppButton } from "./WhatsAppButton";

// Barre fixe en bas de l'écran sur mobile : Appeler + WhatsApp.
export function MobileCallBar() {
  return (
    <div className="on-dark fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={business.phone.href}
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-signal text-lg font-bold text-white"
        >
          <PhoneIcon className="size-5" />
          Appeler
        </a>
        <WhatsAppButton size="md" className="min-h-14" />
      </div>
    </div>
  );
}
