import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/data/blog";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { MediaImage } from "@/components/ui/MediaImage";
import { PostCard } from "@/components/portfolio/PostCard";
import { CallToAction } from "@/components/sections/CallToAction";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata(post.title, post.excerpt, `/blog/${post.slug}`);
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        crumbs={[{ label: "Blog", href: "/blog" }, { label: post.category }]}
      />
      <article className="bg-paper py-20 text-ink sm:py-24">
        <div className="container-x max-w-3xl">
          <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.2em] text-ink/60">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
            <span className="rounded-full bg-gold/15 px-3 py-1 font-semibold text-gold">Sample content</span>
          </div>
          <MediaImage media={post.media} className="mt-8 aspect-[16/9]" badge={false} />
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-ink/80">
            {post.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <p className="mt-10 border-l-2 border-gold pl-4 text-sm text-ink/60">
            This is sample educational content provided to demonstrate the blog structure. It will be replaced by articles authored by XYZ.Ltd.
          </p>
          <Link href="/blog" className="mt-10 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold hover:text-ink">
            &larr; Back to all articles
          </Link>
        </div>
      </article>
      <section className="bg-charcoal py-20">
        <div className="container-x">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold uppercase tracking-wide text-white">More insights</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
