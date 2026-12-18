import { business, fullAddress } from "@/data/business";
import { citiesByDistance } from "@/data/cities";
import { serviceNav, infoNav } from "@/lib/nav";
import { DEMO_MODE } from "@/lib/site";
import { AppLink } from "./AppLink";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_0.9fr]">
        <div>
          <Logo inverted />
          <address className="mt-5 not-italic leading-relaxed text-white/85">
            {business.legalName}
            <br />
            {fullAddress}
          </address>
          <p className="mt-3">
            <a href={business.phone.href} className="font-display text-3xl font-extrabold text-white underline-offset-4 hover:underline">
              {business.phone.display}
            </a>
          </p>
          <p className="text-white/85">{business.hours.label}, jours fériés compris</p>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <a href={business.whatsapp.url} className="inline-flex min-h-12 items-center font-bold text-amber underline underline-offset-4">
              Écrire sur WhatsApp
            </a>
            {business.facebookUrl ? (
              <a href={business.facebookUrl} className="inline-flex min-h-12 items-center font-bold text-amber underline underline-offset-4">
                Page Facebook
              </a>
            ) : null}
          </p>
        </div>

        <nav aria-label="Services">
          <h2 className="font-display text-xl text-amber">Services</h2>
          <ul className="mt-3">
            {serviceNav.map((s) => (
              <li key={s.href}>
                <AppLink href={s.href} className="flex min-h-11 items-center text-white/90 hover:text-white hover:underline">
                  {s.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Villes">
          <h2 className="font-display text-xl text-amber">Dépanneur près de chez vous</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4">
            {citiesByDistance.map((c) => (
              <li key={c.slug}>
                <AppLink href={`/depanneur/${c.slug}`} className="flex min-h-11 items-center text-white/90 hover:text-white hover:underline">
                  {c.name}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Informations">
          <h2 className="font-display text-xl text-amber">Informations</h2>
          <ul className="mt-3">
            {infoNav.map((s) => (
              <li key={s.href}>
                <AppLink href={s.href} className="flex min-h-11 items-center text-white/90 hover:text-white hover:underline">
                  {s.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-5 py-5 text-sm text-white/75 sm:px-6">
          © {year} {business.legalName}. Aucun cookie, aucun traceur.
          {DEMO_MODE ? " Maquette de démonstration non officielle." : ""}
        </p>
      </div>
    </footer>
  );
}
