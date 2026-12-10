import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Lightbulb } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import CookieBanner from "@/components/CookieBanner";
import { OutcomeBadge } from "@/components/LogCard";
import { formatDate, getAllPosts, getPost, renderMarkdown } from "@/lib/log";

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

  return (
    <main>
      <Navbar />
      <article className="pt-28 pb-20 md:pt-36">
        <div className="max-w-2xl mx-auto px-5">
          <Link
            href="/log"
            className="inline-flex items-center gap-1 text-sm font-semibold text-forge-black/50 hover:text-hive-orange mb-8"
          >
            <ArrowLeft size={14} /> All posts
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-4 text-sm text-forge-black/50">
            <OutcomeBadge outcome={post.outcome} />
            <span className="font-semibold text-forge-black/70">{post.project}</span>
            <span>·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-forge-black tracking-tight leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-lg text-forge-black/60 mb-10">{post.summary}</p>

          <div className="post-body" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />

          <aside className="mt-12 rounded-2xl border border-hive-orange/30 bg-hive-orange/5 p-6">
            <div className="flex items-center gap-2 text-hive-orange font-bold text-sm uppercase tracking-wider mb-3">
              <Lightbulb size={16} /> The rule I added
            </div>
            <p className="text-forge-black font-semibold mb-3">{post.rule}</p>
            <p className="text-sm text-forge-black/50">
              Whose fault: <span className="font-semibold text-forge-black/70">{CAUSE_LABEL[post.cause]}</span>
            </p>
          </aside>
        </div>
      </article>
      <Footer />
      <ChatWidget />
      <CookieBanner />
    </main>
  );
}
