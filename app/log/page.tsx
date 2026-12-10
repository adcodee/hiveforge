import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import CookieBanner from "@/components/CookieBanner";
import LogList from "@/components/LogList";
import { getAllPosts } from "@/lib/log";

export const metadata: Metadata = {
  title: "Build log — HiveForge",
  description:
    "The honest build log: what shipped, what broke, whether it was me or the AI, and the rule I added so it doesn't happen twice.",
  alternates: {
    canonical: "/log",
    types: { "application/rss+xml": "/log/rss.xml" },
  },
};

export default function LogIndex() {
  // Only what the cards need goes to the client; bodies stay on the server.
  const posts = getAllPosts().map((p) => ({ ...p, body: "" }));

  return (
    <main>
      <Navbar />
      <section className="min-h-screen bg-field pb-20 pt-28">
        <div className="mx-auto max-w-7xl px-5">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-ink md:text-6xl">
            What shipped. What broke. Whose fault.
          </h1>
          <p className="mb-10 mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">
            Every post ends with the rule I added so the same mistake doesn&apos;t
            happen twice.{" "}
            <a href="/log/rss.xml" className="font-bold text-ink underline underline-offset-2">
              RSS feed
            </a>
          </p>
          <LogList posts={posts} />
        </div>
      </section>
      <Footer />
      <ChatWidget />
      <CookieBanner />
    </main>
  );
}
