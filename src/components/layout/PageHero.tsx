import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  title: string;
  eyebrow?: string;
  description?: string;
  crumbs?: { label: string; href?: string }[];
  image?: string;
};

// Dark architectural banner used at the top of every inner page.
export function PageHero({ title, eyebrow, description, crumbs = [], image = "/images/xyz-building-roofline.jpg" }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-16 pt-40 sm:pb-24 sm:pt-48">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-top opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/70 to-ink" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 blueprint-grid opacity-60" aria-hidden="true" />
      <div className="container-x">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-xs uppercase tracking-[0.2em] text-mist">
            <Link href="/" className="hover:text-gold-warm">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3 text-gold" aria-hidden="true" />
                {c.href ? (
                  <Link href={c.href} className="hover:text-gold-warm">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-gold-light" aria-current="page">
                    {c.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
          {eyebrow && (
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="max-w-4xl font-[family-name:var(--font-display)] text-5xl font-semibold uppercase leading-[1.02] tracking-wide text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          {description && <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{description}</p>}
        </Reveal>
      </div>
      <div className="gold-rule absolute inset-x-0 bottom-0" aria-hidden="true" />
    </section>
  );
}
