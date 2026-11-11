import Link from "next/link";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { MediaImage } from "@/components/ui/MediaImage";
import { TextLink } from "@/components/ui/Button";

export function ServicesSection() {
  return (
    <section className="relative bg-ink py-24 sm:py-32" aria-labelledby="expertise">
      <div className="absolute inset-0 blueprint-grid opacity-40" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading eyebrow="What we do" title="Our expertise." description="Five integrated disciplines, one coordinated team." />
        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
              <article className="group flex h-full flex-col overflow-hidden border border-white/10 bg-ink-2 transition-colors duration-500 hover:border-gold/60">
                <Link href={`/services/${s.slug}`} className="block" aria-label={`${s.title} service`}>
                  <MediaImage media={s.media} className="aspect-[16/10]" badge={false} sizes="(min-width:1024px) 33vw, 100vw" />
                </Link>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between">
                    <Icon name={s.icon} className="h-10 w-10 text-gold" />
                    <span className="font-[family-name:var(--font-display)] text-4xl text-white/15">{s.number}</span>
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-wide text-white">
                    {s.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{s.summary}</p>
                  <div className="mt-6">
                    <TextLink href={`/services/${s.slug}`}>Learn More</TextLink>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
