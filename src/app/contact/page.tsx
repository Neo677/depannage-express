import { business, fullAddress, mapsLink } from "@/data/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallbackForm } from "@/components/CallbackForm";
import { CallButton } from "@/components/CallButton";
import { ClockIcon, PinIcon } from "@/components/icons";
import { Rich } from "@/components/Rich";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ZoneMap } from "@/components/ZoneMap";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Dépanneur Express à Nice : 07 60 41 23 78, 24h/24",
  description:
    "Contactez Dépanneur Express, dépanneur à Nice : téléphone 07 60 41 23 78, WhatsApp, demande de rappel. 2 ter rue Spitalieri, 06000 Nice. Ouvert 24h/24, 7j/7.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      <div className="mx-auto max-w-6xl px-5 pt-4 pb-14 sm:px-6 lg:pt-8">
        <h1 className="text-[2.6rem] italic leading-[0.98] sm:text-6xl">Contacter Dépanneur Express</h1>
        <p className="mt-4 max-w-2xl text-lg">
          En cas de panne, le plus rapide est d&apos;appeler. Nous répondons 24h/24 et 7j/7, jours fériés compris.
        </p>

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div>
            <div className="grid gap-3 sm:max-w-md">
              <CallButton />
              <WhatsAppButton label="Ma position par WhatsApp" />
            </div>

            <div className="mt-10 grid gap-6">
              <div className="flex gap-4">
                <PinIcon className="mt-1 size-7 shrink-0 text-signal" />
                <div>
                  <h2 className="text-2xl">Adresse</h2>
                  <div className="mt-1">
                    <address className="not-italic">
                      {business.legalName}
                      <br />
                      {fullAddress}
                    </address>
                    <a href={mapsLink} className="mt-1 inline-flex min-h-12 items-center font-bold text-signal-dark underline underline-offset-4">
                      Ouvrir l&apos;itinéraire dans Google Maps
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <ClockIcon className="mt-1 size-7 shrink-0 text-signal" />
                <div>
                  <h2 className="text-2xl">Horaires</h2>
                  <div className="mt-1">{business.hours.long}.</div>
                </div>
              </div>
              <div className="flex gap-4">
                <span aria-hidden="true" className="mt-1 grid size-7 shrink-0 place-items-center font-display text-xl font-extrabold text-signal">
                  @
                </span>
                <div>
                  <h2 className="text-2xl">E-mail</h2>
                  <div className="mt-1">
                    {business.email ? (
                      <a href={`mailto:${business.email}`} className="font-bold text-signal-dark underline underline-offset-4">
                        {business.email}
                      </a>
                    ) : (
                      <Rich text="[À COMPLÉTER : adresse e-mail de contact]" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            <figure className="mt-10">
              <ZoneMap className="rounded-md" />
              <figcaption className="mt-2 text-sm text-muted">
                Base à Nice, intervention dans un rayon d&apos;environ 50 km. Carte schématique, sans service tiers ni cookie.
              </figcaption>
            </figure>
          </div>

          <section className="rounded-md border-2 border-ink p-5 sm:p-7 lg:self-start" aria-labelledby="rappel">
            <h2 id="rappel" className="text-3xl sm:text-4xl">
              Être rappelé
            </h2>
            <p className="mt-2 mb-5 text-muted">Pour un devis d&apos;enlèvement d&apos;épave, de rapatriement ou de gardiennage, laissez vos coordonnées.</p>
            <CallbackForm />
          </section>
        </div>
      </div>
    </>
  );
}
