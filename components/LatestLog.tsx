import LogCard from "@/components/LogCard";
import { getAllPosts } from "@/lib/log";

export default function LatestLog() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="log" className="bg-field py-16 md:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-ink">
            What shipped. What broke.
          </h2>
          <a href="/log" className="font-semibold text-gold hover:underline">
            All posts
          </a>
        </div>
        <div className={`mt-10 grid gap-4 ${posts.length > 1 ? "md:grid-cols-3" : ""}`}>
          {posts.map((post) => (
            <LogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
