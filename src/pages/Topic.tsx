import { Link, useParams } from "react-router-dom";
import { PageShell } from "../components/layout/PageShell";
import { Folio, Hairline } from "../components/ui/Folio";
import { Reveal } from "../components/ui/Reveal";
import { PullQuote } from "../components/ui/PullQuote";
import { Diagram } from "../components/ui/Diagram";
import { ExpandableCard } from "../components/ui/ExpandableCard";
import { getTopic, topicOrder } from "../data/topics";

// §9.1 - one data-driven component renders all 6 hubs:
// folio + headline + intro → diagrams → playbook (hairline breaks + one
// pull-quote) → quick-wins box → 3 expandable guide cards → prev/next chain.

export function Topic() {
  const { slug } = useParams();
  const topic = getTopic(slug);

  if (!topic) {
    return (
      <PageShell prose>
        <NotFoundInline />
      </PageShell>
    );
  }

  const prev = topic.prev ? getTopic(topic.prev) : undefined;
  const next = topic.next ? getTopic(topic.next) : undefined;

  return (
    <PageShell prose>
      {/* Header */}
      <section className="pt-20">
        <Folio label={`${topic.folio} - ${topic.title}`} />
        <Reveal>
          <h1 className="font-display text-4xl font-medium leading-tight text-ink md:text-5xl">
            {topic.headline}
          </h1>
          <p className="mt-6 text-ink-soft">{topic.intro}</p>
        </Reveal>
      </section>

      {/* Diagrams */}
      <section className="mt-14 space-y-8">
        {topic.visuals.map((v, i) => (
          <Reveal key={i}>
            <Diagram spec={v} />
          </Reveal>
        ))}
      </section>

      {/* Playbook */}
      <section className="mt-16">
        <Folio label="The playbook" />
        {topic.playbook.map((sec, i) => (
          <div key={i}>
            <Reveal>
              <h2 className="font-display text-2xl font-medium text-ink">{sec.heading}</h2>
              <p className="mt-4 text-[17px] leading-[1.7] text-ink-soft">{sec.body}</p>
            </Reveal>
            {i === Math.floor(topic.playbook.length / 2) && (
              <div className="my-8">
                <PullQuote>{topic.pullQuote}</PullQuote>
              </div>
            )}
            {i < topic.playbook.length - 1 && <Hairline className="my-10" />}
          </div>
        ))}
      </section>

      {/* Quick wins */}
      <section className="mt-16">
        <div className="border border-line bg-accent-soft p-7">
          <p className="mb-5 text-xs uppercase tracking-[0.1em] text-accent">Quick wins</p>
          <ul className="space-y-3">
            {topic.quickWins.map((w, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-7 text-ink-soft">
                <span className="text-accent">-</span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Guides */}
      <section className="mt-16">
        <Folio label="Guides" />
        <div className="space-y-4">
          {topic.guides.map((g, i) => (
            <ExpandableCard
              key={i}
              toggleLabel="Use this now"
              summary={
                <div>
                  <p className="font-display text-xl font-medium text-ink">{g.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">{g.oneLiner}</p>
                </div>
              }
              detail={<p className="text-[15px] leading-[1.7] text-ink-soft">{g.body}</p>}
            />
          ))}
        </div>
      </section>

      {/* Prev / next chain */}
      <section className="mt-20">
        <Hairline />
        <div className="grid grid-cols-2 gap-4 py-10">
          <div>
            {prev ? (
              <Link
                to={`/topics/${prev.slug}`}
                className="group block border border-line bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink"
              >
                <span className="text-xs uppercase tracking-[0.1em] text-ink-faint">← Previous</span>
                <p className="mt-2 font-display text-lg font-medium text-ink transition-colors group-hover:text-accent">
                  {prev.title}
                </p>
              </Link>
            ) : (
              <span />
            )}
          </div>
          <div className="text-right">
            {next ? (
              <Link
                to={`/topics/${next.slug}`}
                className="group block border border-line bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink"
              >
                <span className="text-xs uppercase tracking-[0.1em] text-ink-faint">Next →</span>
                <p className="mt-2 font-display text-lg font-medium text-ink transition-colors group-hover:text-accent">
                  {next.title}
                </p>
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function NotFoundInline() {
  return (
    <section className="pb-24 pt-24">
      <h1 className="font-display text-4xl font-medium text-ink">This hub didn't ship.</h1>
      <p className="mt-4 text-ink-soft">Pick one of the six:</p>
      <div className="mt-8 flex flex-wrap gap-2">
        {topicOrder.map((slug) => {
          const t = getTopic(slug);
          return t ? (
            <Link
              key={slug}
              to={`/topics/${slug}`}
              className="rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft transition-colors hover:border-accent hover:text-ink"
            >
              {t.title}
            </Link>
          ) : null;
        })}
      </div>
    </section>
  );
}
