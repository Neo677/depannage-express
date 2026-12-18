import type { FaqItem } from "@/data/faq";
import { Rich } from "./Rich";

// Questions/réponses en <details> : dépliables sans JavaScript.
export function FaqList({ items, headingLevel = 3 }: { items: FaqItem[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="border-t-2 border-ink">
      {items.map((f) => (
        <details key={f.id} id={f.id} className="group border-b border-line">
          <summary className="flex min-h-14 items-center justify-between gap-4 py-3">
            <H className="font-sans text-lg font-bold not-italic leading-snug">{f.question}</H>
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink text-xl leading-none group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="pb-5 pr-10 text-[1.0625rem]">
            {f.answer.map((a) => (
              <p key={a} className="mt-2 first:mt-0">
                <Rich text={a} />
              </p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
