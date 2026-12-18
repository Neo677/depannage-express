import { HIGHWAY_NOTICE } from "@/data/faq";
import { AlertIcon } from "./icons";

// Rappel obligatoire : autoroute et voies express.
export function HighwayNotice({ className = "" }: { className?: string }) {
  return (
    <aside className={`border-l-[6px] border-amber bg-amber-soft px-5 py-5 sm:px-6 ${className}`} aria-labelledby="rappel-autoroute">
      <h2 id="rappel-autoroute" className="flex items-start gap-3 font-display text-2xl text-ink">
        <AlertIcon className="mt-0.5 size-7 shrink-0 text-[#8a5a00]" />
        {HIGHWAY_NOTICE.title}
      </h2>
      {HIGHWAY_NOTICE.text.map((t) => (
        <p key={t} className="mt-2">
          {t}
        </p>
      ))}
    </aside>
  );
}
