import type { Metadata } from "next";
import LibraryGrid from "@/components/LibraryGrid";

export const metadata: Metadata = {
  title: "Library — Guides & Videos",
  description:
    "Free training and nutrition guides built for a frum schedule — Shabbos, kiddushim, yamim tovim, and everything in between.",
};

export default function LibraryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
          Free Resources
        </p>
        <h1 className="text-4xl font-semibold text-ink md:text-5xl">
          The Guard Your Health Library
        </h1>
        <p className="mt-4 leading-relaxed text-muted">
          Practical guides and videos on training and nutrition — all built for a
          frum schedule. New material is added regularly.
        </p>
      </div>

      <LibraryGrid />
    </div>
  );
}
