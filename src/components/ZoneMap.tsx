import { cities, NICE } from "@/data/cities";

// Carte schématique de la zone d'intervention, en SVG : aucune requête
// réseau, aucun script, quelques kilo-octets. Positions calculées depuis les
// coordonnées réelles des villes ; le trait de côte est simplifié.

const BOUNDS = { west: 6.9, east: 7.54, north: 43.8, south: 43.5 };
const SCALE = 20; // unités SVG par km
const KM_PER_DEG_LNG = 80.5; // à 43,7° de latitude
const KM_PER_DEG_LAT = 111.2;

const W = Math.round((BOUNDS.east - BOUNDS.west) * KM_PER_DEG_LNG * SCALE);
const H = Math.round((BOUNDS.north - BOUNDS.south) * KM_PER_DEG_LAT * SCALE);

const x = (lng: number) => Math.round((lng - BOUNDS.west) * KM_PER_DEG_LNG * SCALE);
const y = (lat: number) => Math.round((BOUNDS.north - lat) * KM_PER_DEG_LAT * SCALE);

// Trait de côte simplifié, d'ouest en est [lat, lng]
const COAST: [number, number][] = [
  [43.5, 6.935], [43.522, 6.94], [43.536, 6.948], [43.545, 6.99], [43.548, 7.02], [43.538, 7.042],
  [43.552, 7.05], [43.567, 7.075], [43.566, 7.108], [43.548, 7.12], [43.546, 7.135], [43.565, 7.14],
  [43.585, 7.128], [43.61, 7.13], [43.64, 7.135], [43.655, 7.163], [43.66, 7.2], [43.652, 7.21],
  [43.66, 7.225], [43.69, 7.255], [43.694, 7.285], [43.685, 7.3], [43.7, 7.312], [43.68, 7.325],
  [43.672, 7.333], [43.703, 7.338], [43.722, 7.365], [43.72, 7.405], [43.735, 7.423], [43.746, 7.438],
  [43.756, 7.468], [43.752, 7.483], [43.775, 7.5], [43.785, 7.532], [43.79, 7.54],
];

// Villes étiquetées en permanence (lisibles sur mobile) et décalages d'étiquette
const LABELS: Record<string, { dx: number; dy: number; anchor?: "start" | "end" | "middle" }> = {
  cannes: { dx: -14, dy: -18, anchor: "end" },
  antibes: { dx: 16, dy: 10 },
  grasse: { dx: 16, dy: -16, anchor: "start" },
  monaco: { dx: -10, dy: -22, anchor: "end" },
  menton: { dx: 0, dy: -24, anchor: "end" },
  "mandelieu-la-napoule": { dx: 0, dy: 44, anchor: "start" },
  "cagnes-sur-mer": { dx: -6, dy: -22, anchor: "middle" },
};

export function ZoneMap({ highlight, className = "" }: { highlight?: string; className?: string }) {
  const coast = COAST.map(([la, ln]) => `${x(ln)},${y(la)}`).join(" ");
  const sea = `${coast} ${W},${H} 0,${H}`;
  const nice = { cx: x(NICE.lng), cy: y(NICE.lat) };
  const target = highlight ? cities.find((c) => c.slug === highlight) : undefined;
  const label = target
    ? `Carte schématique : ${target.name} se trouve à environ ${target.distanceKm} km de Nice.`
    : "Carte schématique de la zone d'intervention : de Mandelieu-la-Napoule à Menton, dans un rayon d'environ 50 km autour de Nice.";

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className={`h-auto w-full ${className}`}>
      <rect width={W} height={H} fill="#f4f5f6" />
      <polygon points={sea} fill="#26292d" />
      <polyline points={coast} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" />
      <text x={x(7.3)} y={H - 40} fill="#ffffff" fillOpacity="0.6" fontSize="34" fontStyle="italic">
        Mer Méditerranée
      </text>

      {target ? (
        <line x1={nice.cx} y1={nice.cy} x2={x(target.lng)} y2={y(target.lat)} stroke="#d7261e" strokeWidth="5" strokeDasharray="14 10" />
      ) : null}

      {cities.map((c) => {
        const isTarget = c.slug === highlight;
        const l = LABELS[c.slug];
        const cx = x(c.lng);
        const cy = y(c.lat);
        return (
          <g key={c.slug}>
            <circle cx={cx} cy={cy} r={isTarget ? 15 : 9} fill={isTarget ? "#f5b81c" : "#d7261e"} stroke="#26292d" strokeWidth="3" />
            {l || isTarget ? (
              <text
                x={cx + (l?.dx ?? 0)}
                y={cy + (l?.dy ?? -24)}
                textAnchor={l?.anchor ?? "middle"}
                fontSize={isTarget ? 40 : 32}
                fontWeight="700"
                fill="#26292d"
                stroke="#f4f5f6"
                strokeWidth="8"
                paintOrder="stroke"
              >
                {c.name}
              </text>
            ) : null}
          </g>
        );
      })}

      <circle cx={nice.cx} cy={nice.cy} r="30" fill="#d7261e" fillOpacity="0.18" />
      <circle cx={nice.cx} cy={nice.cy} r="16" fill="#d7261e" stroke="#26292d" strokeWidth="4" />
      <text x={nice.cx + 4} y={nice.cy - 40} textAnchor="middle" fontSize="44" fontWeight="700" fill="#26292d" stroke="#f4f5f6" strokeWidth="9" paintOrder="stroke">
        Nice
      </text>
    </svg>
  );
}
