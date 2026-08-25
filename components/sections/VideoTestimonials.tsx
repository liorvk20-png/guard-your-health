"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { testimonialVideos } from "@/lib/content";

// Vertical (Shorts-style) testimonial videos. The YouTube player is only
// loaded once the visitor clicks play, so the page stays fast.
export default function VideoTestimonials() {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <Reveal>
          <SectionHeading
            overline="In Their Own Words"
            title="Hear it from the community"
          />
        </Reveal>

        <Reveal>
          <div className="scrollbar-themed -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-auto sm:grid sm:max-w-3xl sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
            {testimonialVideos.map((video) => (
              <div
                key={video.id}
                className="card-elevated relative aspect-[9/16] w-[46%] shrink-0 snap-center overflow-hidden rounded-xl border border-line bg-panel sm:w-auto sm:shrink"
              >
                {playing === video.id ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <button
                    onClick={() => setPlaying(video.id)}
                    className="group absolute inset-0 h-full w-full"
                    aria-label={`Play ${video.title}`}
                  >
                    {/* oar2 is YouTube's original-aspect thumbnail — vertical for
                        Shorts, so it fills the 9:16 frame without cropping. */}
                    <Image
                      src={`https://i.ytimg.com/vi/${video.id}/oar2.jpg`}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 33vw, 46vw"
                      className="object-cover"
                      unoptimized
                    />
                    <span className="absolute inset-0 bg-ink/20 transition-colors group-hover:bg-ink/10" />
                    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-cream shadow-lg transition-transform group-hover:scale-110">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </button>
                )}
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-xs text-muted sm:hidden">
            Swipe to see more →
          </p>
        </Reveal>
      </div>
    </section>
  );
}
