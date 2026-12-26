import { Link } from "react-router-dom";
import { PageShell } from "../components/layout/PageShell";
import { ConsultBand } from "../components/home/ConsultBand";
import { config } from "../config";

export function Consult() {
  return (
    <PageShell>
      <section className="pb-24 pt-20">
        <div className="max-w-[720px] px-4 md:px-6">
          <p className="mb-5 text-xs uppercase tracking-[0.1em] text-ink-faint">
            Section - Consult
          </p>
          <h1 className="font-display text-4xl font-medium leading-tight text-ink md:text-5xl">
            The decisions that hurt the most are the ones you make alone.
          </h1>
          <p className="mt-6 text-ink-soft">
            A 45-minute walkthrough of the decision that's stuck - sourcing
            numbers that don't add up, ad math that's quietly bleeding, pricing
            that's leaving money on the table, or the kill/pivot call. Not
            generic mentorship.
          </p>

          <p className="mt-10 text-sm text-ink-faint">
            Not ready? Start with the{" "}
            <Link to="/calculator" className="text-accent underline underline-offset-2">
              calculator
            </Link>{" "}
            or one of the{" "}
            <Link to="/topics/sourcing" className="text-accent underline underline-offset-2">
              topic hubs
            </Link>
            .
          </p>
        </div>
      </section>

      <ConsultBand />
    </PageShell>
  );
}
