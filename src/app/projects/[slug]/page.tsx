import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { MediaImage } from "@/components/ui/MediaImage";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { CallToAction } from "@/components/sections/CallToAction";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata(p.title, p.summary, `/projects/${p.slug}`);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];

  const details = [
    { label: "Category", value: project.category },
    { label: "Location", value: project.location },
    { label: "Status", value: project.status },
  ];

  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        crumbs={[{ label: "Projects", href: "/projects" }, { label: project.title }]}
      />
      <section className="bg-ink py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="group">
            <MediaImage media={project.media} className="aspect-[4/3] border border-gold/30" priority sizes="(min-width:1024px) 60vw, 100vw" />
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="divide-y divide-white/10 border-y border-white/10">
              {details.map((d) => (
                <div key={d.label} className="flex justify-between gap-6 py-4 text-sm">
                  <dt className="uppercase tracking-[0.2em] text-gold">{d.label}</dt>
                  <dd className="text-right text-white">{d.value}</dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-10 font-[family-name:var(--font-display)] text-3xl font-semibold uppercase tracking-wide text-white">Overview</h2>
            <p className="mt-4 leading-relaxed text-mist">{project.description}</p>
            <h2 className="mt-8 font-[family-name:var(--font-display)] text-3xl font-semibold uppercase tracking-wide text-white">Design concept</h2>
            <p className="mt-4 leading-relaxed text-mist">{project.concept}</p>
            <p className="mt-8 border-l-2 border-gold pl-4 text-xs leading-relaxed text-mist/80">
              Illustrative sample. This entry demonstrates how a project will be presented and is not a verified XYZ.Ltd project.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact">Discuss a Similar Project</ButtonLink>
            </div>
          </Reveal>
        </div>

        {project.gallery.length > 0 && (
          <div className="container-x mt-20">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold uppercase tracking-wide text-white">Gallery</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {project.gallery.map((m, i) => (
                <Reveal as="li" key={i} delay={i * 0.08} className="group">
                  <MediaImage media={m} className="aspect-[16/10] border border-white/10" />
                </Reveal>
              ))}
            </ul>
          </div>
        )}

        <nav aria-label="More projects" className="container-x mt-20 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <Link href={`/projects/${prev.slug}`} className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.15em] text-white hover:text-gold-warm">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            {prev.title}
          </Link>
          <Link href={`/projects/${next.slug}`} className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.15em] text-white hover:text-gold-warm sm:justify-end">
            {next.title}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </nav>
      </section>
      <CallToAction />
    </>
  );
}
