import Link from "next/link";
import Image from "next/image";
import { hero, site, photos } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* Soft decorative accent behind the content */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -left-24 top-1/2 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-[1.05fr_1fr]">
        {/* Copy */}
        <div className="flex flex-col items-start gap-6">
          <Link
            href="/the-90-day-challenge"
            className="text-sm font-medium uppercase tracking-widest text-accent underline-offset-4 hover:underline"
          >
            {hero.overline} →
          </Link>

          <h1 className="text-5xl font-semibold leading-[1.05] text-ink md:text-7xl">
            {hero.title}
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted">
            {hero.intro}
          </p>

          {/* CTAs — WhatsApp given equal visual weight via its own accent styling */}
          <div className="mt-2 grid w-full gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Link
                href="/#lead"
                className="rounded-lg bg-accent px-6 py-3.5 text-center font-semibold text-cream shadow-md transition-colors hover:bg-accent-soft hover:shadow-lg"
              >
                {hero.primaryCta}
              </Link>
              <p className="text-sm leading-snug text-muted">{hero.callNote}</p>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={site.whatsappHref}
                className="flex items-center justify-center gap-2 rounded-lg border-2 border-accent bg-accent/10 px-6 py-3.5 text-center font-semibold text-ink transition-colors hover:bg-accent/20"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="text-accent">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.2-.7l.4-.5c.1-.2.1-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 2.6 1.1 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2 0-.1-.2-.2-.4-.3Z" />
                </svg>
                {hero.secondaryCta}
              </a>
              <p className="text-sm leading-snug text-muted">{hero.whatsappNote}</p>
            </div>
          </div>
        </div>

        {/* Image composition — fitness, nutrition and healthy-living imagery */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-4 pt-8">
            <div className="card-elevated relative aspect-[4/5] overflow-hidden rounded-2xl border border-line">
              <Image
                src={photos.gymDumbbells.src}
                alt={photos.gymDumbbells.alt}
                fill
                priority
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="card-elevated relative aspect-square overflow-hidden rounded-2xl border border-line">
              <Image
                src={photos.gymBike.src}
                alt={photos.gymBike.alt}
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="card-elevated relative aspect-square overflow-hidden rounded-2xl border border-line">
              <Image
                src={photos.nutritionFood.src}
                alt={photos.nutritionFood.alt}
                fill
                priority
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="card-elevated relative aspect-[4/5] overflow-hidden rounded-2xl border border-line">
              <Image
                src={photos.gearFlatlay.src}
                alt={photos.gearFlatlay.alt}
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
