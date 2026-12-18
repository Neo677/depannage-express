"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AppLink } from "./AppLink";
import { MenuIcon } from "./icons";

type Item = { href: string; label: string };

// Menu mobile en <details> : fonctionne sans JavaScript. Le petit script ne
// sert qu'à le refermer après un changement de page.
export function MobileMenu({ services, info }: { services: Item[]; info: Item[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  return (
    <details ref={ref} className="group lg:hidden">
      <summary className="flex min-h-12 items-center gap-2 rounded-md border-2 border-ink px-3.5 font-bold">
        <MenuIcon className="size-5" />
        <span className="group-open:hidden">Menu</span>
        <span className="hidden group-open:inline">Fermer</span>
      </summary>
      <nav
        aria-label="Menu principal"
        className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-line bg-white px-5 pb-6 pt-2 shadow-[0_16px_24px_-12px_rgba(38,41,45,0.35)]"
      >
        <p className="mt-3 font-display text-lg font-extrabold text-muted">Services</p>
        <ul>
          {services.map((s) => (
            <li key={s.href}>
              <AppLink href={s.href} className="flex min-h-12 items-center border-b border-line text-lg font-bold">
                {s.label}
              </AppLink>
            </li>
          ))}
        </ul>
        <ul className="mt-4">
          <li>
            <AppLink href="/#zone" className="flex min-h-12 items-center border-b border-line text-lg">
              Zone d&apos;intervention
            </AppLink>
          </li>
          {info.map((s) => (
            <li key={s.href}>
              <AppLink href={s.href} className="flex min-h-12 items-center border-b border-line text-lg">
                {s.label}
              </AppLink>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
