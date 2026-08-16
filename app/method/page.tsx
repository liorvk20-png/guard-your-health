import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { methodPage, medicalDisclaimer } from "@/lib/content";

export const metadata: Metadata = {
  title: "The Method — Hormonal Adaptation Protocol",
  description:
    "Our Hormonal Adaptation Protocol works with your body's hormones — insulin, cortisol, leptin, and thyroid — instead of blind calorie counting. Here's the full system.",
};

export default function MethodPage() {
  return (
    <div>
      {/* Intro / philosophy */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            {methodPage.overline}
          </p>
          <h1 className="text-4xl font-semibold text-ink md:text-5xl">
            {methodPage.title}
          </h1>

          <h2 className="mt-10 text-2xl font-semibold text-ink">
            {methodPage.philosophyHeading}
          </h2>
          <div className="mt-4 space-y-5 leading-relaxed text-muted">
            {methodPage.philosophy.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* The five pillars */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-4xl px-4 py-16 md:px-6 md:py-20">
          <h2 className="mb-12 text-center text-3xl font-semibold text-ink md:text-4xl">
            {methodPage.pillarsHeading}
          </h2>

          <div className="space-y-6">
            {methodPage.pillars.map((pillar, i) => (
              <Reveal key={pillar.title}>
                <article className="card-elevated rounded-xl border border-line bg-base p-6 md:p-8">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-3xl font-semibold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-ink">{pillar.title}</h3>
                      <p className="text-sm text-accent">{pillar.subtitle}</p>
                    </div>
                  </div>

                  <dl className="mt-6 space-y-4">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                        The principle
                      </dt>
                      <dd className="mt-1 leading-relaxed text-ink">{pillar.principle}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                        How we do it
                      </dt>
                      <dd className="mt-1 leading-relaxed text-muted">{pillar.execution}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                        The hormonal goal
                      </dt>
                      <dd className="mt-1 leading-relaxed text-muted">{pillar.goal}</dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto max-w-3xl px-4 py-16 text-center md:px-6 md:py-20">
          <h2 className="text-3xl font-semibold text-ink md:text-4xl">
            Ready to see how it applies to you?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
            The protocol is powerful because it&apos;s personal. The only way to know
            what it looks like for your body and your schedule is to start with one
            honest conversation.
          </p>
          <Link
            href="/#lead"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 font-semibold text-cream transition-colors hover:bg-accent-soft"
          >
            {methodPage.cta}
          </Link>
          <p className="mx-auto mt-10 max-w-xl text-xs leading-relaxed text-muted">
            {medicalDisclaimer}
          </p>
        </div>
      </section>
    </div>
  );
}
