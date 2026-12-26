import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { PHASES } from "../../data/timeline";

// §6.6 / §9.4 - 4 phase blocks connected by a line that draws in on scroll.
// Clicking a phase expands it (accordion, one open at a time) showing its
// top 3 milestones.

export function HomeTimeline() {
  const [open, setOpen] = useState<string | null>(null);
  const reduced = useReducedMotion();

  return (
    <div className="relative grid gap-6 md:grid-cols-4 md:gap-0">
      {/* The connecting line (desktop) */}
      <div className="pointer-events-none absolute inset-x-0 top-[1.5rem] hidden h-px bg-line md:block">
        <motion.div
          className="h-px origin-left bg-ink"
          initial={reduced ? false : { scaleX: 0 }}
          whileInView={reduced ? undefined : { scaleX: 1 }}
          viewport={{ once: true, margin: "-64px" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>

      {PHASES.map((p, i) => {
        const isOpen = open === p.id;
        return (
          <div key={p.id} className="relative md:border-r md:border-line md:last:border-r-0">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : p.id)}
              className="group relative block w-full text-left"
              aria-expanded={isOpen}
            >
              <span
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 bg-card font-display text-lg font-medium transition-all duration-200 ${
                  isOpen ? "border-accent text-accent" : "border-line text-ink-soft group-hover:border-ink"
                }`}
              >
                {i + 1}
              </span>
              <span className="mt-4 block text-xs uppercase tracking-[0.1em] text-ink-faint">
                {p.days}
              </span>
              <span
                className={`mt-1 block font-display text-2xl font-medium transition-colors ${
                  isOpen ? "text-accent" : "text-ink"
                }`}
              >
                {p.theme}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key={p.id}
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <ul className="mt-4 space-y-2.5 md:pr-4">
                    {p.milestones.slice(0, 3).map((m, j) =>
                      m.to ? (
                        <li key={j}>
                          <Link
                            to={m.to}
                            className="block text-sm leading-5 text-ink-soft transition-colors hover:text-accent"
                          >
                            {m.text}
                            <span className="tnum ml-1 text-xs text-ink-faint">→</span>
                          </Link>
                        </li>
                      ) : (
                        <li key={j} className="text-sm leading-5 text-ink-soft">
                          {m.text}
                        </li>
                      ),
                    )}
                  </ul>
                  <p className="tnum mt-4 border-l-2 border-accent pl-3 text-xs leading-5 text-ink-faint">
                    {p.exit}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
