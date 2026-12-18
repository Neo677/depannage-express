import type { ReactNode } from "react";
import { business, fullAddress } from "@/data/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Rich } from "@/components/Rich";
import { pageMetadata } from "@/lib/metadata";
import { DEMO_MODE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Mentions légales : Dépanneur Express, Nice",
  description: "Mentions légales du site de Dépanneur Express (SAS DEPANNEUR EXPRESS), dépanneur à Nice : éditeur, hébergeur, données personnelles.",
  path: "/mentions-legales",
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-3xl">{title}</h2>
      <div className="mt-3 grid gap-2">{children}</div>
    </section>
  );
}

export default function MentionsLegalesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Mentions légales", path: "/mentions-legales" }]} />
      <div className="mx-auto max-w-3xl px-5 pt-4 pb-16 sm:px-6 lg:pt-8">
        <h1 className="text-[2.6rem] italic leading-[0.98] sm:text-6xl">Mentions légales</h1>
        {DEMO_MODE ? (
          <p className="mt-5 border-l-[6px] border-amber bg-amber-soft px-4 py-3">
            Ce site est une maquette de démonstration, proposée à l&apos;entreprise et non encore validée par elle. Les champs surlignés sont à compléter avant
            toute mise en ligne officielle.
          </p>
        ) : null}

        <Section title="Éditeur du site">
          <p>
            {business.legalName}, société par actions simplifiée (SAS) au capital de <Rich text="[À COMPLÉTER : capital social]" /> €.
          </p>
          <p>Siège social&nbsp;: {fullAddress}.</p>
          <p>SIREN&nbsp;: {business.siren}.</p>
          <p>
            RCS&nbsp;: <Rich text="[À COMPLÉTER : numéro RCS et greffe]" />
          </p>
          <p>
            Numéro de TVA intracommunautaire&nbsp;: <Rich text="[À COMPLÉTER : numéro de TVA]" />
          </p>
          <p>
            Téléphone&nbsp;:{" "}
            <a href={business.phone.href} className="text-link">
              {business.phone.display}
            </a>
          </p>
          <p>
            E-mail&nbsp;: {business.email ? <a href={`mailto:${business.email}`} className="text-link">{business.email}</a> : <Rich text="[À COMPLÉTER : adresse e-mail]" />}
          </p>
        </Section>

        <Section title="Directeur de la publication">
          <p>
            <Rich text="[À COMPLÉTER : nom et qualité du directeur de la publication]" />
          </p>
        </Section>

        <Section title="Hébergeur">
          <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
          <p>
            Site web&nbsp;:{" "}
            <a href="https://vercel.com" className="text-link">
              vercel.com
            </a>
          </p>
        </Section>

        <Section title="Données personnelles et cookies">
          <p>Ce site n&apos;utilise aucun cookie, aucun outil de mesure d&apos;audience et aucun traceur publicitaire. Aucun bandeau de consentement n&apos;est donc nécessaire.</p>
          <p>
            Le formulaire « Être rappelé » n&apos;envoie rien à un serveur : il prépare un message dans WhatsApp (ou votre messagerie), que vous relisez et
            envoyez vous-même. Les boutons WhatsApp peuvent, si vous l&apos;acceptez, ajouter votre position au message&nbsp;; elle n&apos;est ni transmise au site ni
            enregistrée par lui.
          </p>
          <p>L&apos;hébergeur peut conserver des journaux techniques (adresse IP, date et heure de connexion) pour assurer la sécurité du service.</p>
          <p>
            Pour toute question sur vos données&nbsp;: <Rich text="[À COMPLÉTER : contact pour les données personnelles]" />
          </p>
        </Section>

        <Section title="Médiation de la consommation">
          <p>
            <Rich text="[À COMPLÉTER : nom et coordonnées du médiateur de la consommation]" />
          </p>
        </Section>

        <Section title="Propriété intellectuelle et crédits photos">
          <p>
            Les textes, le logo et les photos de ce site appartiennent à leurs auteurs respectifs. Photos&nbsp;:{" "}
            <Rich text="[À COMPLÉTER : vérifier les droits des photos reprises du site actuel (certaines peuvent avoir été fournies par Local.fr)]" />
          </p>
        </Section>
      </div>
    </>
  );
}
