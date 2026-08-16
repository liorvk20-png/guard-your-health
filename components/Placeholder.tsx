// Neutral media placeholder — geometric block only, no stock/AI imagery at this stage
// (see media strategy: real photos are added manually in phase B).
export default function Placeholder({
  label,
  ratio = "aspect-[4/3]",
  className = "",
}: {
  label: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      className={`${ratio} ${className} card-elevated relative flex items-center justify-center rounded-xl border border-line bg-panel`}
      role="img"
      aria-label={`${label} — image placeholder`}
    >
      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-muted"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        <span className="text-xs text-muted">{label}</span>
      </div>
    </div>
  );
}
