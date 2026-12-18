import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cities, getCity } from "@/data/cities";
import { getFaq } from "@/data/faq";
import { services } from "@/data/services";
import { AppLink } from "@/components/AppLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import { FaqList } from "@/components/FaqList";
import { FinalCta } from "@/components/FinalCta";
import { HighwayNotice } from "@/components/HighwayNotice";
import { ClockIcon } from "@/components/icons";
import { Rich } from "@/components/Rich";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ZoneMap } from "@/components/ZoneMap";
import { pageMetadata } from "@/lib/metadata";

// Toutes les pages villes sont générées au build ; toute autre URL -> 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ ville: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/depanneur/[ville]">): Promise<Metadata> {
  const { ville } = await params;
  const city = getCity(ville);
  if (!city) return {};
  return pageMetadata({ title: city.metaTitle, description: city.metaDescription, path: `/depanneur/${city.slug}` });
}

// Libellé de chaque service adapté à la ville (maillage interne)
const SERVICE_LABEL: Record<string, string> = {
  "depannage-nice": "Dépannage sur place",
  "remorquage-nice": "Remorquage",
  "enlevement-epave-nice": "Enlèvement d'épave",
  "rapatriement-vehicule": "Rapatriement de véhicule",
  "depannage-poids-lourds-utilitaires": "Utilitaires, camping-cars et poids lourds",
  "gardiennage-vehicule-nice": "Gardiennage de véhicule",
};

export default async function CityPage({ params }: PageProps<"/depanneur/[ville]">) {
  const { ville } = await params;
  const city = getCity(ville);
  if (!city) notFound();

  const nearby = city.nearby.map(getCity).filter((c) => c !== undefined);

  return (
    <>
      <Breadcrumbs items={[{ name: `Dépanneur ${city.inName}`, path: `/depanneur/${city.slug}` }]} />

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pt-4 pb-10 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pt-8">
        <div>
          <h1 className="text-[2.6rem] italic leading-[0.98] sm:text-6xl">{city.h1}</h1>
          {city.intro.map((t) => (
            <p key={t} className="mt-4 text-lg">
              <Rich text={t} />
            </p>
          ))}
          <div className="mt-6 grid gap-3 sm:max-w-md">
            <CallButton />
            <WhatsAppButton label="Ma position par WhatsApp" />
          </div>
        </div>
        <div>
          <div className="on-dark rounded-t-md bg-ink px-5 py-4 text-white">
            <p className="flex items-center gap-3 text-lg">
              <ClockIcon className="size-7 shrink-0 text-amber" />
              <span>
                Depuis Nice&nbsp;: <strong>{city.driveTime}</strong> ({city.distanceKm} km environ)
              </span>
            </p>
            <p className="mt-1 text-[0.9375rem] text-white/80">Délai indicatif, hors heures de pointe. Le délai exact vous est donné à l&apos;appel.</p>
          </div>
          <div className="chevrons" />
          <ZoneMap highlight={city.slug} className="rounded-b-md" />
        </div>
      </section>

      <div className="border-y border-line bg-asphalt">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-6 md:grid-cols-2">
          <section aria-labelledby="acces">
            <h2 id="acces" className="text-3xl">
              Accès et axes routiers
            </h2>
            <ul className="bullets mt-4">
              {city.access.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="quartiers">
            <h2 id="quartiers" className="text-3xl">
              Quartiers et secteurs
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {city.areas.map((a) => (
                <li key={a} className="rounded-sm border border-line bg-white px-3 py-1.5 text-[0.9375rem]">
                  {a}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
        <section className="max-w-3xl" aria-labelledby="bon-a-savoir">
          <h2 id="bon-a-savoir" className="text-3xl sm:text-4xl">
            Bon à savoir {city.inName}
          </h2>
          <ul className="bullets mt-5 text-lg">
            {city.tips.map((t) => (
              <li key={t}>
                <Rich text={t} />
              </li>
            ))}
          </ul>
        </section>
        {city.highway ? <HighwayNotice className="mt-10 max-w-3xl" /> : null}
      </div>

      <section className="border-t border-line" aria-labelledby="services-ville">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
          <h2 id="services-ville" className="text-3xl sm:text-4xl">
            Nos services {city.inName}
          </h2>
          <ul className="mt-5 grid gap-x-6 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <AppLink href={s.path} className="block py-3 hover:text-signal-dark">
                  <span className="block font-bold underline decoration-line underline-offset-4">
                    {SERVICE_LABEL[s.slug] ?? s.name} {city.inName}
                  </span>
                  <span className="mt-0.5 block text-[0.9375rem] text-muted">{s.summary}</span>
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-asphalt" aria-labelledby="questions">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6">
          <h2 id="questions" className="text-3xl sm:text-4xl">
            Questions fréquentes
          </h2>
          <div className="mt-5">
            <FaqList items={getFaq(["delai", "prix", "nuit-week-end"])} />
          </div>
        </div>
      </section>

      {nearby.length > 0 ? (
        <nav className="mx-auto max-w-6xl px-5 py-10 sm:px-6" aria-labelledby="voisines">
          <h2 id="voisines" className="text-3xl">
            Villes voisines
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {nearby.map((n) => (
              <li key={n.slug}>
                <AppLink
                  href={`/depanneur/${n.slug}`}
                  className="inline-flex min-h-12 items-center rounded-md border-2 border-ink px-4 font-bold hover:bg-ink hover:text-white"
                >
                  Dépanneur {n.inName}
                </AppLink>
              </li>
            ))}
            <li>
              <AppLink href="/#zone" className="inline-flex min-h-12 items-center px-2 font-bold text-signal-dark underline underline-offset-4">
                Toute la zone d&apos;intervention
              </AppLink>
            </li>
          </ul>
        </nav>
      ) : null}

      <FinalCta title={`En panne ${city.inName} ?`} />
    </>
  );
}
