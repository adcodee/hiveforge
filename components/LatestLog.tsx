import { ArrowRight } from "lucide-react";
import LogCard from "@/components/LogCard";
import { getAllPosts } from "@/lib/log";

export default function LatestLog() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="log" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="text-hive-orange font-semibold text-sm uppercase tracking-wider mb-3">
              Latest from the log
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-forge-black tracking-tight">
              What shipped. What broke.
            </h2>
          </div>
          <a
            href="/log"
            className="group inline-flex items-center gap-1 font-semibold text-hive-orange hover:underline"
          >
            All posts <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {posts.map((post) => (
            <LogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
