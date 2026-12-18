import { faq } from "@/data/faq";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { FinalCta } from "@/components/FinalCta";
import { HighwayNotice } from "@/components/HighwayNotice";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Questions fréquentes sur le dépannage à Nice",
  description:
    "Délai d'intervention, prix, nuit et week-end, papiers pour une épave, panne sur autoroute : les réponses de Dépanneur Express, dépanneur à Nice 24h/24.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Questions fréquentes", path: "/faq" }]} />
      <div className="mx-auto max-w-3xl px-5 pt-4 pb-14 sm:px-6 lg:pt-8">
        <h1 className="text-[2.6rem] italic leading-[0.98] sm:text-6xl">Questions fréquentes sur le dépannage à Nice</h1>
        <p className="mt-4 text-lg">Une question qui n&apos;est pas dans la liste ? Appelez-nous : nous répondons 24h/24.</p>
        <HighwayNotice className="mt-8" />
        <div className="mt-10">
          <FaqList items={faq} headingLevel={2} />
        </div>
      </div>
      <FinalCta />
      <JsonLd data={faqSchema(faq)} />
    </>
  );
}
