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
      <section className="pt-28 pb-20 md:pt-36 bg-gray-50/60 min-h-screen">
        <div className="max-w-5xl mx-auto px-5">
          <p className="text-hive-orange font-semibold text-sm uppercase tracking-wider mb-3">
            Build log
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-forge-black tracking-tight mb-4">
            What shipped. What broke. Whose fault.
          </h1>
          <p className="text-lg text-forge-black/60 max-w-2xl mb-10">
            Every post ends with the rule I added so the same mistake doesn&apos;t
            happen twice.{" "}
            <a href="/log/rss.xml" className="underline hover:text-hive-orange">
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
