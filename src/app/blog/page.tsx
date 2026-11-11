import { posts } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { BlogList } from "@/components/portfolio/BlogList";
import { CallToAction } from "@/components/sections/CallToAction";

export const metadata = pageMetadata(
  "Blog & Insights",
  "Insights on architecture, interior design, landscape design, construction and building technology from XYZ.Ltd.",
  "/blog"
);

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Blog & insights."
        description="Sample educational articles on design, construction and building technology."
        crumbs={[{ label: "Blog" }]}
      />
      <section className="bg-charcoal py-20 sm:py-28">
        <div className="container-x">
          <BlogList posts={posts} />
        </div>
      </section>
      <CallToAction />
    </>
  );
}
