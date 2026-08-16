import Reveal from "@/components/Reveal";
import { stats, statsBadge } from "@/lib/content";

export default function StatsBar() {
  return (
    <section className="border-b border-line bg-panel">
      <Reveal>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-12 md:px-6 lg:flex-row lg:justify-between">
          <div className="grid w-full grid-cols-2 gap-8 md:grid-cols-4 lg:flex-1">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-4xl font-semibold text-accent md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Premium badge — sits right after the success-rate figure */}
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-accent">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.9 6.3L21.8 9l-5 4.6L18 21l-6-3.6L6 21l1.2-7.4L2 9l6.9-.7L12 2Z" />
            </svg>
            {statsBadge}
          </span>
        </div>
      </Reveal>
    </section>
  );
}
