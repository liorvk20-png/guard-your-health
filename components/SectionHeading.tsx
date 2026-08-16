export default function SectionHeading({
  overline,
  title,
  intro,
  align = "center",
}: {
  overline?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignCls} mb-10 md:mb-14`}>
      {overline && (
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
          {overline}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold text-ink">{title}</h2>
      {intro && <p className="mt-4 text-left text-muted leading-relaxed">{intro}</p>}
    </div>
  );
}
