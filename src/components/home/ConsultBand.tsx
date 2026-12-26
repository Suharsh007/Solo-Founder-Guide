import { config } from "../../config";
import { Reveal } from "../ui/Reveal";

// §6.7 - white card with hairlines above/below. Editorial CTA, no form.
export function ConsultBand() {
  return (
    <Reveal>
      <div className="border-y border-line bg-card">
        <div className="mx-auto max-w-[1200px] flex flex-col gap-6 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-8 md:py-10">
          <div className="max-w-[560px]">
            <h2 className="font-display text-3xl font-medium leading-tight text-ink md:text-[38px]">
              Stuck on a specific decision?
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-ink-soft">
              Sourcing numbers that don't add up. Ad math that's quietly
              bleeding. Pricing that's leaving money on the table. Get a
              45-minute decision walkthrough.
            </p>
          </div>
          <a
            href={config.topmateUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-medium text-card transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
          >
            {config.consultButtonLabel}
          </a>
        </div>
      </div>
    </Reveal>
  );
}
