import Image from "next/image";
import { libraryCategoryBg, type LibraryCategory } from "@/lib/content";

// Category artwork for guide cards — a real photo per category (Fitness,
// Nutrition, Habits & Tools), supplied by Lior. Used until each guide has
// its own dedicated thumbnail.
export default function CategoryGraphic({
  category,
  ratio = "aspect-video",
  className = "",
}: {
  category: LibraryCategory;
  ratio?: string;
  className?: string;
}) {
  const bg = libraryCategoryBg[category];
  return (
    <div
      className={`${ratio} ${className} card-elevated relative overflow-hidden rounded-xl border border-line transition-transform duration-300 group-hover:scale-[1.02]`}
      role="img"
      aria-label={bg.alt}
    >
      <Image
        src={bg.src}
        alt={bg.alt}
        fill
        sizes="(min-width: 1024px) 22vw, 45vw"
        className="object-cover"
      />
    </div>
  );
}
