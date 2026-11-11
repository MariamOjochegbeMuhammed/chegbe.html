import { processSteps } from "@/data/process";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function ProcessTimeline({ title = "From concept to creation.", showHeading = true }: { title?: string; showHeading?: boolean }) {
  return (
    <section className="relative bg-ink py-24 sm:py-32" aria-labelledby="process">
      <div className="absolute inset-0 blueprint-grid opacity-30" aria-hidden="true" />
      <div className="container-x relative">
        {showHeading && <SectionHeading eyebrow="Our working process" title={title} align="center" />}
        <ol className={cn("relative mx-auto max-w-5xl", showHeading && "mt-20")}>
          <span className="absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent lg:left-1/2" aria-hidden="true" />
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.number} className="relative mb-12 pl-20 last:mb-0 lg:grid lg:grid-cols-2 lg:gap-24 lg:pl-0">
              <span
                className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-ink font-[family-name:var(--font-display)] text-xl font-semibold text-gold-warm lg:left-1/2 lg:-translate-x-1/2"
                aria-hidden="true"
              >
                {step.number}
              </span>
              <div className={cn(i % 2 === 0 ? "lg:col-start-1 lg:pr-4 lg:text-right" : "lg:col-start-2 lg:pl-4")}>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl">
                  <span className="sr-only">Step {step.number}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
