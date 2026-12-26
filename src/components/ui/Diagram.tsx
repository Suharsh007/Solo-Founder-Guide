import { motion, useReducedMotion } from "framer-motion";
import type { DiagramSpec } from "../../data/topics";
import { WaterfallBar } from "../calculator/WaterfallBar";
import { computeModel, DEFAULT_INPUTS } from "../../lib/computeModel";
import { inr } from "../../lib/format";

// §8 - generic renderer for the DiagramSpec data in topics.ts. Consistent
// visual language: 2px strokes, ink + terracotta, 6–12 elements, labels in
// Inter 13px. Stroke-based types draw in on scroll; grid/label types reveal.

const INK = "var(--color-ink)";
const ACCENT = "var(--color-accent)";
const FAINT = "var(--color-ink-faint)";
const LINE = "var(--color-line)";

/**
 * framer-motion path-draw config, spread into stroke-based elements.
 * Return type is inferred (not `Record<string, unknown>`) so the object
 * stays a concrete, spreadable type for the motion component props.
 */
export function Diagram({ spec }: { spec: DiagramSpec }) {
  const reduced = useReducedMotion();

  const draw: Draw = (delay = 0) => ({
    initial: reduced ? false : { pathLength: 0 },
    whileInView: reduced ? undefined : { pathLength: 1 },
    viewport: { once: true, margin: "-48px" },
    transition: { duration: 0.9, delay, ease: "easeInOut" as const },
  });

  const caption = "caption" in spec ? spec.caption : undefined;

  return (
    <figure className="border border-line bg-card p-6">
      <figcaption className="mb-5 font-display text-lg font-medium text-ink">
        {spec.title}
      </figcaption>
      <DiagramBody spec={spec} draw={draw} />
      {caption && <p className="mt-5 text-[13px] leading-6 text-ink-faint">{caption}</p>}
    </figure>
  );
}

/** Concrete framer-motion draw config so `{...draw()}` spreads cleanly. */
type Draw = (delay?: number) => {
  initial: false | { pathLength: number };
  whileInView: undefined | { pathLength: number };
  viewport: { once: boolean; margin: string };
  transition: { duration: number; delay: number; ease: "easeInOut" };
};

function DiagramBody({ spec, draw }: { spec: DiagramSpec; draw: Draw }) {
  switch (spec.type) {
    case "rings":
      return <Rings spec={spec} draw={draw} />;
    case "lines":
      return <Lines spec={spec} draw={draw} />;
    case "map":
      return <Map spec={spec} draw={draw} />;
    case "flow":
      return <Flow spec={spec} draw={draw} />;
    case "fillblanks":
      return <FillBlanks spec={spec} />;
    case "tiers":
      return <Tiers spec={spec} />;
    case "waterfall":
      return <StaticWaterfall />;
    case "donut":
      return <Donut spec={spec} />;
    case "ladder":
      return <Ladder spec={spec} />;
    case "loop":
      return <Loop spec={spec} draw={draw} />;
    case "matrix":
      return <Matrix spec={spec} />;
    case "rows":
      return <Rows spec={spec} />;
    default:
      return null;
  }
}

// ── Rings: concentric, outermost = first filter ──
function Rings({
  spec,
  draw,
}: {
  spec: Extract<DiagramSpec, { type: "rings" }>;
  draw: Draw;
}) {
  const n = spec.rings.length;
  return (
    <div className="flex flex-col items-center gap-6 md:flex-row md:justify-center">
      <svg viewBox="0 0 240 240" className="h-56 w-56">
        {spec.rings.map((_r, i) => {
          const radius = 100 - i * (80 / Math.max(n - 1, 1));
          const isInner = i === n - 1;
          return (
            <motion.circle
              key={i}
              cx={120}
              cy={120}
              r={radius}
              fill="none"
              stroke={isInner ? ACCENT : LINE}
              strokeWidth={isInner ? 2.5 : 2}
              {...draw(0.15 * i)}
            />
          );
        })}
        <circle cx={120} cy={120} r={4} fill={INK} />
      </svg>
      <ol className="space-y-2">
        {spec.rings.map((r, i) => (
          <li key={i} className="flex items-center gap-3 text-[13px] text-ink-soft">
            <span className="tnum flex h-5 w-5 items-center justify-center rounded-full bg-accent-soft text-[11px] font-medium text-accent">
              {i + 1}
            </span>
            {r}
          </li>
        ))}
      </ol>
    </div>
  );
}

// ── Lines: two 12-month series ──
function Lines({
  spec,
  draw,
}: {
  spec: Extract<DiagramSpec, { type: "lines" }>;
  draw: Draw;
}) {
  const W = 520;
  const H = 200;
  const pad = 36;
  const all = spec.series.flatMap((s) => s.points);
  const max = Math.max(...all);
  const min = Math.min(...all, 0);
  const span = max - min || 1;
  const n = spec.series[0].points.length;
  const x = (i: number) => pad + (i / (n - 1)) * (W - pad * 2);
  const y = (v: number) => H - pad - ((v - min) / span) * (H - pad * 2);
  const colors = [INK, ACCENT];

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke={LINE} strokeWidth="1" />
        {spec.series.map((s, si) => {
          const d = s.points.map((p, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(p)}`).join(" ");
          return (
            <motion.path
              key={si}
              d={d}
              fill="none"
              stroke={colors[si % 2]}
              strokeWidth="2"
              {...draw(0.2 * si)}
            />
          );
        })}
        <text x={W - pad} y={H - 12} textAnchor="end" fontSize="11" fill={FAINT}>
          12 months →
        </text>
      </svg>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
        {spec.series.map((s, si) => (
          <span key={si} className="inline-flex items-center gap-2 text-[12px] text-ink-soft">
            <span className="h-0.5 w-5" style={{ background: colors[si % 2] }} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Map: simplified India with cluster dots + CSS-only hover tooltips ──
function Map({
  spec,
  draw,
}: {
  spec: Extract<DiagramSpec, { type: "map" }>;
  draw: Draw;
}) {
  // A very simplified India silhouette in a 0–100 viewBox. Dots use the same
  // coordinate space; the data's `x`/`y` are 0–100 percentages.
  return (
    <div className="relative mx-auto max-w-[420px]">
      <svg viewBox="0 0 100 100" className="w-full">
        <motion.path
          d="M50 8 C56 10 60 14 59 20 C64 22 68 27 66 33 C70 36 72 42 68 46 C70 52 68 58 62 60 C62 68 58 76 52 82 C50 88 48 92 46 96 C44 92 44 88 42 82 C36 76 32 68 32 60 C26 58 24 52 26 46 C22 42 24 36 28 33 C26 27 30 22 35 20 C34 14 38 10 44 8 Z"
          fill="none"
          stroke={LINE}
          strokeWidth="1.5"
          {...draw(0)}
        />
        {spec.dots.map((d, i) => (
          <g key={i}>
            <circle cx={d.x} cy={d.y} r="5" fill={ACCENT} opacity="0.15" />
            <circle cx={d.x} cy={d.y} r="2.4" fill={ACCENT} />
          </g>
        ))}
      </svg>
      {/* CSS-only hover tooltips (no click state, per §8) */}
      <div className="pointer-events-none absolute inset-0">
        {spec.dots.map((d, i) => (
          <div
            key={i}
            className="group absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${d.x}%`, top: `${d.y}%` }}
          >
            <div className="mb-1.5 whitespace-nowrap rounded-sm bg-ink px-2 py-1 text-[11px] font-medium text-card opacity-0 transition-opacity duration-150 group-hover:opacity-100">
              {d.name}
              <span className="ml-1 font-normal text-ink-faint">{d.note}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-ink-faint">Hover a cluster</p>
    </div>
  );
}

// ── Flow: horizontal steps with gate diamonds ──
function Flow({
  spec,
  draw,
}: {
  spec: Extract<DiagramSpec, { type: "flow" }>;
  draw: Draw;
}) {
  const n = spec.steps.length;
  const W = 640;
  const stepW = W / n;
  return (
    <div>
      <svg viewBox={`0 0 ${W} 90`} className="w-full">
        {spec.steps.map((s, i) => {
          const cx = stepW * i + stepW / 2;
          return (
            <g key={i}>
              {i > 0 && (
                <motion.line
                  x1={stepW * (i - 1) + stepW / 2 + 26}
                  y1={34}
                  x2={cx - 26}
                  y2={34}
                  stroke={LINE}
                  strokeWidth="2"
                  {...draw(0.15 * i)}
                />
              )}
              <motion.rect
                x={cx - 26}
                y={14}
                width={52}
                height={40}
                rx={4}
                fill="var(--color-card)"
                stroke={s.gate ? ACCENT : INK}
                strokeWidth="2"
                {...draw(0.15 * i)}
              />
              {s.gate && (
                <polygon
                  points={`${cx + 34},34 ${cx + 44},40 ${cx + 34},46 ${cx + 24},40`}
                  fill={ACCENT}
                />
              )}
            </g>
          );
        })}
      </svg>
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
        {spec.steps.map((s, i) => (
          <div key={i}>
            <p className="text-[13px] font-medium text-ink">{s.label}</p>
            {s.gate && <p className="mt-1 text-[11px] leading-4 text-ink-faint">Gate: {s.gate}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Fill-blanks: positioning frame + filled example ──
function FillBlanks({ spec }: { spec: Extract<DiagramSpec, { type: "fillblanks" }> }) {
  const frame = spec.frame.replace(/\[([^\]]+)\]/g, "▢$1");
  return (
    <div className="space-y-5">
      <p className="font-display text-lg leading-8 text-ink-soft">
        {frame.split(/(▢[^\s]+)/).map((part, i) =>
          part.startsWith("▢") ? (
            <span key={i} className="rounded-sm bg-accent-soft px-1 font-mono text-[15px] text-accent">
              {part.replace("▢", "")}
            </span>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
      </p>
      <div className="border-l-2 border-ink pl-5">
        <p className="mb-1.5 text-[11px] uppercase tracking-[0.1em] text-ink-faint">Filled example</p>
        <p className="font-display text-lg leading-7 text-ink">{spec.example}</p>
      </div>
    </div>
  );
}

// ── Tiers: stacked horizontal tiers ──
function Tiers({ spec }: { spec: Extract<DiagramSpec, { type: "tiers" }> }) {
  return (
    <div className="space-y-3">
      {spec.tiers.map((t, i) => (
        <div
          key={i}
          className="flex items-center gap-4 border border-line bg-bg p-4"
          style={{ borderLeftWidth: 4, borderLeftColor: ACCENT }}
        >
          <span className="tnum font-display text-xl font-medium" style={{ color: ACCENT }}>
            {i + 1}
          </span>
          <div>
            <p className="text-sm font-medium text-ink">{t.label}</p>
            <p className="mt-0.5 text-[13px] text-ink-soft">{t.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Static waterfall: the calculator's chart with default values ──
function StaticWaterfall() {
  const m = computeModel(DEFAULT_INPUTS);
  return (
    <div>
      <WaterfallBar
        model={m}
        aov={DEFAULT_INPUTS.aov}
        cac={DEFAULT_INPUTS.cac}
        fulfilment={DEFAULT_INPUTS.fulfilment}
      />
      <p className="tnum mt-4 text-[12px] text-ink-faint">
        Shown at the default inputs ({inr(DEFAULT_INPUTS.aov)} AOV,{" "}
        {DEFAULT_INPUTS.grossMargin}% margin, {inr(DEFAULT_INPUTS.cac)} CAC). This is
        exactly what the live calculator computes.
      </p>
    </div>
  );
}

// ── Donut: 3 slices with a marker line for max-safe-CAC ──
function Donut({ spec }: { spec: Extract<DiagramSpec, { type: "donut" }> }) {
  const total = spec.slices.reduce((a, s) => a + s.value, 0);
  const R = 80;
  const C = 2 * Math.PI * R;
  const markerAngle = (spec.markerValue / total) * 360;
  const mx = 100 + R * Math.cos(((markerAngle - 90) * Math.PI) / 180);
  const my = 100 + R * Math.sin(((markerAngle - 90) * Math.PI) / 180);
  let offset = 0;
  const segs = spec.slices.map((s) => {
    const len = (s.value / total) * C;
    const seg = { ...s, dashoffset: offset, len };
    offset -= len;
    return seg;
  });
  return (
    <div className="flex flex-col items-center gap-6 md:flex-row md:justify-center">
      <svg viewBox="0 0 200 200" className="h-48 w-48">
        {segs.map((s, i) => (
          <circle
            key={i}
            cx={100}
            cy={100}
            r={R}
            fill="none"
            stroke={s.color}
            strokeWidth="26"
            strokeDasharray={`${s.len} ${C - s.len}`}
            strokeDashoffset={s.dashoffset}
            transform="rotate(-90 100 100)"
          />
        ))}
        <line x1={100} y1={100} x2={mx} y2={my} stroke={INK} strokeWidth="2" strokeDasharray="4 3" />
        <circle cx={mx} cy={my} r="4" fill={INK} />
      </svg>
      <div className="space-y-2.5">
        {spec.slices.map((s, i) => (
          <div key={i} className="flex items-center gap-2.5 text-[13px] text-ink-soft">
            <span className="h-3 w-3" style={{ background: s.color }} />
            {s.label}
            <span className="tnum text-ink-faint">₹{s.value}</span>
          </div>
        ))}
        <div className="flex items-center gap-2.5 border-t border-line pt-2.5 text-[13px] text-ink">
          <span className="h-3 w-3 rounded-full border-2 border-ink" />
          {spec.markerLabel}
        </div>
      </div>
    </div>
  );
}

// ── Ladder: vertical rungs, bottom marked "start here" ──
function Ladder({ spec }: { spec: Extract<DiagramSpec, { type: "ladder" }> }) {
  const display = [...spec.rungs].reverse(); // rungs listed bottom → top
  return (
    <div className="mx-auto max-w-[440px]">
      {display.map((r, i) => (
        <div key={i} className="relative">
          <div
            className={`flex items-center gap-4 p-4 ${
              r.start ? "border-l-4 border-accent bg-accent-soft" : "border-l-4 border-line bg-card"
            }`}
          >
            <span
              className="tnum font-display text-lg font-medium"
              style={{ color: r.start ? ACCENT : INK }}
            >
              {spec.rungs.length - i}
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-ink">{r.label}</p>
              <p className="text-[12px] text-ink-faint">{r.sub}</p>
            </div>
            {r.start && (
              <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-card">
                Start here
              </span>
            )}
          </div>
          {i < display.length - 1 && <div className="h-4 border-l-2 border-line" />}
        </div>
      ))}
    </div>
  );
}

// ── Loop: circular step diagram ──
function Loop({
  spec,
  draw,
}: {
  spec: Extract<DiagramSpec, { type: "loop" }>;
  draw: Draw;
}) {
  const n = spec.steps.length;
  const cx = 110;
  const cy = 110;
  const R = 84;
  return (
    <div className="flex flex-col items-center gap-6 md:flex-row md:justify-center">
      <svg viewBox="0 0 220 220" className="h-56 w-56">
        <motion.circle
          cx={cx}
          cy={cy}
          r={R}
          fill="none"
          stroke={LINE}
          strokeWidth="2"
          strokeDasharray="8 6"
          {...draw(0)}
        />
        {spec.steps.map((_s, i) => {
          const ang = (i / n) * 2 * Math.PI - Math.PI / 2;
          const x = cx + R * Math.cos(ang);
          const y = cy + R * Math.sin(ang);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="18" fill="var(--color-card)" stroke={i === 0 ? ACCENT : INK} strokeWidth="2" />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="13" fill={i === 0 ? ACCENT : INK} fontWeight="500">
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="space-y-2">
        {spec.steps.map((s, i) => (
          <li key={i} className="flex items-center gap-3 text-[13px] text-ink-soft">
            <span
              className="tnum flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-medium"
              style={{
                background: i === 0 ? ACCENT : "var(--color-accent-soft)",
                color: i === 0 ? "var(--color-card)" : "var(--color-accent)",
              }}
            >
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

// ── Matrix: 2×2 quadrants with example cards ──
function Matrix({ spec }: { spec: Extract<DiagramSpec, { type: "matrix" }> }) {
  // Quadrants array order: TL, BL, TR, BR → display grid TL TR / BL BR
  const [tl, bl, tr, br] = spec.quadrants;
  const cells = [tl, tr, bl, br];
  return (
    <div>
      <div className="grid grid-cols-2 gap-px border border-line bg-line">
        {cells.map((q, i) => (
          <div key={i} className="bg-card p-5">
            <p
              className="font-display text-lg font-medium"
              style={{ color: q.label.toLowerCase().includes("automate") ? ACCENT : INK }}
            >
              {q.label}
            </p>
            <p className="mt-0.5 text-[12px] uppercase tracking-[0.08em] text-ink-faint">{q.verdict}</p>
            <p className="mt-3 text-[13px] leading-5 text-ink-soft">{q.example}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-[11px] text-ink-faint">
        <span>↕ {spec.yLabel}</span>
        <span>↔ {spec.xLabel}</span>
      </div>
    </div>
  );
}

// ── Rows: short rows each with a payback tag ──
function Rows({ spec }: { spec: Extract<DiagramSpec, { type: "rows" }> }) {
  return (
    <div className="divide-y divide-line border border-line">
      {spec.rows.map((r, i) => (
        <div key={i} className="flex items-center gap-4 p-4">
          <span className="tnum font-display text-base font-medium text-ink">{i + 1}</span>
          <p className="flex-1 text-sm text-ink-soft">{r.label}</p>
          <span className="tnum whitespace-nowrap rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent">
            {r.tag}
          </span>
        </div>
      ))}
    </div>
  );
}
