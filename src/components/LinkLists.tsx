import { citiesByDistance } from "@/data/cities";
import { services } from "@/data/services";
import { AppLink } from "./AppLink";

// Maillage interne : services <-> villes.

export function CityLinks({ prefix, exclude }: { prefix?: string; exclude?: string }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 xs:grid-cols-2 md:grid-cols-3">
      {citiesByDistance
        .filter((c) => c.slug !== exclude)
        .map((c) => (
          <li key={c.slug} className="border-b border-line">
            <AppLink href={`/depanneur/${c.slug}`} className="flex min-h-12 items-center justify-between gap-3 py-2 hover:text-signal-dark">
              <span className="font-bold underline decoration-line underline-offset-4">
                {prefix ? `${prefix} ${c.inName}` : c.name}
              </span>
              <span className="shrink-0 text-sm text-muted">{c.driveTime}</span>
            </AppLink>
          </li>
        ))}
    </ul>
  );
}

export function ServiceLinks({ exclude, suffix }: { exclude?: string; suffix?: string }) {
  return (
    <ul className="grid gap-x-6 sm:grid-cols-2">
      {services
        .filter((s) => s.slug !== exclude)
        .map((s) => (
          <li key={s.slug} className="border-b border-line">
            <AppLink href={s.path} className="block py-3 hover:text-signal-dark">
              <span className="block font-bold underline decoration-line underline-offset-4">
                {s.name}
                {suffix ? ` ${suffix}` : ""}
              </span>
              <span className="mt-0.5 block text-[0.9375rem] text-muted">{s.summary}</span>
            </AppLink>
          </li>
        ))}
    </ul>
  );
}
