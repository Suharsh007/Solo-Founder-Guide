import { useRef, useState, useEffect, type ReactNode } from "react";

/**
 * §2.4 - horizontal snap carousel with arrow buttons and a thin progress
 * line that fills as the user scrolls. Native scroll-snap; no virtualization.
 * Cards are expected to be ~320px wide on mobile (1.2-card peek) and larger
 * on desktop.
 */
export function Carousel({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canL, setCanL] = useState(false);
  const [canR, setCanR] = useState(true);

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    setProgress(p);
    setCanL(el.scrollLeft > 8);
    setCanR(el.scrollLeft < max - 8);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const amount = (card?.offsetWidth ?? 360) + 16; // gap
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={update}
        className="flex gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {Array.isArray(children) ? (
          children.map((child, i) => (
            <div
              key={i}
              className="shrink-0 snap-start"
              style={{ width: "min(340px, 72vw)" }}
            >
              {child}
            </div>
          ))
        ) : (
          <div className="shrink-0 snap-start">{children}</div>
        )}
      </div>

      {/* Progress line */}
      <div className="mt-2 flex items-center gap-3">
        <div className="h-px flex-1 bg-line">
          <div
            className="h-full bg-accent transition-[width] duration-150 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canL}
            aria-label="Previous"
            className="flex h-8 w-8 items-center justify-center border border-line text-ink-soft transition-all hover:border-ink hover:text-ink disabled:opacity-30"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canR}
            aria-label="Next"
            className="flex h-8 w-8 items-center justify-center border border-line text-ink-soft transition-all hover:border-ink hover:text-ink disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
