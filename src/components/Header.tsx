import { business } from "@/data/business";
import { mainNav, serviceNav, infoNav } from "@/lib/nav";
import { AppLink } from "./AppLink";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { PhoneIcon } from "./icons";

// En-tête : fixe en haut sur ordinateur (numéro toujours visible),
// simple sur mobile où la barre d'appel est en bas de l'écran.
export function Header() {
  return (
    <header className="relative z-40 border-b border-line bg-white lg:sticky lg:top-0">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <AppLink href="/" className="rounded-md" aria-label={`${business.name}, accueil`}>
          <Logo />
        </AppLink>
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <AppLink href={item.href} className="flex min-h-12 items-center rounded-md px-2.5 font-bold hover:text-signal-dark hover:underline">
                  {item.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={business.phone.href}
          className="hidden min-h-12 items-center gap-2 rounded-md bg-signal px-4 text-lg font-bold text-white hover:bg-signal-dark lg:inline-flex"
        >
          <PhoneIcon className="size-5" />
          {business.phone.display}
        </a>
        <MobileMenu services={serviceNav} info={infoNav} />
      </div>
    </header>
  );
}
