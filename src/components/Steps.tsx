import { Rich } from "./Rich";

// Étapes numérotées : uniquement pour un vrai déroulé chronologique.
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-6">
      {items.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4">
          <span aria-hidden="true" className="font-display text-5xl font-extrabold italic leading-none text-signal">
            {i + 1}
          </span>
          <div>
            <h3 className="font-sans text-lg font-bold not-italic leading-snug">
              <span className="sr-only">Étape {i + 1} : </span>
              {s.title}
            </h3>
            <p className="mt-1 text-muted">
              <Rich text={s.text} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
