import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "outline" | "dark" | "ghost-dark";

const styles: Record<Variant, string> = {
  gold: "bg-gradient-to-r from-gold-light via-gold-warm to-gold text-ink hover:shadow-[0_8px_30px_-6px_rgba(242,184,75,0.55)]",
  outline: "border border-white/70 text-white hover:border-gold-warm hover:text-gold-warm",
  dark: "bg-ink text-white hover:bg-charcoal border border-ink",
  "ghost-dark": "border border-ink/70 text-ink hover:bg-ink hover:text-white",
};

type Props = {
  href: string;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
};

export function ButtonLink({ href, variant = "gold", arrow = true, className, children, external }: Props) {
  const cls = cn(
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 sm:text-[0.8rem]",
    styles[variant],
    className
  );
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  );
  if (external || /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-warm",
        className
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
    </Link>
  );
}
