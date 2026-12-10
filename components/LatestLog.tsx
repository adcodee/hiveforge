import Link from "next/link";
import LogCard from "@/components/LogCard";
import { getAllPosts } from "@/lib/log";

// The newest entry is already the ticket in the hero, so this starts from
// the one before it, and stays hidden until there is one.
export default function LatestLog() {
  const posts = getAllPosts();
  const earlier = posts.slice(1, 6);
  if (earlier.length === 0) return null;

  return (
    <section id="log" className="scroll-mt-20 bg-field py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            The run sheet
          </h2>
          <Link href="/log" className="font-semibold text-gold hover:underline">
            All {posts.length} {posts.length === 1 ? "entry" : "entries"}
          </Link>
        </div>
        <div className="mt-8 border-t border-line">
          {earlier.map((post) => (
            <LogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
