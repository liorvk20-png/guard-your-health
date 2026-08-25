"use client";

import { useState } from "react";
import Link from "next/link";
import CategoryGraphic from "@/components/CategoryGraphic";
import { libraryItems, type LibraryCategory } from "@/lib/content";

const CATEGORIES: ("All" | LibraryCategory)[] = ["All", "Fitness", "Nutrition", "Habits & Tools"];
const PAGE_SIZE = 8;

export default function LibraryGrid() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered =
    category === "All"
      ? libraryItems
      : libraryItems.filter((item) => item.category === category);
  const shown = filtered.slice(0, visible);

  return (
    <div>
      {/* Category tabs */}
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={category === cat}
            onClick={() => {
              setCategory(cat);
              setVisible(PAGE_SIZE);
            }}
            className={`rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
              category === cat
                ? "bg-accent text-cream"
                : "border border-line text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {shown.map((item) => (
          <Link key={item.slug} href={`/library/${item.slug}`} className="group">
            <CategoryGraphic category={item.category} ratio="aspect-video" />
            <p className="mt-3 text-sm font-medium text-ink transition-colors group-hover:text-accent">
              {item.title}
            </p>
            <p className="mt-1 text-xs text-muted">{item.category}</p>
          </Link>
        ))}
      </div>

      {/* Load more */}
      {visible < filtered.length && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="rounded-lg border border-line px-6 py-3 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
