import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { challengePage } from "@/lib/content";

export const metadata: Metadata = {
  title: "The 90-Day Challenge",
  description:
    "A standalone 90-day track with daily support and a plan built around your own hormonal profile — see exactly what the three phases involve.",
};

export default function ChallengePage() {
  return (
    <div>
      {/* Intro */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            {challengePage.overline}
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-ink md:text-5xl">
            {challengePage.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">{challengePage.intro}</p>
          <Link
            href="/#lead"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 font-semibold text-cream shadow-md transition-colors hover:bg-accent-soft hover:shadow-lg"
          >
            {challengePage.cta}
          </Link>
        </div>
      </section>

      {/* What you get */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <Reveal>
            <h2 className="mb-10 text-center text-3xl font-semibold text-ink md:text-4xl">
              {challengePage.benefitsHeading}
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {challengePage.benefits.map((b) => (
              <Reveal key={b.title}>
                <div className="h-full card-elevated rounded-xl border border-line bg-base p-6">
                  <h3 className="text-base font-semibold text-ink">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The three phases */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-4 py-16 md:px-6 md:py-20">
          <h2 className="mb-12 text-center text-3xl font-semibold text-ink md:text-4xl">
            {challengePage.phasesHeading}
          </h2>

          <div className="space-y-6">
            {challengePage.phases.map((phase, i) => (
              <Reveal key={phase.name}>
                <article className="card-elevated rounded-xl border border-line bg-panel p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-serif text-3xl font-semibold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-ink">{phase.name}</h3>
                      <p className="text-sm text-accent">{phase.range}</p>
                    </div>
                  </div>

                  <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                        What happens
                      </dt>
                      <dd className="mt-1 leading-relaxed text-ink">{phase.whatHappens}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                        Daily support
                      </dt>
                      <dd className="mt-1 leading-relaxed text-muted">{phase.support}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                        Check-ins
                      </dt>
                      <dd className="mt-1 leading-relaxed text-muted">{phase.checkIn}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                        Where you'll be
                      </dt>
                      <dd className="mt-1 leading-relaxed text-muted">{phase.feeling}</dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
          <h2 className="mb-8 text-center text-3xl font-semibold text-ink md:text-4xl">
            {challengePage.deliverablesHeading}
          </h2>
          <ul className="space-y-4">
            {challengePage.deliverables.map((d, i) => (
              <li key={i} className="flex items-start gap-3 leading-relaxed text-muted">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-cream">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto max-w-3xl px-4 py-16 text-center md:px-6 md:py-20">
          <h2 className="text-3xl font-semibold text-ink md:text-4xl">
            Ready to start your 90 days?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
            It starts with one free call, where we map where you're holding and
            what your first 30 days would actually look like.
          </p>
          <Link
            href="/#lead"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 font-semibold text-cream shadow-md transition-colors hover:bg-accent-soft hover:shadow-lg"
          >
            {challengePage.cta}
          </Link>
        </div>
      </section>
    </div>
  );
}
