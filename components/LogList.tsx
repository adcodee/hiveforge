"use client";

import { useState } from "react";
import LogCard from "@/components/LogCard";
import type { LogPost } from "@/lib/log-shared";

// Client-side project filter so /log stays a static page (the Markdown is
// read once at build time; nothing touches the filesystem on Vercel).
export default function LogList({ posts }: { posts: LogPost[] }) {
  const [project, setProject] = useState<string | null>(null);
  const projects = Array.from(new Set(posts.map((p) => p.project))).sort();
  const shown = project ? posts.filter((p) => p.project === project) : posts;

  const chip = (active: boolean) =>
    `text-sm font-semibold px-4 py-1.5 rounded-full border transition-colors ${
      active
        ? "bg-hive-orange text-white border-hive-orange"
        : "border-gray-200 text-forge-black/60 hover:border-hive-orange hover:text-hive-orange"
    }`;

  if (posts.length === 0) return <p className="text-forge-black/50">No posts yet.</p>;

  return (
    <>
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
      <div className="grid md:grid-cols-2 gap-5">
        {shown.map((post) => (
          <LogCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}
