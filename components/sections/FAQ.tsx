import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { faqs } from "@/lib/content";

export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20">
      <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
        <Reveal>
          <SectionHeading overline="Questions" title="Frequently asked questions" />
        </Reveal>

        <Reveal>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group card-elevated rounded-xl border border-line bg-panel px-5 py-4 transition-colors open:border-accent"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink">
                  {faq.q}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="shrink-0 text-accent transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <path d="M7 1v12M1 7h12" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
