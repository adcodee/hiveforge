import type { MetadataRoute } from "next";
import { getAllPosts, SITE_URL } from "@/lib/log";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts[0]?.date ? new Date(`${posts[0].date}T12:00:00Z`) : new Date();
  return [
    { url: SITE_URL, lastModified: latest, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/log`, lastModified: latest, changeFrequency: "weekly", priority: 0.9 },
    ...posts.map((p) => ({
      url: `${SITE_URL}/log/${p.slug}`,
      lastModified: new Date(`${p.date}T12:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
