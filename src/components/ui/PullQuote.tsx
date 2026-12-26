import { Reveal } from "./Reveal";

/** §2.2 - oversized accent Fraunces quote, editorial treatment. */
export function PullQuote({ children, className = "" }: { children: string; className?: string }) {
  return (
    <Reveal className={className}>
      <blockquote className="border-l-2 border-accent py-2 pl-6 font-display text-2xl font-medium leading-snug text-ink md:text-[28px]">
        {children}
      </blockquote>
    </Reveal>
  );
}
