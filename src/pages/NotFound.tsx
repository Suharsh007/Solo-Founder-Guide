import { Link } from "react-router-dom";
import { PageShell } from "../components/layout/PageShell";

const HUBS = [
  "product",
  "sourcing",
  "branding",
  "economics",
  "marketing",
  "automation",
];

export function NotFound() {
  return (
    <PageShell prose>
      <section className="pb-24 pt-24">
        <p className="mb-5 text-xs uppercase tracking-[0.1em] text-ink-faint">
          404
        </p>
        <h1 className="font-display text-4xl font-medium leading-tight text-ink md:text-5xl">
          This page didn't ship.
        </h1>
        <p className="mt-6 text-ink-soft">
          It doesn't exist yet, or the link is wrong. Start somewhere that does:
        </p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {HUBS.map((slug) => (
            <Link
              key={slug}
              to={`/topics/${slug}`}
              className="rounded-md border border-line bg-card px-4 py-3 text-sm text-ink-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-ink"
            >
              {slug[0].toUpperCase() + slug.slice(1)}
            </Link>
          ))}
          <Link
            to="/calculator"
            className="rounded-md border border-line bg-card px-4 py-3 text-sm text-accent transition-all duration-200 hover:-translate-y-0.5 hover:border-ink"
          >
            Calculator
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
