import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="Error 404" title="Page not found." description="The page you are looking for does not exist or has moved." />
      <section className="bg-ink py-20">
        <div className="container-x flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/projects" variant="outline" arrow={false}>
            View Projects
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
