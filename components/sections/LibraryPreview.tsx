import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CategoryGraphic from "@/components/CategoryGraphic";
import { libraryItems } from "@/lib/content";

export default function LibraryPreview() {
  const preview = libraryItems.slice(0, 4);

  return (
    <section className="border-b border-line bg-panel">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <Reveal>
          <SectionHeading
            overline="Free Resources"
            title="Guides & videos"
            intro="Practical training and nutrition guidance you can use today — built for a frum schedule."
          />
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {preview.map((item) => (
              <Link key={item.slug} href={`/library/${item.slug}`} className="group">
                <CategoryGraphic category={item.category} ratio="aspect-video" />
                <p className="mt-3 text-sm font-medium text-ink transition-colors group-hover:text-accent">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/library"
              className="inline-block rounded-lg border border-line px-6 py-3 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Browse the Full Library
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
