import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Card that expands inline when its toggle is clicked (§3: case studies and
 * tools use this instead of detail routes). AnimatePresence height-animates
 * the detail panel.
 */
export function ExpandableCard({
  summary,
  detail,
  toggleLabel = "Read the full story",
  className = "border border-line bg-card",
}: {
  summary: ReactNode;
  detail: ReactNode;
  toggleLabel?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div
      className={`${className} transition-all duration-200 ${
        open ? "border-ink shadow-sm" : "hover:-translate-y-0.5 hover:border-ink"
      }`}
    >
      <div className="p-6">{summary}</div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-line"
          >
            <div className="p-6">{detail}</div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between border-t border-line px-6 py-4 text-left text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
        aria-expanded={open}
      >
        <span>{open ? "Collapse" : toggleLabel}</span>
        <span className="tnum">{open ? "-" : "+"}</span>
      </button>
    </div>
  );
}
