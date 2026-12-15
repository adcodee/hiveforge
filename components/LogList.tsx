"use client";

import Link from "next/link";
import { useState } from "react";
import LogCard from "@/components/LogCard";
import type { LogPost } from "@/lib/log-shared";

// Client-side project filter so /log stays a static page (the Markdown is
// read once at build time; nothing touches the filesystem on Vercel).
export default function LogList({ posts }: { posts: LogPost[] }) {
  const [project, setProject] = useState<string | null>(null);
  const [oldestFirst, setOldestFirst] = useState(false); // newest first unless he asks to read from the start
  const projects = Array.from(new Set(posts.map((p) => p.project))).sort();
  const filtered = project ? posts.filter((p) => p.project === project) : posts;
  const shown = oldestFirst ? [...filtered].reverse() : filtered;
  const genesis = posts[posts.length - 1]; // posts arrive newest first

  const chip = (active: boolean) =>
    `text-sm font-medium px-3 py-1.5 border ${
      active
        ? "bg-gold-fill text-gold-ink border-gold-fill"
        : "border-line text-muted hover:border-gold hover:text-gold"
    }`;

  if (posts.length === 0) return <p className="text-muted">No posts yet.</p>;

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 mb-4" role="group" aria-label="Order">
        <button type="button" onClick={() => setOldestFirst(false)} className={chip(!oldestFirst)} aria-pressed={!oldestFirst}>
          Newest first
        </button>
        <button type="button" onClick={() => setOldestFirst(true)} className={chip(oldestFirst)} aria-pressed={oldestFirst}>
          Oldest first
        </button>
        <Link href={`/log/${genesis.slug}`} className={`${chip(false)} ml-auto`} title={genesis.title}>
          Genesis: where it starts →
        </Link>
      </div>
      {projects.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter by project">
          <button type="button" onClick={() => setProject(null)} className={chip(!project)} aria-pressed={!project}>
            All
          </button>
          {projects.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProject(p)}
              className={chip(project === p)}
              aria-pressed={project === p}
            >
              {p}
            </button>
          ))}
        </div>
      )}
      <div className="border-t border-line">
        {shown.map((post) => (
          <LogCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}
