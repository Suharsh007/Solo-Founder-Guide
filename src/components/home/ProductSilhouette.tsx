// §6.4 - subtle SVG product silhouettes (no stock photos) for the case study
// cards. Muted ink-soft line, warm card background.

export function ProductSilhouette({ kind }: { kind: "cup" | "desk" | "bottle" }) {
  const common = { fill: "none", stroke: "var(--color-ink-soft)", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  return (
    <div className="flex aspect-[4/3] items-center justify-center bg-bg">
      <svg viewBox="0 0 120 120" className="h-24 w-24 opacity-80">
        {kind === "cup" && (
          <g {...common}>
            <path d="M38 46 h44 v34 a18 18 0 0 1 -18 18 h-8 a18 18 0 0 1 -18 -18 Z" />
            <path d="M82 54 h8 a12 12 0 0 1 0 24 h-8" />
            <path d="M48 32 c0 -5 8 -5 8 0 M58 32 c0 -5 8 -5 8 0" />
          </g>
        )}
        {kind === "desk" && (
          <g {...common}>
            <rect x="28" y="30" width="64" height="62" rx="3" />
            <line x1="28" y1="48" x2="92" y2="48" />
            <line x1="40" y1="60" x2="80" y2="60" />
            <line x1="40" y1="70" x2="72" y2="70" />
          </g>
        )}
        {kind === "bottle" && (
          <g {...common}>
            <path d="M48 28 h24 v10 h-4 v8 c6 6 8 12 8 20 v28 a8 8 0 0 1 -8 8 h-16 a8 8 0 0 1 -8 -8 v-28 c0 -8 2 -14 8 -20 v-8 h-4 Z" />
            <line x1="44" y1="74" x2="76" y2="74" />
          </g>
        )}
      </svg>
    </div>
  );
}
