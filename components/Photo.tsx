import Image from "next/image";

// Real photography wrapper — keeps the same elevated, rounded card treatment
// the neutral Placeholder used, so swapping one for the other is seamless.
export default function Photo({
  src,
  alt,
  ratio = "aspect-[4/3]",
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`${ratio} ${className} card-elevated relative overflow-hidden rounded-xl border border-line bg-panel`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
