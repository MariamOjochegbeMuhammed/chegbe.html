import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  variant?: "full" | "mark";
  tone?: "dark" | "light"; // background the logo sits on
  title?: string;
};

// Geometric architectural mark: rising towers, a gold gabled roof and a window square.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="lm-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E7C46A" />
          <stop offset="0.5" stopColor="#F2B84B" />
          <stop offset="1" stopColor="#D4AF37" />
        </linearGradient>
      </defs>
      <path d="M8 50V30h6v20z" fill="currentColor" />
      <path d="M17 50V20h6v30z" fill="currentColor" />
      <path d="M26 50V8l6 3v39z" fill="url(#lm-gold)" />
      <path d="M35 50V16l5 2v32z" fill="currentColor" opacity="0.92" />
      <path d="M31 24L52 12l9 12" stroke="url(#lm-gold)" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M2 52h60" stroke="url(#lm-gold)" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="47" y="30" width="9" height="9" fill="url(#lm-gold)" />
      <path d="M51.5 30v9M47 34.5h9" stroke="#080808" strokeWidth="1.1" />
    </svg>
  );
}

export function Logo({ className, variant = "full", tone = "dark", title = "XYZ.Ltd" }: Props) {
  const ink = tone === "dark" ? "text-white" : "text-ink";
  return (
    <span className={cn("inline-flex items-center gap-2.5", ink, className)} aria-label={title} role="img">
      <LogoMark className="h-9 w-auto shrink-0 sm:h-10" />
      {variant === "full" && (
        <span className="flex flex-col leading-none">
          <span className="font-[family-name:var(--font-display)] text-[1.65rem] font-semibold tracking-[0.12em] sm:text-3xl">
            XYZ<span className="text-gold-warm">.</span>LTD
          </span>
          <span className="mt-1 text-[0.55rem] font-medium uppercase tracking-[0.42em] text-gold-light">
            Design · Plan · Build
          </span>
        </span>
      )}
    </span>
  );
}
