import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { PageShell } from "../components/layout/PageShell";
import { Folio, Hairline } from "../components/ui/Folio";
import { Reveal } from "../components/ui/Reveal";
import { Carousel } from "../components/ui/Carousel";
import { ExpandableCard } from "../components/ui/ExpandableCard";
import { StatBand } from "../components/ui/StatBand";
import { ProfitCalculator } from "../components/calculator/ProfitCalculator";
import { JourneyDiagram } from "../components/home/JourneyDiagram";
import { ProductSilhouette } from "../components/home/ProductSilhouette";
import { HomeTimeline } from "../components/home/HomeTimeline";
import { ConsultBand } from "../components/home/ConsultBand";
import { CASE_STUDIES, type CaseStudy } from "../data/caseStudies";
import { TOOLS } from "../data/tools";

const CHIPS = [
  { label: "Product Discovery", to: "/topics/product" },
  { label: "Sourcing", to: "/topics/sourcing" },
  { label: "Branding", to: "/topics/branding" },
  { label: "Economics", to: "/topics/economics" },
  { label: "Marketing", to: "/topics/marketing" },
  { label: "Automation", to: "/topics/automation" },
];

export function Home() {
  const reduced = useReducedMotion();
  const words = ["Build", "a", "brand.", "Not", "a", "big", "team."];

  return (
    <PageShell>
      {/* 1 - Hero */}
      <section className="pt-24 pb-16 md:pt-40 md:pb-24">
        <Folio label="The Solo D2C Project" />
        <h1 className="font-display text-[44px] font-medium leading-[1.04] text-ink md:text-[64px]">
          {words.map((w, i) => (
            <span key={i} className="mr-2 inline-block">
              {reduced ? (
                w
              ) : (
                <motion.span
                  className="inline-block"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.15, ease: "easeOut" }}
                >
                  {w}
                </motion.span>
              )}
            </span>
          ))}
        </h1>
        <Reveal delay={0.3}>
          <p className="mt-6 max-w-[720px] text-lg leading-8 text-ink-soft">
            The complete playbook for running a direct-to-consumer business in
            India as one person - the product math, the sourcing playbook, and
            the automation that carries you.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {CHIPS.map((c) => (
              <Link
                key={c.to}
                to={c.to}
                className="rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft transition-all duration-200 hover:border-accent hover:bg-accent-soft hover:text-ink"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.5}>
          <Link
            to="/calculator"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent"
          >
            Run your profitability numbers
            <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </section>

      <Hairline />

      {/* 2 - The journey, visualized */}
      <section className="py-20 md:py-28">
        <Folio label="The journey, visualized" />
        <Reveal>
          <p className="mb-12 max-w-[560px] text-ink-soft">
            Six decisions, in order. Each one is a hub on this site - follow
            the line and you've mapped the whole project.
          </p>
          <JourneyDiagram />
        </Reveal>
      </section>

      <Hairline />

      {/* 3 - Calculator (compact) */}
      <section id="calculator" className="py-20 md:py-28">
        <Folio label="The profitability calculator" />
        <Reveal>
          <h2 className="font-display text-3xl font-medium text-ink md:text-4xl">
            The numbers that tell you whether it works.
          </h2>
          <p className="mt-4 max-w-[640px] text-ink-soft">
            Seven sliders, four outputs, and the per-order cost split. Defaults
            are a loss on purpose - drag them until the model turns green.
          </p>
        </Reveal>
        <div className="mt-12">
          <ProfitCalculator variant="compact" />
        </div>
        <Reveal>
          <Link
            to="/calculator"
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-80"
          >
            Open the full calculator
            <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </section>

      <Hairline />

      {/* 4 - Field notes */}
      <section className="py-20 md:py-28">
        <div className="flex items-end justify-between">
          <Folio label="Field notes" />
          <Reveal>
            <Link
              to="/case-studies"
              className="mb-5 text-sm font-medium text-accent transition-opacity hover:opacity-80"
            >
              All case studies →
            </Link>
          </Reveal>
        </div>
        <Carousel>
          {CASE_STUDIES.map((cs) => (
            <CaseCard key={cs.slug} cs={cs} />
          ))}
        </Carousel>
      </section>

      <Hairline />

      {/* 5 - The shelf */}
      <section className="py-20 md:py-28">
        <div className="flex items-end justify-between">
          <Folio label="The shelf" />
          <Reveal>
            <Link
              to="/tools"
              className="mb-5 text-sm font-medium text-accent transition-opacity hover:opacity-80"
            >
              Browse the full shelf →
            </Link>
          </Reveal>
        </div>
        <Reveal>
          <p className="mb-8 max-w-[560px] text-ink-soft">
            Curated tools a one-person brand actually runs on - with the
            verdict, not the brochure.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.slice(0, 6).map((t) => (
            <Reveal key={t.slug}>
              <Link
                to="/tools"
                className="group block h-full border border-line bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-ink"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.1em] text-ink-faint">
                    {t.category}
                  </span>
                  <span className="tnum text-xs text-ink-faint">{t.price}</span>
                </div>
                <p className="mt-3 font-display text-lg font-medium text-ink transition-colors group-hover:text-accent">
                  {t.name}
                </p>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{t.verdict}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Hairline />

      {/* 6 - The 90-day timeline */}
      <section className="py-20 md:py-28">
        <Folio label="The 90-day timeline" />
        <Reveal>
          <h2 className="font-display text-3xl font-medium text-ink md:text-4xl">
            Zero to first 100 orders, in four phases.
          </h2>
          <p className="mt-4 max-w-[560px] text-ink-soft">
            Tap a phase to see its first three milestones. You don't start a
            phase until the last one's exit criteria are met.
          </p>
        </Reveal>
        <div className="mt-12">
          <HomeTimeline />
        </div>
      </section>

      {/* 7 - Consulting CTA band */}
      <ConsultBand />
    </PageShell>
  );
}

function CaseCard({ cs }: { cs: CaseStudy }) {
  return (
    <ExpandableCard
      className="overflow-hidden"
      toggleLabel="Read the story"
      summary={
        <>
          <ProductSilhouette kind={cs.illustration} />
          <div className="p-5">
            <span className="text-xs uppercase tracking-[0.1em] text-ink-faint">
              {cs.category}
            </span>
            <p className="mt-2 font-display text-xl font-medium text-ink">
              {cs.title}
            </p>
            <p className="tnum mt-1 text-sm text-ink-soft">{cs.heroStat}</p>
          </div>
        </>
      }
      detail={
        <div className="space-y-5">
          <p className="text-sm leading-6 text-ink-soft">{cs.chapters[0].body}</p>
          <StatBand stats={cs.statBand} />
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.1em] text-ink-faint">
              Steal this part
            </p>
            <ul className="space-y-1.5 text-sm leading-6 text-ink-soft">
              {cs.takeaways.map((t, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-accent">-</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent"
          >
            Full field notes on the case studies page →
          </Link>
        </div>
      }
    />
  );
}
