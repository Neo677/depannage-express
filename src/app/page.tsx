import { business } from "@/data/business";
import { citiesByDistance } from "@/data/cities";
import { getFaq } from "@/data/faq";
import { extraService, getService, pricing, services } from "@/data/services";
import { AppLink } from "@/components/AppLink";
import { CallButton } from "@/components/CallButton";
import { FaqList } from "@/components/FaqList";
import { FinalCta } from "@/components/FinalCta";
import { CheckIcon, StarRating } from "@/components/icons";
import { CityLinks } from "@/components/LinkLists";
import { Photo } from "@/components/Photo";
import { Rich } from "@/components/Rich";
import { Steps } from "@/components/Steps";
import { TrustBar } from "@/components/TrustBar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ZoneMap } from "@/components/ZoneMap";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Dépanneur Express : dépannage et remorquage 24h/24 à Nice",
  description:
    "En panne à Nice ? Dépannage, remorquage et enlèvement d'épaves 24h/24 et 7j/7, intervention en 30 min, devis gratuit. Appelez le 07 60 41 23 78.",
  path: "/",
});

const epave = getService("enlevement-epave-nice");

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="on-dark bg-ink text-white" aria-labelledby="titre">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.05fr_1fr] lg:items-stretch">
          <div className="lg:order-2 lg:py-10 lg:pr-6">
            <Photo
              name="remorquage-voiture-nice"
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[16/10] w-full object-cover lg:h-full lg:rounded-md"
            />
          </div>
          <div className="chevrons lg:hidden" />
          <div className="px-5 pt-7 pb-9 sm:px-6 lg:order-1 lg:py-14">
            <h1 id="titre" className="font-display text-[2.75rem] italic leading-[0.95] xs:text-[3.1rem] sm:text-6xl lg:text-7xl">
              En panne à Nice&nbsp;?
              <span className="block">On arrive en 30&nbsp;min.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/90">
              Dépannage, remorquage et enlèvement d&apos;épaves, 24h/24 et 7j/7, {business.zone.label}.
            </p>
            <div className="mt-6 grid gap-3 sm:max-w-md">
              <CallButton />
              <WhatsAppButton label="Ma position par WhatsApp" />
            </div>
            <p className="mt-4 max-w-md text-[0.9375rem] text-white/80">
              Devis gratuit au téléphone. Le délai exact vous est donné à l&apos;appel, selon votre position et la circulation.
            </p>
          </div>
        </div>
        <div className="chevrons hidden lg:block" />
      </section>

      <TrustBar />

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6" aria-labelledby="services">
        <h2 id="services" className="text-4xl sm:text-5xl">
          Ce que nous faisons
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Un seul numéro pour tout ce qui arrive à votre véhicule&nbsp;: panne, accident, transport, épave.
        </p>
        <ul className="mt-8 grid gap-x-8 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug} className="border-t border-line">
              <AppLink href={s.path} className="group grid grid-cols-[6.5rem_1fr] items-center gap-4 py-4 sm:grid-cols-[8rem_1fr]">
                <Photo name={s.image} sizes="(min-width: 640px) 128px, 104px" className="aspect-[4/3] w-full rounded-sm object-cover" />
                <span>
                  <span className="block font-display text-2xl leading-tight group-hover:text-signal-dark group-hover:underline">
                    {s.name}
                  </span>
                  <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">{s.summary}</span>
                </span>
              </AppLink>
            </li>
          ))}
        </ul>
        <p className="mt-2 border-t border-line pt-4 text-[0.9375rem] text-muted">
          <strong className="text-ink">{extraService.name}.</strong> <Rich text={extraService.text} />
        </p>
      </section>

      {/* Épaves, service mis en avant */}
      <section className="bg-asphalt" aria-labelledby="epaves">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="epaves" className="text-4xl sm:text-5xl">
              Une épave à faire enlever&nbsp;?
            </h2>
            <p className="mt-3 text-lg">
              Voiture hors d&apos;usage dans un garage, un jardin ou sur un parking : nous venons la chercher. Préparez ces papiers et l&apos;enlèvement se fait en une seule fois.
            </p>
            <ul className="mt-5 grid gap-3">
              {epave.highlights.slice(0, 3).map((h) => (
                <li key={h} className="flex gap-3">
                  <CheckIcon className="mt-0.5 size-6 shrink-0 text-signal" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <AppLink
              href={epave.path}
              className="mt-6 inline-flex min-h-12 items-center rounded-md border-2 border-ink px-5 font-bold hover:bg-ink hover:text-white"
            >
              Tout savoir sur l&apos;enlèvement d&apos;épave
            </AppLink>
          </div>
          <Photo
            name="voiture-accidentee-depanneuse"
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[16/10] w-full rounded-md object-cover"
          />
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6" aria-labelledby="etapes">
        <h2 id="etapes" className="text-4xl sm:text-5xl">
          Comment ça se passe
        </h2>
        <div className="mt-8 max-w-3xl">
          <Steps
            items={[
              {
                title: "Vous appelez ou vous envoyez votre position",
                text: "Au 07 60 41 23 78, ou sur WhatsApp en un clic. Dites-nous où vous êtes et ce qui se passe.",
              },
              {
                title: "On vous donne le prix et le délai",
                text: "Le devis est gratuit. Vous savez combien ça coûte et quand nous arrivons, avant de décider.",
              },
              {
                title: "On intervient",
                text: "Dépannage sur place si c'est possible. Sinon, remorquage vers le garage de votre choix.",
              },
            ]}
          />
        </div>
      </section>

      {/* Zone */}
      <section id="zone" className="border-t border-line" aria-labelledby="zone-titre">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 id="zone-titre" className="text-4xl sm:text-5xl">
              De Mandelieu à Menton
            </h2>
            <p className="mt-3 text-lg text-muted">
              Nous intervenons à Nice et {business.zone.label}. Délais indicatifs depuis le centre de Nice, hors heures de pointe.
            </p>
            <div className="mt-6">
              <CityLinks />
            </div>
          </div>
          <div className="lg:pt-24">
            <ZoneMap className="rounded-md" />
            <p className="mt-2 text-sm text-muted">Schéma indicatif. Les {citiesByDistance.length} villes ci-contre ont chacune leur page.</p>
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section className="bg-asphalt" aria-labelledby="tarifs">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
          <h2 id="tarifs" className="text-4xl sm:text-5xl">
            Tarifs indicatifs
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">Le devis est toujours gratuit. Le prix définitif vous est annoncé au téléphone, avant l&apos;intervention.</p>
          <dl className="mt-6 max-w-3xl border-t-2 border-ink">
            {pricing.slice(0, 4).map((row) => (
              <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3">
                <dt className="font-bold">{row.label}</dt>
                <dd>
                  <Rich text={row.price} />
                </dd>
              </div>
            ))}
          </dl>
          <AppLink href="/tarifs" className="mt-6 inline-flex min-h-12 items-center font-bold text-signal-dark underline underline-offset-4">
            Voir tous les tarifs
          </AppLink>
        </div>
      </section>

      {/* Avis */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6" aria-labelledby="avis">
        <h2 id="avis" className="text-4xl sm:text-5xl">
          Avis clients
        </h2>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="font-display text-7xl font-extrabold italic leading-none">
            {business.rating.display}
            <span className="text-4xl text-muted">/5</span>
          </p>
          <div>
            <StarRating value={business.rating.value} className="h-7" />
            <p className="mt-1 text-lg">
              Note moyenne sur <strong>{business.rating.count} avis {business.rating.source}</strong>
            </p>
          </div>
        </div>
        <p className="mt-5 max-w-2xl">
          {business.googleReviewsUrl ? (
            <a href={business.googleReviewsUrl} className="font-bold text-signal-dark underline underline-offset-4">
              Lire les avis sur Google
            </a>
          ) : (
            <Rich text="Lien vers la fiche Google : [À COMPLÉTER : adresse de la fiche Google Business Profile]" />
          )}
        </p>
        <p className="mt-3 max-w-2xl text-muted">
          <Rich text="[À COMPLÉTER : 2 ou 3 extraits d'avis Google réels, cités mot pour mot avec le prénom et la date, avec l'accord de leurs auteurs]" />
        </p>
      </section>

      {/* FAQ */}
      <section className="border-t border-line" aria-labelledby="faq">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-6">
          <h2 id="faq" className="text-4xl sm:text-5xl">
            Vos questions
          </h2>
          <div className="mt-6">
            <FaqList items={getFaq(["delai", "prix", "nuit-week-end", "autoroute", "papiers-epave"])} />
          </div>
          <AppLink href="/faq" className="mt-6 inline-flex min-h-12 items-center font-bold text-signal-dark underline underline-offset-4">
            Toutes les questions fréquentes
          </AppLink>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
