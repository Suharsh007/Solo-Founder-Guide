import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

// §6.2 - the site's map: 6 nodes, each a hairline circle with a 2-word label,
// connected by a line that draws in on scroll. Clicking a node jumps to that
// hub. Horizontal on desktop, vertical on mobile.

const NODES = [
  { label: "Pick product", to: "/topics/product" },
  { label: "Source it", to: "/topics/sourcing" },
  { label: "Brand it", to: "/topics/branding" },
  { label: "Do the math", to: "/topics/economics" },
  { label: "Get customers", to: "/topics/marketing" },
  { label: "Automate", to: "/topics/automation" },
];

export function JourneyDiagram() {
  return (
    <div>
      <div className="hidden md:block">
        <HorizontalJourney />
      </div>
      <div className="md:hidden">
        <VerticalJourney />
      </div>
    </div>
  );
}

function HorizontalJourney() {
  const reduced = useReducedMotion();
  const n = NODES.length;
  const W = 1200;
  const H = 150;
  const y = 62;
  const step = W / n;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="The journey: product to automation">
      {NODES.slice(0, -1).map((_, i) => (
        <motion.line
          key={i}
          x1={step * i + step / 2}
          y1={y}
          x2={step * (i + 1) + step / 2}
          y2={y}
          stroke="var(--color-line)"
          strokeWidth="2"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={reduced ? undefined : { pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 * i, ease: "easeInOut" }}
        />
      ))}
      {NODES.map((node, i) => {
        const cx = step * i + step / 2;
        return (
          <Link key={i} to={node.to} className="group block" aria-label={node.label}>
            <motion.circle
              cx={cx}
              cy={y}
              r={26}
              fill="var(--color-card)"
              stroke="var(--color-line)"
              strokeWidth="2"
              initial={reduced ? false : { opacity: 0, scale: 0.6 }}
              whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + 0.1 * i }}
              className="transition-[stroke] duration-200 group-hover:stroke-accent"
            />
            <text
              x={cx}
              y={y + 52}
              textAnchor="middle"
              fontSize="14"
              fontFamily="Inter, sans-serif"
              fill="var(--color-ink-soft)"
              className="transition-colors duration-200 group-hover:fill-accent"
            >
              {node.label}
            </text>
          </Link>
        );
      })}
    </svg>
  );
}

function VerticalJourney() {
  const reduced = useReducedMotion();
  const n = NODES.length;
  const W = 320;
  const step = 88;
  const H = step * n;
  const cx = 40;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[320px]" role="img" aria-label="The journey: product to automation">
      {NODES.slice(0, -1).map((_, i) => (
        <motion.line
          key={i}
          x1={cx}
          y1={i * step + 26}
          x2={cx}
          y2={(i + 1) * step + 26}
          stroke="var(--color-line)"
          strokeWidth="2"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={reduced ? undefined : { pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 * i }}
        />
      ))}
      {NODES.map((node, i) => {
        const cy = i * step + 26;
        return (
          <Link key={i} to={node.to} className="group block" aria-label={node.label}>
            <motion.circle
              cx={cx}
              cy={cy}
              r={24}
              fill="var(--color-card)"
              stroke="var(--color-line)"
              strokeWidth="2"
              initial={reduced ? false : { opacity: 0, scale: 0.6 }}
              whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.25 + 0.08 * i }}
              className="transition-[stroke] duration-200 group-hover:stroke-accent"
            />
            <text
              x={cx + 52}
              y={cy + 5}
              fontSize="15"
              fontFamily="Inter, sans-serif"
              fill="var(--color-ink-soft)"
              className="transition-colors duration-200 group-hover:fill-accent"
            >
              {node.label}
            </text>
          </Link>
        );
      })}
    </svg>
  );
}
