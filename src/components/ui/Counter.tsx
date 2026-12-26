import { useEffect, useRef, useState } from "react";
import { useReducedMotion, useInView } from "framer-motion";

/**
 * Animated number.
 * - First viewport entry: count up from 0 over 900ms.
 * - Subsequent value changes: spring-tween from the last shown value over 300ms.
 * - reduced motion: render the final value instantly.
 * Renders Indian digit grouping when `currency` is true (₹1,23,450).
 */
export function Counter({
  value,
  currency = false,
  sign = false,
  className = "text-ink",
}: {
  value: number;
  currency?: boolean;
  sign?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-48px" });
  const [display, setDisplay] = useState(0);
  const lastShown = useRef(0);
  const started = useRef(false);

  useEffect(() => {
    const target = Math.round(value);
    if (reduced || !inView) {
      setDisplay(inView ? target : 0);
      lastShown.current = target;
      return;
    }
    const from = started.current ? lastShown.current : 0;
    const dur = started.current ? 300 : 900;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = Math.round(from + (target - from) * eased);
      setDisplay(cur);
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        started.current = true;
        lastShown.current = target;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, inView, reduced]);

  const rounded = Math.round(display);
  const neg = rounded < 0 ? "−" : "";
  const plus = sign && rounded > 0 ? "+" : "";
  const text = currency
    ? neg + "₹" + Math.abs(rounded).toLocaleString("en-IN")
    : neg + Math.abs(rounded).toLocaleString("en-IN");

  return (
    <span ref={ref} className={`tnum ${className}`}>
      {plus}
      {text}
    </span>
  );
}
