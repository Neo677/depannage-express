import type { Metadata } from "next";
import { getFaq } from "@/data/faq";
import { getService, type Block } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";
import { Breadcrumbs } from "./Breadcrumbs";
import { CallButton } from "./CallButton";
import { FaqList } from "./FaqList";
import { FinalCta } from "./FinalCta";
import { HighwayNotice } from "./HighwayNotice";
import { CheckIcon } from "./icons";
import { JsonLd } from "./JsonLd";
import { CityLinks, ServiceLinks } from "./LinkLists";
import { Photo } from "./Photo";
import { Rich } from "./Rich";
import { Steps } from "./Steps";
import { WhatsAppButton } from "./WhatsAppButton";

export function serviceMetadata(slug: string): Metadata {
  const s = getService(slug);
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: s.path });
}

function BlockView({ block }: { block: Block }) {
  if (block.type === "p") {
    return (
      <p>
        <Rich text={block.text} />
      </p>
    );
  }
  if (block.type === "list") {
    return (
      <ul className="bullets">
        {block.items.map((item) => (
          <li key={item}>
            <Rich text={item} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="pt-2">
      <Steps items={block.items} />
    </div>
  );
}

// Gabarit commun aux 6 pages de service (contenus dans src/data/services.ts).
export function ServicePage({ slug }: { slug: string }) {
  const s = getService(slug);
  const cityPrefix = s.slug === "enlevement-epave-nice" ? "Enlèvement d'épave" : s.slug === "remorquage-nice" ? "Remorquage" : "Dépanneur";

  return (
    <>
      <Breadcrumbs items={[{ name: s.name, path: s.path }]} />

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pt-4 pb-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pt-8">
        <div>
          <h1 className="text-[2.6rem] italic leading-[0.98] sm:text-6xl">{s.h1}</h1>
          {s.intro.map((t) => (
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
          <Photo name={s.image} priority sizes="(min-width: 1024px) 520px, 100vw" className="aspect-[16/10] w-full rounded-md object-cover" />
          <div className="chevrons mt-0 rounded-b-md" />
        </div>
      </section>

      <div className="border-y border-line bg-asphalt">
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6" aria-labelledby="essentiel">
          <h2 id="essentiel" className="text-3xl sm:text-4xl">
            {s.highlightsTitle}
          </h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2 md:gap-x-10">
            {s.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-lg">
                <CheckIcon className="mt-1 size-6 shrink-0 text-signal" />
                <span>
                  <Rich text={h} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-6 lg:grid-cols-[1fr_20rem]">
        <article className="max-w-3xl">
          {s.sections.map((sec) => (
            <section key={sec.title} className="mt-10 first:mt-0">
              <h2 className="text-3xl">{sec.title}</h2>
              {sec.blocks.map((b, i) => (
                <div key={i} className="mt-4">
                  <BlockView block={b} />
                </div>
              ))}
            </section>
          ))}
          {s.highwayNotice ? <HighwayNotice className="mt-10" /> : null}
        </article>
        {s.secondaryImage ? (
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <Photo name={s.secondaryImage} sizes="320px" className="aspect-[4/3] w-full rounded-md object-cover" />
            </div>
          </aside>
        ) : null}
      </div>

      <section className="border-t border-line" aria-labelledby="villes">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
          <h2 id="villes" className="text-3xl sm:text-4xl">
            {s.name} autour de Nice
          </h2>
          <p className="mt-2 text-muted">Délais indicatifs depuis le centre de Nice, hors heures de pointe.</p>
          <div className="mt-5">
            <CityLinks prefix={cityPrefix} />
          </div>
        </div>
      </section>

      <section className="bg-asphalt" aria-labelledby="questions">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6">
          <h2 id="questions" className="text-3xl sm:text-4xl">
            Questions fréquentes
          </h2>
          <div className="mt-5">
            <FaqList items={getFaq(s.faqIds)} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6" aria-labelledby="autres">
        <h2 id="autres" className="text-3xl sm:text-4xl">
          Nos autres services
        </h2>
        <div className="mt-5">
          <ServiceLinks exclude={s.slug} />
        </div>
      </section>

      <FinalCta />
      <JsonLd data={serviceSchema(s)} />
    </>
  );
}
