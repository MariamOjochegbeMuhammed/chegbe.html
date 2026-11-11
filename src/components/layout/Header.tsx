"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open ? "bg-ink/90 shadow-[0_1px_0_rgba(212,175,55,0.25)] backdrop-blur-xl" : "bg-gradient-to-b from-ink/70 to-transparent"
      )}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 lg:h-24">
        <Link href="/" aria-label="XYZ.Ltd home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative whitespace-nowrap py-2 text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-colors 2xl:text-[0.72rem] 2xl:tracking-[0.18em]",
                  active ? "text-gold-warm" : "text-white/85 hover:text-gold-warm"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold-warm transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:block">
          <ButtonLink href="/contact" className="min-h-11 whitespace-nowrap px-6 py-2.5 text-[0.66rem]">
            Request a Consultation
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold-warm hover:text-gold-warm xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4.5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-gold/20 bg-ink xl:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col py-6">
              {siteConfig.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-14 items-center justify-between border-b border-white/10 font-[family-name:var(--font-display)] text-2xl uppercase tracking-wider",
                      isActive(item.href) ? "text-gold-warm" : "text-white"
                    )}
                  >
                    {item.label}
                    <span className="text-sm text-gold" aria-hidden="true">
                      0{i + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8">
                <ButtonLink href="/contact" className="w-full">
                  Request a Consultation
                </ButtonLink>
              </div>
              <p className="mt-8 text-center text-xs uppercase tracking-[0.3em] text-gold-light">{siteConfig.slogan}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
