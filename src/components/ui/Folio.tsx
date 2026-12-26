import { inr } from "../../lib/format";
import { Reveal } from "./Reveal";

/** §2.2 - uppercase section label with letter spacing. Optional folio number. */
export function Folio({ label, number }: { label: string; number?: string }) {
  return (
    <Reveal>
      <p className="mb-5 text-xs uppercase tracking-[0.1em] text-ink-faint">
        {number ? `${number} - ` : ""}
        {label}
      </p>
    </Reveal>
  );
}

export function Hairline({ className = "" }: { className?: string }) {
  return <div className={`h-px w-full bg-line ${className}`} />;
}

export { inr };
