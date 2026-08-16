import Image from "next/image";
import { site } from "@/lib/content";

// Header lockup: the shield mark (when the artwork is present) beside a text
// wordmark. The supplied logo is a stacked lockup whose own text is illegible
// at header height, so the wordmark is set in type instead.
export default function Logo({ markSrc }: { markSrc: string | null }) {
  return (
    <span className="flex items-center gap-2.5">
      {markSrc && (
        <Image
          src={markSrc}
          alt=""
          width={167}
          height={145}
          priority
          className="h-10 w-auto"
        />
      )}
      <span className="flex flex-col leading-tight">
        <span className="font-serif text-lg font-semibold text-ink">
          Guard Your Health
        </span>
        <span className="text-[11px] uppercase tracking-widest text-accent">
          {site.tagline}
        </span>
      </span>
    </span>
  );
}
