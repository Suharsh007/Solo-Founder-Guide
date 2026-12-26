import { Link } from "react-router-dom";
import { PageShell } from "../components/layout/PageShell";
import { ProfitCalculator } from "../components/calculator/ProfitCalculator";
import { Folio, Hairline } from "../components/ui/Folio";
import { Reveal } from "../components/ui/Reveal";

export function Calculator() {
  return (
    <PageShell>
      <section className="pb-24 pt-20">
        <Folio label="Section 01 - Calculator" />
        <Reveal>
          <h1 className="font-display text-4xl font-medium leading-tight text-ink md:text-5xl">
            Run the numbers before you spend a rupee.
          </h1>
          <p className="mt-5 max-w-[720px] text-ink-soft">
            Drag the sliders to your numbers. Everything recomputes in your
            browser - no account, no backend, nothing stored. Defaults are
            intentionally a loss, so you can see exactly what moves the needle.
          </p>
        </Reveal>

        <div className="mt-14">
          <ProfitCalculator variant="full" />
        </div>

        <Hairline className="my-16" />

        <Reveal>
          <p className="max-w-[720px] text-sm leading-7 text-ink-faint">
            <span className="font-medium text-ink-soft">Method.</span> Cost of
            goods = AOV × (1 − gross margin). Expected returns = (COGS +
            fulfilment + ₹40 reverse logistics) × return rate. Max safe CAC =
            70% of the contribution left after product + fulfilment. All math
            is the pure function behind this page - the same one the{" "}
            <Link to="/topics/economics" className="text-accent underline underline-offset-2">
              Economics hub
            </Link>{" "}
            walks through by hand.
          </p>
        </Reveal>
      </section>
    </PageShell>
  );
}
