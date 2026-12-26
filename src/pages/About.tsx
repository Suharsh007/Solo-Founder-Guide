import { PageShell } from "../components/layout/PageShell";
import { config } from "../config";

export function About() {
  return (
    <PageShell prose>
      <section className="pb-24 pt-20">
        <p className="mb-5 text-xs uppercase tracking-[0.1em] text-ink-faint">
          Section - About
        </p>
        <h1 className="font-display text-4xl font-medium leading-tight text-ink md:text-5xl">
          What this project is, and why it exists.
        </h1>
        <p className="mt-6 text-ink-soft">
          <span className="font-medium text-ink">{config.siteName}</span> is a
          knowledge platform for running a one-person direct-to-consumer
          business in India. It is not a course, not a SaaS tool, and not a
          blog dump. Every page exists so a solo founder can make a better
          business decision today - the numbers, the sourcing playbook, the
          automation, without the VC deck.
        </p>
        <p className="mt-5 text-ink-soft">
          Editorial standards: numbers over vibes. Opinions stated, not
          hedged. Indian context always - ₹ figures in Indian grouping, real
          cost ranges, real tools.
        </p>
        <p className="mt-8 text-sm text-ink-faint">
          Built as a solo project · by {config.author}
        </p>
      </section>
    </PageShell>
  );
}
