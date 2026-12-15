import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import CookieBanner from "@/components/CookieBanner";
import { OutcomeBadge } from "@/components/LogCard";
import { formatDate, getAllPosts, getGenesis, getNeighbours, getPost, renderMarkdown } from "@/lib/log";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} — HiveForge build log`,
    description: post.summary,
    alternates: { canonical: `/log/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      url: `/log/${post.slug}`,
      siteName: "HiveForge",
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary },
  };
}

const CAUSE_LABEL: Record<string, string> = {
  me: "Me",
  ai: "The AI",
  both: "Both of us",
  "n/a": "Nobody (yet)",
};

export default async function LogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const { earlier, later } = getNeighbours(post.slug);
  const genesis = getGenesis();

  return (
    <main>
      <Navbar />
      <article className="bg-field pb-20 pt-28">
        <div className="mx-auto max-w-2xl px-5">
          <Link href="/log" className="mb-8 inline-block text-sm font-bold text-muted hover:text-ink">
            All posts
          </Link>

          <div className="mb-4 mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
            <OutcomeBadge outcome={post.outcome} />
            <span className="font-bold text-ink">{post.project}</span>
            <time dateTime={post.date} className="text-muted">
              {formatDate(post.date)}
            </time>
          </div>

          <h1 className="font-display text-3xl font-medium leading-tight tracking-tight text-ink md:text-5xl">
            {post.title}
          </h1>
          <p className="mb-10 mt-4 text-lg leading-relaxed text-muted">{post.summary}</p>

          <div className="post-body" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />

          <aside className="mt-12 border-l-2 border-gold pl-5">
            <p className="font-display text-xl font-medium text-ink">The rule I added</p>
            <p className="mt-3 font-bold text-ink">{post.rule}</p>
            <p className="mt-3 text-sm text-muted">
              Whose fault: <span className="font-bold text-ink">{CAUSE_LABEL[post.cause]}</span>
            </p>
          </aside>

          <nav aria-label="Read in order" className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {earlier ? (
              <Link href={`/log/${earlier.slug}`} className="group block">
                <span className="text-sm text-muted">← Earlier</span>
                <span className="mt-1 block font-bold text-ink group-hover:text-gold">{earlier.title}</span>
              </Link>
            ) : (
              <span className="text-sm text-muted">This is where the log starts.</span>
            )}
            {later ? (
              <Link href={`/log/${later.slug}`} className="group block sm:text-right">
                <span className="text-sm text-muted">Next →</span>
                <span className="mt-1 block font-bold text-ink group-hover:text-gold">{later.title}</span>
              </Link>
            ) : (
              <span className="text-sm text-muted sm:text-right">This is the latest post.</span>
            )}
          </nav>
          {genesis && genesis.slug !== post.slug && (
            <p className="mt-6 text-sm">
              <Link href={`/log/${genesis.slug}`} className="font-bold text-muted underline underline-offset-2 hover:text-gold">
                Genesis: read from the very first post
              </Link>
            </p>
          )}
        </div>
      </article>
      <Footer />
      <ChatWidget />
      <CookieBanner />
    </main>
  );
}
