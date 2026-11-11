"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  const common = {
    alt: "Contemporary architectural building with warm golden lighting at dusk",
    fill: true,
    priority: true,
    quality: 85,
  } as const;
  const { props: desktop } = getImageProps({ ...common, src: "/images/xyz-architectural-hero.jpg", sizes: "100vw" });
  const { props: mobile } = getImageProps({ ...common, src: "/images/xyz-hero-mobile.jpg", sizes: "100vw" });
  const { srcSet: desktopSet, ...img } = desktop;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink" aria-labelledby="hero-title">
      {/* Supplied architectural image as the actual hero background (portrait crop on phones, wide crop elsewhere) */}
      <div className="absolute inset-x-0 top-0 -z-20 aspect-[4/5] sm:inset-0 sm:aspect-auto">
        <picture>
          <source media="(min-width: 640px)" srcSet={desktopSet} />
          <source media="(max-width: 639px)" srcSet={mobile.srcSet} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...img} alt={common.alt} className="hero-drift h-full w-full object-cover object-top" />
        </picture>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/70 via-ink/20 to-transparent sm:from-ink/85 sm:via-ink/35" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink via-ink/85 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-ink/70 to-transparent" aria-hidden="true" />

      <div className="container-x flex flex-1 flex-col justify-end pb-10 pt-[17rem] sm:pt-[24rem] lg:pt-[9rem]">
        <motion.p
          {...fade(0.1)}
          className="mb-5 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.4em] text-gold-light sm:text-xs"
        >
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          {siteConfig.slogan}
        </motion.p>

        <h1
          id="hero-title"
          className="max-w-6xl font-[family-name:var(--font-display)] text-[2.7rem] font-semibold uppercase leading-[1.02] tracking-wide text-white sm:text-6xl lg:text-7xl xl:text-[5rem]"
        >
          {siteConfig.headline.map((line, i) => (
            <motion.span key={line} {...fade(0.25 + i * 0.18)} className={i === 2 ? "block gold-gradient-text" : "block"}>
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p {...fade(0.85)} className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
          {siteConfig.supporting}
        </motion.p>

        <motion.div {...fade(1)} className="mt-9 flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/projects">Explore Our Projects</ButtonLink>
          <ButtonLink href="/contact" variant="outline" arrow={false}>
            Request a Consultation
          </ButtonLink>
        </motion.div>

        <motion.div {...fade(1.2)} className="mt-14">
          <div className="gold-rule mb-6" aria-hidden="true" />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
            {services.map((s) => (
              <li key={s.slug} className="lg:border-l lg:border-white/10 lg:first:border-l-0">
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center gap-3 text-white/85 transition-colors hover:text-gold-warm lg:flex-col lg:gap-2 lg:text-center"
                >
                  <Icon name={s.icon} className="h-8 w-8 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-1" />
                  <span className="text-xs font-medium uppercase tracking-[0.15em]">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        <a
          href="#introduction"
          aria-label="Scroll to introduction"
          className="mx-auto mt-6 hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 text-gold transition-colors hover:border-gold-warm 2xl:inline-flex"
        >
          <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
