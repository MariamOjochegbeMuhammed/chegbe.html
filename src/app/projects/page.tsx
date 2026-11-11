import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { CallToAction } from "@/components/sections/CallToAction";

export const metadata = pageMetadata(
  "Projects",
  "Browse architecture, interior design, landscape, construction, mechanical drawings, architectural drawings and 3D visualisation projects by XYZ.Ltd.",
  "/projects"
);

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our projects."
        description="Illustrative sample projects shown until verified XYZ.Ltd projects are supplied."
        crumbs={[{ label: "Projects" }]}
      />
      <section className="bg-charcoal py-20 sm:py-28">
        <div className="container-x">
          <ProjectGrid projects={projects} />
        </div>
      </section>
      <CallToAction />
    </>
  );
}
