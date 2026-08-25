import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryGraphic from "@/components/CategoryGraphic";
import { libraryItems } from "@/lib/content";

export async function generateStaticParams() {
  return libraryItems.map((item) => ({ slug: item.slug }));
}

function getGuide(slug: string) {
  return libraryItems.find((item) => item.slug === slug);
}

export async function generateMetadata(
  props: PageProps<"/library/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.blurb,
  };
}

export default async function GuidePage(props: PageProps<"/library/[slug]">) {
  const { slug } = await props.params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = libraryItems
    .filter((item) => item.category === guide.category && item.slug !== guide.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
      <Link
        href="/library"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
        Back to the Library
      </Link>

      <p className="mb-3 mt-6 text-sm font-medium uppercase tracking-widest text-accent">
        {guide.category}
      </p>
      <h1 className="text-3xl font-semibold leading-tight text-ink md:text-4xl">
        {guide.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">{guide.blurb}</p>
      <p className="mt-2 text-sm text-muted">{guide.readTime} · Free PDF guide</p>

      <div className="mt-8">
        <CategoryGraphic category={guide.category} ratio="aspect-[16/9]" />
      </div>

      <a
        href={guide.pdfHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-4 text-center font-semibold text-cream shadow-md transition-colors hover:bg-accent-soft hover:shadow-lg sm:w-auto"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" />
        </svg>
        Read the Guide (PDF)
      </a>

      <div className="mt-8 rounded-xl border border-line bg-panel p-6">
        <p className="font-serif text-lg text-ink">Want this built into a real plan?</p>
        <p className="mt-2 leading-relaxed text-muted">
          This guide is one piece. A free analysis call maps the rest — training,
          nutrition, and habits built around your actual schedule.
        </p>
        <Link
          href="/#lead"
          className="mt-4 inline-block rounded-lg border-2 border-accent bg-accent/10 px-6 py-3 font-semibold text-ink transition-colors hover:bg-accent/20"
        >
          Schedule Your Free Analysis Call
        </Link>
      </div>

      {related.length > 0 && (
        <div className="mt-14">
          <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-ink">
            More in {guide.category}
          </p>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/library/${item.slug}`} className="group">
                <CategoryGraphic category={item.category} ratio="aspect-video" />
                <p className="mt-3 text-sm font-medium text-ink transition-colors group-hover:text-accent">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
