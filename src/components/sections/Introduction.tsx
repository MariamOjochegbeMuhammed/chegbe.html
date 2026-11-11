import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Introduction() {
  return (
    <section id="introduction" className="relative overflow-hidden bg-paper py-24 text-ink sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="About XYZ.Ltd" title="Creating spaces that inspire." tone="light" />
          <Reveal delay={0.1} className="mt-8 space-y-5 text-base leading-relaxed text-ink/75 sm:text-lg">
            <p>
              XYZ.Ltd is an architectural design and construction-oriented firm dedicated to transforming creative ideas into
              beautiful, functional, and professionally executed spaces.
            </p>
            <p>
              We provide integrated solutions across architectural design, interior design, landscape development, building
              construction, and technical building documentation, combining creativity, technical precision, and contemporary
              aesthetics.
            </p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-wide text-ink">
              Your vision. <span className="text-gold">Our expertise.</span>
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-9">
            <ButtonLink href="/about" variant="dark">
              Learn More
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="absolute -bottom-5 -right-5 h-full w-full border border-gold" aria-hidden="true" />
          <div className="absolute -left-4 -top-4 h-24 w-24 border-l-2 border-t-2 border-gold" aria-hidden="true" />
          <div className="group relative aspect-[4/4.2] overflow-hidden bg-ink">
            <Image
              src="/images/xyz-building-facade.jpg"
              alt="Contemporary stone-clad building with glowing glass facade at dusk"
              fill
              sizes="(min-width:1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-[1500ms] group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-6 pt-20">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-light">Design. Plan. Build.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
