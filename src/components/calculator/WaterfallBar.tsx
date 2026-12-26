import { useState } from "react";
import type { Model } from "../../lib/computeModel";
import { inr } from "../../lib/format";

type Seg = { key: string; label: string; value: number; color: string };

// §7.2 - single horizontal stacked bar: AOV partitioned into COGS (ink),
// fulfilment (terracotta dark), CAC (terracotta mid), expected returns
// (terracotta light), profit (sage) - or a red overflow segment when the
// per-order math is negative. Hairline "AOV" marker. Hover → ₹ tooltip.
export function WaterfallBar({
  model,
  aov,
  cac,
  fulfilment,
}: {
  model: Model;
  aov: number;
  cac: number;
  fulfilment: number;
}) {
  const [hover, setHover] = useState<Seg & { mid: number } | null>(null);

  const profit = aov - model.cogsPerOrder - fulfilment - cac - model.expectedReturnCost;
  const segs: Seg[] = [
    { key: "cogs", label: "COGS", value: model.cogsPerOrder, color: "var(--color-ink)" },
    { key: "fulfilment", label: "Fulfilment", value: fulfilment, color: "#8a3f1f" },
    { key: "cac", label: "CAC", value: cac, color: "var(--color-accent)" },
    { key: "returns", label: "Returns (expected)", value: model.expectedReturnCost, color: "#d99a7b" },
  ];
  if (profit >= 0) {
    segs.push({ key: "profit", label: "Profit", value: profit, color: "var(--color-good)" });
  } else {
    segs.push({ key: "loss", label: "Loss", value: -profit, color: "var(--color-bad)" });
  }

  const total = segs.reduce((a, s) => a + s.value, 0);
  const scale = total > 0 ? total : 1;

  // Lay out segments along a 0..100 track.
  let x = 0;
  const placed = segs.map((s) => {
    const w = (s.value / scale) * 100;
    const out = { ...s, x, w, mid: x + w / 2 };
    x += w;
    return out;
  });
  const aovPct = (aov / scale) * 100;

  return (
    <div>
      <div className="relative">
        {hover && (
          <div
            className="tnum pointer-events-none absolute -top-8 z-10 -translate-x-1/2 rounded-sm bg-ink px-3 py-1.5 text-xs font-medium whitespace-nowrap text-card shadow"
            style={{ left: `${hover.mid}%` }}
          >
            {hover.label}: {inr(hover.value)}
          </div>
        )}
        <div className="relative h-12 w-full overflow-hidden bg-card">
          {placed.map((s) => (
            <div
              key={s.key}
              className="absolute top-0 flex h-full cursor-pointer items-center transition-all duration-300 ease-out"
              style={{
                left: `${s.x}%`,
                width: `${Math.max(s.w, 0.5)}%`,
                background: s.color,
              }}
              onMouseEnter={() => setHover(s)}
              onMouseLeave={() => setHover(null)}
              aria-label={`${s.label} ${inr(s.value)}`}
              role="img"
            />
          ))}
          {/* AOV marker (hairline) */}
          <div
            className="absolute top-0 h-full border-l border-dashed border-ink transition-all duration-300 ease-out"
            style={{ left: `${aovPct}%` }}
          />
        </div>
      </div>
      <div className="tnum mt-2 flex justify-between text-[11px] text-ink-faint">
        <span>₹0</span>
        <span>AOV · {inr(aov)}</span>
        <span>{inr(total)}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-ink-soft">
        {segs.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2 w-2" style={{ background: s.color }} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
