import type { LibraryCategory } from "@/lib/content";

// Category artwork for guide cards: a floating dumbbell (Fitness), watermelon
// slice (Nutrition) or running figure (Habits & Tools) on a soft tinted field.
// Used until each guide has its own real thumbnail.
export default function CategoryGraphic({
  category,
  ratio = "aspect-video",
  className = "",
}: {
  category: LibraryCategory;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      className={`${ratio} ${className} card-elevated relative flex items-center justify-center overflow-hidden rounded-xl border border-line bg-gradient-to-br from-panel to-base`}
      role="img"
      aria-label={`${category} guide`}
    >
      {/* soft halo behind the mark */}
      <span
        aria-hidden="true"
        className="absolute h-24 w-24 rounded-full bg-accent/10 blur-2xl"
      />
      <span className="float-slow relative text-accent drop-shadow-sm">
        {category === "Fitness" && <DumbbellIcon />}
        {category === "Nutrition" && <WatermelonIcon />}
        {category === "Habits & Tools" && <ChecklistIcon />}
      </span>
    </div>
  );
}

function DumbbellIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="24" width="8" height="16" rx="2.5" fill="currentColor" fillOpacity="0.18" />
        <rect x="12" y="19" width="9" height="26" rx="3" fill="currentColor" fillOpacity="0.28" />
        <rect x="43" y="19" width="9" height="26" rx="3" fill="currentColor" fillOpacity="0.28" />
        <rect x="52" y="24" width="8" height="16" rx="2.5" fill="currentColor" fillOpacity="0.18" />
        <path d="M21 32h22" />
      </g>
    </svg>
  );
}

function WatermelonIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* rind */}
        <path
          d="M6 46a34 34 0 0 1 52 0z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="3.2"
        />
        {/* flesh */}
        <path
          d="M13 45a27 27 0 0 1 38 0z"
          fill="currentColor"
          fillOpacity="0.3"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        {/* seeds */}
        <circle cx="26" cy="37" r="2" fill="currentColor" />
        <circle cx="38" cy="37" r="2" fill="currentColor" />
        <circle cx="32" cy="30" r="2" fill="currentColor" />
      </g>
    </svg>
  );
}

function ChecklistIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {/* clipboard body */}
        <rect x="13" y="12" width="38" height="45" rx="5" fill="currentColor" fillOpacity="0.16" />
        {/* clip at top */}
        <rect x="24" y="6" width="16" height="10" rx="3" fill="currentColor" fillOpacity="0.32" />
        {/* two checked rows */}
        <path d="M21 30l4 4 8-8" />
        <path d="M39 32h6" />
        <path d="M21 45l4 4 8-8" />
        <path d="M39 47h6" />
      </g>
    </svg>
  );
}
