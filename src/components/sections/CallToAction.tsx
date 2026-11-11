import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  title?: string;
  text?: string;
  button?: string;
  href?: string;
};

export function CallToAction({
  title = "Let's build something remarkable.",
  text = "Every remarkable project begins with an idea. Let us help you transform your vision into a carefully designed and professionally executed reality.",
  button = "Start Your Project",
  href = "/contact",
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 sm:py-32">
      <Image src="/images/xyz-building-roofline.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/40" aria-hidden="true" />
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold">Your vision. Our expertise.</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-semibold uppercase leading-[1.05] tracking-wide text-white sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{text}</p>
          <div className="mt-9">
            <ButtonLink href={href}>{button}</ButtonLink>
          </div>
        </Reveal>
      </div>
      <div className="gold-rule absolute inset-x-0 top-0" aria-hidden="true" />
    </section>
  );
}
