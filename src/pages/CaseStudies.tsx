import { Link } from "react-router-dom";
import { PageShell } from "../components/layout/PageShell";
import { Folio, Hairline } from "../components/ui/Folio";
import { Reveal } from "../components/ui/Reveal";
import { StatBand } from "../components/ui/StatBand";
import { ExpandableCard } from "../components/ui/ExpandableCard";
import { PullQuote } from "../components/ui/PullQuote";
import { ProductSilhouette } from "../components/home/ProductSilhouette";
import { CASE_STUDIES } from "../data/caseStudies";

// §9.2 - 3 field notes on one page, each expandable inline.
// NOT individual routes - keep it to 11 routes per §3.

export function CaseStudies() {
  return (
    <PageShell prose>
      <section className="pb-24 pt-20">
        <Folio label="Field notes" />
        <Reveal>
          <h1 className="font-display text-4xl font-medium leading-tight text-ink md:text-5xl">
            Three solo founders, in their own numbers.
          </h1>
          <p className="mt-6 text-ink-soft">
            Anonymized archetypes - based on real founders, details changed.
            Each stat band is what people screenshot. Each story is what
            happens between the numbers.
          </p>
        </Reveal>

        <div className="mt-14 space-y-6">
          {CASE_STUDIES.map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 0.08}>
              <StudyCard study={cs} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <Hairline />
          <Reveal>
            <p className="mt-10 max-w-[560px] text-sm leading-7 text-ink-faint">
              These are composites - every number maps to a real founder's
              experience, but the details are changed. If the math in your own
              calculator looks different, that's the point.{" "}
              <Link to="/calculator" className="text-accent underline underline-offset-2">
                Model your own numbers →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

function StudyCard({ study }: { study: (typeof CASE_STUDIES)[number] }) {
  return (
    <ExpandableCard
      className="overflow-hidden"
      toggleLabel="Read the story"
      summary={
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.1em] text-ink-faint">
              Field note
            </span>
            <span className="tnum text-xs text-ink-faint">{study.city}</span>
          </div>
          <div className="mt-4 flex gap-5">
            <ProductSilhouette kind={study.illustration} />
            <div className="flex-1">
              <span className="text-xs uppercase tracking-[0.1em] text-ink-faint">
                {study.category}
              </span>
              <p className="mt-2 font-display text-xl font-medium text-ink">
                {study.title}
              </p>
              <p className="tnum mt-1 text-sm text-ink-soft">{study.heroStat}</p>
            </div>
          </div>
          <StatBand stats={study.statBand} />
        </div>
      }
      detail={
        <div className="space-y-8">
          {study.chapters.map((ch) => (
            <div key={ch.heading}>
              <h3 className="font-display text-lg font-medium text-ink">
                {ch.heading}
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-ink-soft">{ch.body}</p>
              {ch.quote && <PullQuote>{ch.quote}</PullQuote>}
            </div>
          ))}

          <div>
            <Hairline />
            <p className="mt-6 mb-4 text-xs uppercase tracking-[0.1em] text-ink-faint">
              Steal this part
            </p>
            <ul className="space-y-3">
              {study.takeaways.map((t, i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-7 text-ink-soft">
                  <span className="text-accent">-</span>
                  {t}
                </li>
              ))}
            </ul>
            <Link
              to="/calculator"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
            >
              Model your own numbers →
            </Link>
          </div>
        </div>
      }
    />
  );
}
