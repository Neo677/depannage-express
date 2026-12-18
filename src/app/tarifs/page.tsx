import { paymentMethods, pricing } from "@/data/services";
import { AppLink } from "@/components/AppLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import { FinalCta } from "@/components/FinalCta";
import { Rich } from "@/components/Rich";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Tarifs dépannage et remorquage à Nice : prix indicatifs",
  description:
    "Tarifs indicatifs de Dépanneur Express à Nice : dépannage sur place, remorquage, enlèvement d'épave, rapatriement, gardiennage. Devis gratuit au 07 60 41 23 78.",
  path: "/tarifs",
});

export default function TarifsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Tarifs", path: "/tarifs" }]} />
      <div className="mx-auto max-w-4xl px-5 pt-4 pb-14 sm:px-6 lg:pt-8">
        <h1 className="text-[2.6rem] italic leading-[0.98] sm:text-6xl">Tarifs indicatifs de dépannage et de remorquage à Nice</h1>
        <p className="mt-4 text-lg">
          Les prix ci-dessous sont indicatifs. Le devis est gratuit : le prix exact vous est annoncé au téléphone, avant toute intervention. Tous les prix sont
          indiqués toutes taxes comprises.
        </p>
        <div className="mt-6 max-w-md">
          <CallButton label="Demander un devis gratuit" />
        </div>

        <table className="mt-10 w-full border-t-2 border-ink text-left">
          <caption className="sr-only">Tarifs indicatifs par prestation</caption>
          <thead className="sr-only sm:not-sr-only">
            <tr className="border-b border-line text-[0.9375rem] text-muted">
              <th scope="col" className="py-2 pr-4 font-normal">
                Prestation
              </th>
              <th scope="col" className="py-2 font-normal sm:text-right">
                Prix indicatif
              </th>
            </tr>
          </thead>
          <tbody>
            {pricing.map((row) => (
              <tr key={row.label} className="flex flex-col border-b border-line py-3 sm:table-row sm:py-0">
                <th scope="row" className="pr-4 font-normal sm:py-4">
                  {row.servicePath ? (
                    <AppLink href={row.servicePath} className="text-lg font-bold underline decoration-line underline-offset-4 hover:text-signal-dark">
                      {row.label}
                    </AppLink>
                  ) : (
                    <span className="text-lg font-bold">{row.label}</span>
                  )}
                  <span className="block text-[0.9375rem] text-muted">{row.detail}</span>
                </th>
                <td className="mt-1 sm:mt-0 sm:py-4 sm:text-right">
                  <Rich text={row.price} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <section className="mt-12" aria-labelledby="autoroute">
          <h2 id="autoroute" className="text-3xl">
            Sur l&apos;autoroute et les voies express
          </h2>
          <p className="mt-3">
            Le dépannage sur autoroute et voie express est réservé aux dépanneurs agréés, à un tarif réglementé fixé par l&apos;État. Appelez depuis une borne
            d&apos;urgence orange ou composez le 112.
          </p>
        </section>

        <section className="mt-10" aria-labelledby="paiement">
          <h2 id="paiement" className="text-3xl">
            Moyens de paiement
          </h2>
          <p className="mt-3">
            <Rich text={paymentMethods} />
          </p>
        </section>
      </div>
      <FinalCta title="Besoin d'un prix précis ?" />
    </>
  );
}
