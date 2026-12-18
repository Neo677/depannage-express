import { DEMO_MODE } from "@/lib/site";

// Bandeau « maquette » : piloté par NEXT_PUBLIC_DEMO_MODE (true par défaut).
export function DemoBanner() {
  if (!DEMO_MODE) return null;
  return (
    <div className="bg-ink-soft px-4 py-1.5 text-center text-[0.8125rem] leading-snug text-white/90">
      Maquette de démonstration – proposition de nouveau site, non officielle
    </div>
  );
}
