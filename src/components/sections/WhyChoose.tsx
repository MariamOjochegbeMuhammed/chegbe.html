import { whyChoose } from "@/data/process";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChoose() {
  return (
    <section className="bg-paper py-24 text-ink sm:py-32" aria-labelledby="why-choose">
      <div className="container-x">
        <SectionHeading eyebrow="Why XYZ.Ltd" title="Why choose us?" tone="light" align="center" />
        <ul className="mt-16 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 0.08} className="group bg-paper p-9 transition-colors duration-500 hover:bg-ink">
              <Icon name={item.icon} className="h-11 w-11 text-gold" />
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-wide transition-colors group-hover:text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70 transition-colors group-hover:text-mist">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
