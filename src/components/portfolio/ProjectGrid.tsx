"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { projectCategories } from "@/data/projects";
import { MediaImage } from "@/components/ui/MediaImage";
import { cn } from "@/lib/utils";

type Props = { projects: Project[]; limit?: number; tone?: "dark" | "light" };

export function ProjectGrid({ projects, limit, tone = "dark" }: Props) {
  const [active, setActive] = useState<(typeof projectCategories)[number]>("All Projects");

  const visible = useMemo(() => {
    const list = active === "All Projects" ? projects : projects.filter((p) => p.category === active);
    return limit ? list.slice(0, limit) : list;
  }, [active, projects, limit]);

  const available = useMemo(() => new Set(projects.map((p) => p.category)), [projects]);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2.5">
        {projectCategories
          .filter((c) => c === "All Projects" || available.has(c))
          .map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className={cn(
                "min-h-11 rounded-full border px-5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-all",
                active === c
                  ? "border-gold bg-gold text-ink"
                  : tone === "dark"
                    ? "border-white/20 text-white hover:border-gold-warm hover:text-gold-warm"
                    : "border-ink/25 text-ink hover:border-gold hover:text-gold"
              )}
            >
              {c}
            </button>
          ))}
      </div>

      <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
            >
              <Link href={`/projects/${p.slug}`} className="group relative block overflow-hidden border border-white/10 bg-ink-2">
                <MediaImage media={p.media} className="aspect-[4/5]" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold-light">{p.category}</p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-wide text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-mist opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-focus-visible:max-h-24 group-focus-visible:opacity-100">
                    {p.summary}
                  </p>
                </div>
                <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {visible.length === 0 && <p className="mt-10 text-mist">No projects in this category yet.</p>}
    </div>
  );
}
