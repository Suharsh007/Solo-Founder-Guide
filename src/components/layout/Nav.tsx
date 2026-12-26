import { useState } from "react";
import { Link } from "react-router-dom";
import { config } from "../../config";

// The 6 topic hubs, in sequence (§5, §9.1).
const TOPICS = [
  { slug: "product", label: "Product" },
  { slug: "sourcing", label: "Sourcing" },
  { slug: "branding", label: "Branding" },
  { slug: "economics", label: "Economics" },
  { slug: "marketing", label: "Marketing" },
  { slug: "automation", label: "Automation" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  const linkCls =
    "text-sm text-ink-soft hover:text-accent transition-colors duration-200";

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-line"
      style={{ background: "rgba(250, 247, 242, 0.9)", backdropFilter: "blur(8px)" }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 md:px-8">
        {/* Wordmark */}
        <Link to="/" className="font-display text-xl font-medium text-ink" onClick={() => setOpen(false)}>
          {config.siteName}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {TOPICS.map((t) => (
            <Link key={t.slug} to={`/topics/${t.slug}`} className={linkCls}>
              {t.label}
            </Link>
          ))}
          <Link to="/calculator" className={linkCls}>
            Calculator
          </Link>
          <Link to="/tools" className={linkCls}>
            Tools
          </Link>
          <Link
            to="/consult"
            className="text-sm font-medium text-accent transition-opacity hover:opacity-80"
          >
            Consult →
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center text-ink lg:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? (
              <path d="M6 6 L18 18 M18 6 L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7 H20 M4 12 H20 M4 17 H20" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile overlay list */}
      {open && (
        <div className="border-t border-line px-4 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {TOPICS.map((t) => (
              <Link
                key={t.slug}
                to={`/topics/${t.slug}`}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-[15px] text-ink-soft transition-colors hover:bg-accent-soft hover:text-ink"
              >
                {t.label}
              </Link>
            ))}
            <Link to="/calculator" onClick={() => setOpen(false)} className="rounded-md px-2 py-2.5 text-[15px] text-ink-soft transition-colors hover:bg-accent-soft hover:text-ink">
              Calculator
            </Link>
            <Link to="/tools" onClick={() => setOpen(false)} className="rounded-md px-2 py-2.5 text-[15px] text-ink-soft transition-colors hover:bg-accent-soft hover:text-ink">
              Tools
            </Link>
            <Link
              to="/consult"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-md px-2 py-2.5 text-[15px] font-medium text-accent"
            >
              Consult →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
