import { Reveal } from "./Reveal";

/** §8 / §9.2 - a row of 4 hairline stat cells (the part people screenshot). */
export function StatBand({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <Reveal>
      <div className="grid grid-cols-2 border border-line bg-card md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={i}
            className={`px-5 py-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${
              i >= 2 ? "border-t border-line md:border-t-0" : ""
            } ${i > 0 && i % 2 === 0 ? "md:border-l md:border-line" : ""}`}
          >
            <p className="font-display text-2xl font-medium text-ink tnum">{s.value}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.1em] text-ink-faint">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
