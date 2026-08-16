"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { transformations } from "@/lib/content";

// Horizontal, scrollable gallery of branded before/after cards.
// Homepage shows the first eight; /results shows the full set.
const PREVIEW_COUNT = 8;

export default function ResultsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCards = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="results" className="border-b border-line bg-panel scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
              Results
            </p>
            <h2 className="text-3xl font-semibold text-ink md:whitespace-nowrap md:text-4xl">
              Real results from real clients
            </h2>
            <p className="mt-4 text-muted md:whitespace-nowrap">
              Every transformation shown here is shared with the client&apos;s permission.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative">
            {/* Prev / Next controls */}
            <button
              onClick={() => scrollByCards(-1)}
              aria-label="Previous results"
              className="absolute -left-3 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-line bg-base p-3 text-ink shadow-md transition-colors hover:border-accent hover:text-accent md:flex"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={() => scrollByCards(1)}
              aria-label="Next results"
              className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-line bg-base p-3 text-ink shadow-md transition-colors hover:border-accent hover:text-accent md:flex"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>

            {/* Scrollable track */}
            <div
              ref={trackRef}
              className="scrollbar-themed flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
            >
              {transformations.slice(0, PREVIEW_COUNT).map((item) => (
                <div
                  key={item.src}
                  className="w-[78%] shrink-0 snap-center sm:w-[46%] lg:w-[31%]"
                >
                  <div className="card-elevated relative aspect-[4/5] overflow-hidden rounded-xl border border-line">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 78vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-2 text-center text-xs text-muted md:hidden">
            Swipe to see more →
          </p>

          <div className="mt-8 text-center">
            <Link
              href="/results"
              className="inline-block rounded-lg border border-line px-6 py-3 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              See More Results
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
