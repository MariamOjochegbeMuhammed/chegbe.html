import { Check } from "lucide-react";
import type { Service } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { MediaImage } from "@/components/ui/MediaImage";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function ServiceDetail({ service, flip, asLink }: { service: Service; flip?: boolean; asLink?: boolean }) {
  return (
    <div id={service.slug} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <Reveal className={cn("group", flip && "lg:order-2")}>
        <MediaImage media={service.media} className="aspect-[4/3] border border-gold/30" sizes="(min-width:1024px) 45vw, 100vw" />
      </Reveal>
      <Reveal delay={0.1}>
        <div className="flex items-center gap-4">
          <Icon name={service.icon} className="h-12 w-12 text-gold" />
          <span className="font-[family-name:var(--font-display)] text-5xl text-white/15">{service.number}</span>
        </div>
        <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold uppercase tracking-wide text-white sm:text-5xl">{service.title}</h2>
        <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">{service.summary}</p>
        <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {service.items.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-white/85">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <ButtonLink href={`/contact?service=${service.slug}`}>Enquire About {service.title}</ButtonLink>
          {asLink && (
            <ButtonLink href={`/services/${service.slug}`} variant="outline" arrow={false}>
              Service Details
            </ButtonLink>
          )}
        </div>
      </Reveal>
    </div>
  );
}
