import Link from "next/link";
import Reveal from "@/components/Reveal";
import Photo from "@/components/Photo";
import { method, photos } from "@/lib/content";

export default function Method() {
  return (
    <section id="method" className="border-b border-line scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        {/* Intro with the health diagram alongside it */}
        <Reveal>
          <div className="mb-12 grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
                {method.overline}
              </p>
              <h2 className="text-3xl font-semibold text-ink md:text-4xl">
                {method.title}
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{method.intro}</p>
            </div>
            <Photo
              src={photos.healthMap.src}
              alt={photos.healthMap.alt}
              ratio="aspect-square"
              className="bg-white"
              sizes="(min-width: 768px) 35vw, 100vw"
            />
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {method.points.map((point, i) => (
            <Reveal key={point.title}>
              <div className="h-full card-elevated rounded-xl border border-line bg-panel p-6">
                <span className="font-serif text-2xl font-semibold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-semibold text-ink">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{point.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 text-center">
            <Link
              href="/method"
              className="inline-block rounded-lg bg-accent px-8 py-3.5 font-semibold text-cream transition-colors hover:bg-accent-soft"
            >
              {method.cta}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
