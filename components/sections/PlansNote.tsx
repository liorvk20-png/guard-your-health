import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { photos } from "@/lib/content";

// Deliberately NOT a fixed price table — every plan is personal, priced after
// the free analysis call (see spec, section 4.9).
export default function PlansNote() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* Aspirational backdrop, dimmed heavily so the copy stays the focus */}
      <Image
        src={photos.sunsetStrength.src}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-15"
      />
      <div className="absolute inset-0 bg-base/70" aria-hidden="true" />

      <Reveal>
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center md:px-6 md:py-24">
          <h2 className="text-3xl font-semibold text-ink md:text-4xl">
            Every plan is personal. So is the price.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-left leading-relaxed text-muted">
            There are no generic packages here, because there are no generic
            people. After your free analysis call, you&apos;ll receive a plan —
            and a price — built around your goals, your schedule, and your
            family&apos;s reality. You&apos;ll know exactly what it includes
            before you commit to anything.
          </p>
          <Link
            href="/#lead"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 font-semibold text-cream shadow-md transition-colors hover:bg-accent-soft hover:shadow-lg"
          >
            Start With a Free Analysis Call
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
