import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { AppLink } from "./AppLink";
import { JsonLd } from "./JsonLd";

// Fil d'Ariane visible + données structurées BreadcrumbList.
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const crumbs = [{ name: "Accueil", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Fil d'Ariane" className="mx-auto max-w-6xl px-5 pt-4 text-[0.9375rem] sm:px-6">
        <ol className="flex flex-wrap items-center gap-x-2 text-muted">
          {crumbs.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden="true">/</span> : null}
              {i < crumbs.length - 1 ? (
                <AppLink href={c.path} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">
                  {c.name}
                </AppLink>
              ) : (
                <span aria-current="page" className="inline-flex min-h-11 items-center text-ink">
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
