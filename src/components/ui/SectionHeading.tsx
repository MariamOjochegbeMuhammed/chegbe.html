import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, description, align = "left", tone = "dark", as: Tag = "h2" }: Props) {
  const center = align === "center";
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center")}>
      {eyebrow && (
        <p className={cn("mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold", center && "justify-center")}>
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          {eyebrow}
          {center && <span className="h-px w-10 bg-gold" aria-hidden="true" />}
        </p>
      )}
      <Tag
        className={cn(
          "font-[family-name:var(--font-display)] text-4xl font-semibold uppercase leading-[1.05] tracking-wide sm:text-5xl lg:text-6xl",
          tone === "dark" ? "text-white" : "text-ink"
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", tone === "dark" ? "text-mist" : "text-ink/70")}>{description}</p>
      )}
    </Reveal>
  );
}
