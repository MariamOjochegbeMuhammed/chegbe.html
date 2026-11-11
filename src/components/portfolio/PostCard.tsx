import Link from "next/link";
import type { Post } from "@/types";
import { formatDate } from "@/lib/utils";
import { MediaImage } from "@/components/ui/MediaImage";
import { TextLink } from "@/components/ui/Button";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-white/10 bg-ink-2 transition-colors hover:border-gold/60">
      <Link href={`/blog/${post.slug}`} aria-label={post.title} tabIndex={-1}>
        <MediaImage media={post.media} className="aspect-[16/10]" badge={false} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
          {post.category} · <span className="text-mist">Sample content</span>
        </p>
        <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight text-white">
          <Link href={`/blog/${post.slug}`} className="hover:text-gold-warm">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-mist">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readingMinutes} min read</span>
        </div>
        <div className="mt-4">
          <TextLink href={`/blog/${post.slug}`}>Read Article</TextLink>
        </div>
      </div>
    </article>
  );
}
