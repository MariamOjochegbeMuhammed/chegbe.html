import { Quote } from "lucide-react";
import { testimonials } from "@/data/process";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section className="bg-paper py-24 text-ink sm:py-32" aria-labelledby="testimonials">
      <div className="container-x">
        <SectionHeading
          eyebrow="Client voices"
          title="What clients say."
          description="These fictional examples will be replaced with genuine client feedback when available."
          tone="light"
          align="center"
        />
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={i} delay={i * 0.1} className="relative border border-ink/10 bg-white p-8 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.3)]">
              <Quote className="h-9 w-9 text-gold" aria-hidden="true" />
              <blockquote className="mt-5 text-base italic leading-relaxed text-ink/80">{t.quote}</blockquote>
              <footer className="mt-6 border-t border-ink/10 pt-5">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-ink/60">{t.role}</p>
              </footer>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
