import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { CallToAction } from "@/components/sections/CallToAction";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata(service.title, service.summary, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== service.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: { "@type": "Organization", name: "XYZ.Ltd" },
  };

  return (
    <>
      <PageHero
        eyebrow={`Service ${service.number}`}
        title={service.title}
        description={service.intro}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
      />
      <div className="bg-ink py-20 sm:py-28">
        <div className="container-x">
          <ServiceDetail service={service} />
        </div>
      </div>
      <section className="bg-paper py-20 text-ink sm:py-24">
        <div className="container-x">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold uppercase tracking-wide sm:text-4xl">Explore other services</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 0.06}>
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col gap-4 border border-ink/10 bg-white p-6 transition-colors hover:border-gold">
                  <Icon name={s.icon} className="h-9 w-9 text-gold" />
                  <span className="font-[family-name:var(--font-display)] text-xl font-semibold uppercase tracking-wide">{s.title}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
