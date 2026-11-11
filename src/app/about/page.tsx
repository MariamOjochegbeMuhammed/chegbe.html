import Image from "next/image";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CallToAction } from "@/components/sections/CallToAction";
import { Compass, Eye, Target } from "lucide-react";

export const metadata = pageMetadata(
  "About Us",
  "Learn about XYZ.Ltd, an architectural design and construction-oriented firm combining creativity, technical precision and quality execution.",
  "/about"
);

const approach = [
  { title: "Listen", text: "Every project starts with understanding your goals, lifestyle or business needs." },
  { title: "Design", text: "We develop concepts that balance beauty, function and technical accuracy." },
  { title: "Document", text: "Clear architectural and mechanical drawings remove guesswork before building starts." },
  { title: "Deliver", text: "Coordinated construction and supervision keep quality and schedule on track." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Designing with purpose. Building with precision."
        description="XYZ.Ltd transforms creative ideas into beautiful, functional and professionally executed spaces."
        crumbs={[{ label: "About Us" }]}
      />

      <section className="bg-paper py-24 text-ink sm:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Who we are" title="Company introduction." tone="light" />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-base leading-relaxed text-ink/75 sm:text-lg">
              <p>
                XYZ.Ltd is an architectural design and construction-oriented firm dedicated to transforming creative ideas into
                beautiful, functional, and professionally executed spaces.
              </p>
              <p>
                The company provides integrated solutions across architectural design, interior design, landscape development,
                building construction, and technical building documentation.
              </p>
              <p>
                We focus on combining creativity, technical precision, functionality, quality, and contemporary aesthetics to
                deliver outstanding results.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="relative">
            <div className="absolute -bottom-5 -left-5 h-full w-full border border-gold" aria-hidden="true" />
            <div className="relative aspect-[4/4.2] overflow-hidden bg-ink">
              <Image src="/images/xyz-building-facade.jpg" alt="Contemporary building with warm glazing at dusk" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-ink py-24 sm:py-32">
        <div className="absolute inset-0 blueprint-grid opacity-30" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading eyebrow="Philosophy" title="Your vision. Our expertise." align="center" description="We believe great buildings are born from clear thinking, careful listening and rigorous detail." />
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {[
              { icon: Target, title: "Our Mission", text: siteConfig.mission },
              { icon: Eye, title: "Our Vision", text: siteConfig.vision },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1} className="border border-gold/30 bg-ink-2 p-10">
                <c.icon className="h-10 w-10 text-gold" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-semibold uppercase tracking-wide text-white">{c.title}</h3>
                <p className="mt-4 leading-relaxed text-mist">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 text-ink sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Core values" title="What guides our work." tone="light" align="center" />
          <ul className="mt-16 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.values.map((v, i) => (
              <Reveal as="li" key={v} delay={(i % 3) * 0.06} className="flex items-center gap-5 bg-paper p-7">
                <span className="font-[family-name:var(--font-display)] text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-medium">{v}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-24 sm:py-32">
        <Image src="/images/xyz-building-roofline.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-ink/70" aria-hidden="true" />
        <div className="container-x">
          <SectionHeading eyebrow="Professional approach" title="How we work." />
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.08} className="border-t-2 border-gold bg-ink/80 p-7 backdrop-blur">
                <Compass className="h-7 w-7 text-gold" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold uppercase text-white">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{a.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CallToAction title="Book a consultation." text="Tell us about your project and our team will help you shape the next step." button="Request a Consultation" />
    </>
  );
}
