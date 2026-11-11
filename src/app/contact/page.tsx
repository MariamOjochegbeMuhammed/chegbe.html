import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { serviceOptions } from "@/lib/validation";
import { services } from "@/data/services";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMetadata(
  "Contact Us",
  "Contact XYZ.Ltd to discuss architectural design, interior design, landscape design, construction or drawing services.",
  "/contact"
);

type Props = { searchParams: Promise<{ service?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { service } = await searchParams;
  const match = services.find((s) => s.slug === service);
  const defaultService = match ? serviceOptions.find((o) => o === match.title) : undefined;
  const { contact } = siteConfig;

  const details = [
    { icon: Phone, label: "Business telephone", value: contact.phone, href: contact.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: contact.whatsapp, href: contact.whatsappHref },
    { icon: Mail, label: "Email", value: contact.email, href: contact.emailHref },
    { icon: MapPin, label: "Office address", value: contact.address },
    { icon: Clock, label: "Business hours", value: contact.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's discuss your project."
        description="Tell us about your vision and we will help you plan the next step."
        crumbs={[{ label: "Contact Us" }]}
      />
      <section className="bg-ink py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">Get in touch</h2>
            <ul className="mt-8 space-y-6">
              {details.map((d) => (
                <li key={d.label} className="flex gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                    <d.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{d.label}</p>
                    {d.href ? (
                      <a href={d.href} className="break-all text-white hover:text-gold-warm" {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {d.value}
                      </a>
                    ) : (
                      <p className="text-white">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {contact.isPlaceholder && (
              <p className="mt-8 border-l-2 border-gold pl-4 text-sm leading-relaxed text-mist">
                These contact details are editable placeholders. Update them in <code className="text-gold-light">src/config/site.ts</code> or via environment variables.
              </p>
            )}
            <div className="mt-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Follow us</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {siteConfig.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white hover:text-gold-warm">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="border border-gold/25 bg-charcoal p-6 sm:p-10">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">Send an enquiry</h2>
            <p className="mb-8 mt-3 text-sm text-mist">Fields marked optional can be left blank.</p>
            <ContactForm defaultService={defaultService} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
