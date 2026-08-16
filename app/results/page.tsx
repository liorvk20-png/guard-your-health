import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { transformations } from "@/lib/content";

export const metadata: Metadata = {
  title: "Client Results",
  description:
    "Real before-and-after results from Guard Your Health clients, shared with their permission.",
};

export default function ResultsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
          Results
        </p>
        <h1 className="text-4xl font-semibold text-ink md:text-5xl">
          Real results from real clients
        </h1>
        <p className="mt-4 leading-relaxed text-muted">
          Every transformation shown here is shared with the client&apos;s permission.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {transformations.map((item) => (
          <Reveal key={item.src}>
            <div className="card-elevated relative aspect-[4/5] overflow-hidden rounded-xl border border-line">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/#lead"
          className="inline-block rounded-lg bg-accent px-8 py-3.5 font-semibold text-cream shadow-md transition-colors hover:bg-accent-soft hover:shadow-lg"
        >
          Start Your Own Transformation
        </Link>
      </div>
    </div>
  );
}
