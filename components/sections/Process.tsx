import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Photo from "@/components/Photo";
import { processSteps } from "@/lib/content";

export default function Process() {
  return (
    <section id="process" className="border-b border-line bg-panel scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <Reveal>
          <SectionHeading
            overline="The Process"
            title="How it works — four honest steps"
            intro="No shortcuts and no dramatic promises. A clear process, built around your life."
          />
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal key={step.title}>
              <div className="flex h-full flex-col">
                <span className="font-serif text-5xl font-semibold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{step.text}</p>
                <Photo
                  src={step.photo.src}
                  alt={step.photo.alt}
                  ratio="aspect-[4/3]"
                  className="mt-5"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
