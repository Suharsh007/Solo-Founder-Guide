import { useState } from "react";
import { PageShell } from "../components/layout/PageShell";
import { Folio, Hairline } from "../components/ui/Folio";
import { Reveal } from "../components/ui/Reveal";
import { ExpandableCard } from "../components/ui/ExpandableCard";
import { TOOLS, CATEGORIES, type Tool } from "../data/tools";

// §9.3 - filter tabs + 12 expandable tool cards. Each expands inline
// (verdict, soloFit, whenToUse, whenToSkip, alternatives).

export function Tools() {
  const [filter, setFilter] = useState<string>("All");
  const active = filter === "All" ? TOOLS : TOOLS.filter((t) => t.category === filter);

  return (
    <PageShell>
      <section className="pb-24 pt-20">
        <Folio label="The shelf" />
        <Reveal>
          <h1 className="font-display text-4xl font-medium leading-tight text-ink md:text-5xl">
            The tools a one-person brand actually runs on.
          </h1>
          <p className="mt-6 max-w-[720px] text-ink-soft">
            Twelve picks, with a verdict - not the brochure. Filter by
            category, then expand to see when to use it, when to skip it,
            and the alternatives.
          </p>
        </Reveal>

        {/* Filter tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          <FilterTab label="All" active={filter === "All"} onClick={() => setFilter("All")} />
          {CATEGORIES.map((c) => (
            <FilterTab
              key={c}
              label={`${c} (${TOOLS.filter((t) => t.category === c).length})`}
              active={filter === c}
              onClick={() => setFilter(c)}
            />
          ))}
        </div>

        {/* Tool cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {active.map((t, i) => (
            <Reveal key={t.slug} delay={i * 0.04}>
              <ToolCard tool={t} />
            </Reveal>
          ))}
        </div>

        {active.length === 0 && (
          <p className="mt-12 text-sm text-ink-faint">No tools in this category yet.</p>
        )}

        <p className="mt-10 text-[12px] leading-5 text-ink-faint">
          Prices are indicative; check vendor sites for current rates.
        </p>
      </section>
    </PageShell>
  );
}

function FilterTab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`tnum rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
        active
          ? "border-accent bg-accent-soft text-accent"
          : "border-line text-ink-soft hover:border-ink"
      }`}
    >
      {label}
    </button>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <ExpandableCard
      className="overflow-hidden"
      toggleLabel="Details"
      summary={
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.1em] text-ink-faint">
              {tool.category}
            </span>
            <span className="tnum text-xs text-ink-faint">{tool.price}</span>
          </div>
          <p className="mt-3 font-display text-lg font-medium text-ink">
            {tool.name}
          </p>
          <p className="mt-2 text-sm leading-6 text-ink-soft">{tool.verdict}</p>
        </div>
      }
      detail={
        <div className="space-y-6">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.1em] text-ink-faint">
              Solo-founder fit
            </p>
            <p className="text-[15px] leading-7 text-ink-soft">{tool.soloFit}</p>
          </div>
          <Hairline />
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs uppercase tracking-[0.1em] text-ink-faint">
                When to use it
              </p>
              <p className="text-[14px] leading-6 text-ink-soft">{tool.whenToUse}</p>
            </div>
            <div>
              <p className="mb-1.5 text-xs uppercase tracking-[0.1em] text-ink-faint">
                When to skip it
              </p>
              <p className="text-[14px] leading-6 text-ink-soft">{tool.whenToSkip}</p>
            </div>
          </div>
          {tool.alternatives.length > 0 && (
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.1em] text-ink-faint">
                Alternatives
              </p>
              <ul className="space-y-2">
                {tool.alternatives.map((a, i) => (
                  <li key={i} className="text-[14px] leading-6 text-ink-soft">
                    <span className="font-medium text-ink">{a.name}:</span> {a.why}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      }
    />
  );
}
