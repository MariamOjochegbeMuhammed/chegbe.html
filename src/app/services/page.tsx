import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { CallToAction } from "@/components/sections/CallToAction";

export const metadata = pageMetadata(
  "Services",
  "Interior design, landscape design, building construction, mechanical drawings and architectural drawings from XYZ.Ltd.",
  "/services"
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Integrated design and construction services."
        description="Five coordinated disciplines under one roof, from the first sketch to the final finish."
        crumbs={[{ label: "Services" }]}
      />
      <div className="bg-ink py-20 sm:py-28">
        <div className="container-x space-y-28 sm:space-y-36">
          {services.map((s, i) => (
            <ServiceDetail key={s.slug} service={s} flip={i % 2 === 1} asLink />
          ))}
        </div>
      </div>
      <CallToAction />
    </>
  );
}
