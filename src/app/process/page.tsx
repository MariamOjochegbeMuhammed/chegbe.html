import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CallToAction } from "@/components/sections/CallToAction";

export const metadata = pageMetadata(
  "Our Process",
  "From initial consultation to project completion: the seven-stage process XYZ.Ltd follows for architectural design and construction projects.",
  "/process"
);

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title="From concept to creation."
        description="Seven clear stages that take your project from first conversation to finished building."
        crumbs={[{ label: "Our Process" }]}
      />
      <ProcessTimeline showHeading={false} />
      <CallToAction />
    </>
  );
}
