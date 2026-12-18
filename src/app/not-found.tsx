import type { Metadata } from "next";
import { AppLink } from "@/components/AppLink";
import { CallButton } from "@/components/CallButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { serviceNav } from "@/lib/nav";

export const metadata: Metadata = {
  title: { absolute: "Page introuvable : Dépanneur Express, Nice" },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-6">
      <h1 className="text-[2.6rem] italic leading-[0.98] sm:text-6xl">Cette page n&apos;existe pas</h1>
      <p className="mt-4 text-lg">L&apos;adresse est peut-être incomplète, ou la page a changé de nom. Si vous êtes en panne, ne perdez pas de temps : appelez-nous.</p>
      <div className="mt-6 grid gap-3 sm:max-w-md">
        <CallButton />
        <WhatsAppButton label="Ma position par WhatsApp" />
      </div>
      <h2 className="mt-12 text-3xl">Nos services</h2>
      <ul className="bullets mt-4">
        {serviceNav.map((s) => (
          <li key={s.href}>
            <AppLink href={s.href} className="text-link">
              {s.label}
            </AppLink>
          </li>
        ))}
        <li>
          <AppLink href="/" className="text-link">
            Retour à l&apos;accueil
          </AppLink>
        </li>
      </ul>
    </div>
  );
}
