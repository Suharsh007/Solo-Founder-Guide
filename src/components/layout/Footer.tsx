import { Link } from "react-router-dom";
import { config } from "../../config";

const COLS = [
  {
    heading: "Topics",
    links: [
      { label: "Product", to: "/topics/product" },
      { label: "Sourcing", to: "/topics/sourcing" },
      { label: "Branding", to: "/topics/branding" },
      { label: "Economics", to: "/topics/economics" },
      { label: "Marketing", to: "/topics/marketing" },
      { label: "Automation", to: "/topics/automation" },
    ],
  },
  {
    heading: "Tools",
    links: [
      { label: "Calculator", to: "/calculator" },
      { label: "Case studies", to: "/case-studies" },
      { label: "The shelf", to: "/tools" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-16 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-display text-2xl font-medium text-ink">{config.siteName}</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-ink-faint">
            {config.tagline}
          </p>
        </div>

        {COLS.map((c) => (
          <div key={c.heading}>
            <p className="mb-4 text-xs uppercase tracking-[0.1em] text-ink-faint">
              {c.heading}
            </p>
            <ul className="space-y-2.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-ink-soft transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-6 text-xs text-ink-faint md:flex-row md:items-center md:justify-between md:px-8">
          <p>Built as a solo project · by {config.author}</p>
          <a
            href={config.topmateUrl}
            target="_blank"
            rel="noopener"
            className="text-accent transition-opacity hover:opacity-80"
          >
            {config.consultButtonLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
