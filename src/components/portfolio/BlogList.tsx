"use client";

import { useMemo, useState } from "react";
import type { Post } from "@/types";
import { blogCategories } from "@/data/blog";
import { PostCard } from "./PostCard";
import { cn } from "@/lib/utils";

export function BlogList({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState<string>("All");
  const visible = useMemo(() => (active === "All" ? posts : posts.filter((p) => p.category === active)), [active, posts]);

  return (
    <div>
      <div role="group" aria-label="Filter articles by category" className="mb-12 flex flex-wrap gap-2.5">
        {["All", ...blogCategories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={cn(
              "min-h-11 rounded-full border px-5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-all",
              active === c ? "border-gold bg-gold text-ink" : "border-white/20 text-white hover:border-gold-warm hover:text-gold-warm"
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {visible.map((p) => (
          <li key={p.slug}>
            <PostCard post={p} />
          </li>
        ))}
      </ul>
      {visible.length === 0 && <p className="text-mist">No articles in this category yet.</p>}
    </div>
  );
}
