import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { Logo } from "@/components/ui/Logo";

const socialIcons = { Facebook, Instagram, LinkedIn: Linkedin, X: Twitter } as const;

export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="relative border-t border-gold/20 bg-ink text-mist">
      <div className="gold-rule" aria-hidden="true" />
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_1.3fr]">
        <div>
          <Link href="/" aria-label="XYZ.Ltd home">
            <Logo />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            XYZ.Ltd is an architectural design and construction-oriented firm dedicated to transforming creative ideas into
            beautiful, functional, and professionally executed spaces.
          </p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-gold">{siteConfig.slogan}</p>
          <ul className="mt-6 flex gap-3" aria-label="Social media">
            {siteConfig.social.map((s) => {
              const Icon = socialIcons[s.label as keyof typeof socialIcons];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`XYZ.Ltd on ${s.label}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-gold-warm hover:text-gold-warm"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white">Navigation</h2>
          <ul className="space-y-3 text-sm">
            {siteConfig.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-gold-warm">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white">Services</h2>
          <ul className="space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition-colors hover:text-gold-warm">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white">Contact</h2>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={contact.phoneHref} className="hover:text-gold-warm">
                {contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={contact.emailHref} className="break-all hover:text-gold-warm">
                {contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{contact.address}</span>
            </li>
          </ul>
          {contact.isPlaceholder && (
            <p className="mt-4 text-xs text-mist/70">Contact details are editable placeholders (see src/config/site.ts).</p>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-gold-warm">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-gold-warm">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
