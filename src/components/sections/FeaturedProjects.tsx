import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedProjects() {
  return (
    <section className="bg-charcoal py-24 sm:py-32" aria-labelledby="featured-projects">
      <div className="container-x">
        <SectionHeading eyebrow="Portfolio" title="Our selected projects." description="Sample projects shown for illustration. They will be replaced by verified XYZ.Ltd work as it is supplied." />
        <div className="mt-12">
          <ProjectGrid projects={projects} limit={6} />
        </div>
        <Reveal className="mt-14 text-center">
          <ButtonLink href="/projects" variant="outline">
            View All Projects
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
