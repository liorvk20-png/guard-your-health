import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { about, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Guard Your Health",
  description:
    "Why we started Guard Your Health, where we began, what made us expand beyond Israel, and the principles behind how we coach.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Intro */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            {about.overline}
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-ink md:text-5xl">
            {about.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">{about.lead}</p>
        </div>
      </section>

      {/* Story — sections alternate the photo left/right */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <div className="space-y-16">
            {about.sections.map((section, i) => (
              <Reveal key={section.heading}>
                <article
                  className={
                    section.photo
                      ? "grid items-center gap-10 md:grid-cols-2"
                      : "mx-auto max-w-3xl"
                  }
                >
                  {/* Photo first on even rows, second on odd rows (desktop) */}
                  {section.photo && (
                    <div
                      className={`card-elevated relative aspect-[4/5] overflow-hidden rounded-2xl border border-line ${
                        i % 2 === 1 ? "md:order-2" : ""
                      }`}
                    >
                      <Image
                        src={section.photo.src}
                        alt={section.photo.alt}
                        fill
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div>
                    <h2 className="text-2xl font-semibold text-ink md:text-3xl">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4 leading-relaxed text-muted">
                      {section.body.map((paragraph, j) => (
                        <p key={j}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-line">
        <Reveal>
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-4xl font-semibold text-accent md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Principles */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-5xl px-4 py-16 md:px-6 md:py-20">
          <Reveal>
            <h2 className="mb-12 text-center text-3xl font-semibold text-ink md:text-4xl">
              {about.principlesHeading}
            </h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {about.principles.map((principle, i) => (
              <Reveal key={principle.title}>
                <div className="card-elevated h-full rounded-xl border border-line bg-base p-6">
                  <span className="font-serif text-2xl font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{principle.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto max-w-3xl px-4 py-16 text-center md:px-6 md:py-20">
          <h2 className="text-3xl font-semibold text-ink md:text-4xl">
            Ready to take your health off the bottom of the list?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
            Start with one honest conversation. We&apos;ll map where you&apos;re
            holding and what a plan built around your life would actually look like.
          </p>
          <Link
            href="/#lead"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 font-semibold text-cream shadow-md transition-colors hover:bg-accent-soft hover:shadow-lg"
          >
            {about.cta}
          </Link>
        </div>
      </section>
    </div>
  );
}
