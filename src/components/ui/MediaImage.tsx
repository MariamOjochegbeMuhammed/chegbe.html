import Image from "next/image";
import type { Media } from "@/types";
import { cn } from "@/lib/utils";
import { Illustration } from "./Illustration";

type Props = {
  media: Media;
  className?: string; // sizing/aspect classes for the wrapper
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  badge?: boolean;
};

// Renders a real photo or a vector illustration, and flags non-verified imagery.
export function MediaImage({ media, className, imgClassName, sizes = "(min-width:1024px) 50vw, 100vw", priority, badge = true }: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-charcoal", className)}>
      {media.type === "photo" ? (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105", imgClassName)}
        />
      ) : (
        <Illustration
          kind={media.kind}
          variant={media.variant}
          alt={media.alt}
          className={cn("absolute inset-0 h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105", imgClassName)}
        />
      )}
      {badge && (
        <span className="absolute left-3 top-3 rounded-full border border-gold/40 bg-ink/75 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur">
          {media.type === "photo" ? "Reference photo" : "Illustrative"}
        </span>
      )}
    </div>
  );
}
