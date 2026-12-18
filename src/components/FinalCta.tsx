import { business } from "@/data/business";
import { WhatsAppButton } from "./WhatsAppButton";

// Appel final : le numéro, en très grand, est lui-même le bouton d'appel.
export function FinalCta({ title = "Une panne, un accident, une épave ?" }: { title?: string }) {
  return (
    <section className="bg-signal text-white [--focus:#fff]" aria-labelledby="appel-final">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:py-16">
        <h2 id="appel-final" className="font-display text-3xl sm:text-4xl">
          {title}
        </h2>
        <p className="mt-2 text-lg">Appelez-nous, de jour comme de nuit. Le devis est gratuit.</p>
        <a
          href={business.phone.href}
          className="mt-4 inline-block font-display text-[3.4rem] font-extrabold italic leading-none tracking-tight underline decoration-white/40 decoration-4 underline-offset-8 hover:decoration-white xs:text-[4rem] sm:text-7xl lg:text-8xl"
        >
          <span className="sr-only">Appeler le </span>
          {business.phone.display}
        </a>
        <p className="mt-6 text-lg font-bold">{business.hours.label}, jours fériés compris</p>
        <WhatsAppButton label="Ma position par WhatsApp" size="md" className="mt-5 w-full sm:w-auto" />
      </div>
    </section>
  );
}
