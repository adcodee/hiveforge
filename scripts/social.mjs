#!/usr/bin/env node
// Print a build-log post's per-platform text, ready to paste.
//   npm run social -- <slug>        (slug = file name without .md)
//   npm run social                  (lists slugs, newest first)
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const SITE = "https://hiveforge.co.uk";
const DIR = path.join(process.cwd(), "content", "log");
const X_LIMIT = 280;
const X_URL_LEN = 23; // X counts every link as 23 characters

const slugs = fs
  .readdirSync(DIR)
  .filter((f) => f.endsWith(".md"))
  .map((f) => f.replace(/\.md$/, ""))
  .sort()
  .reverse();

const slug = process.argv[2];
if (!slug) {
  console.log("Usage: npm run social -- <slug>\n\nPosts:");
  for (const s of slugs) console.log(`  ${s}`);
  process.exit(0);
}
if (!slugs.includes(slug)) {
  console.error(`No post "${slug}". Run \`npm run social\` to list them.`);
  process.exit(1);
}

const { data } = matter(fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8"));
const url = `${SITE}/log/${slug}`;
const social = data.social ?? {};

const line = "─".repeat(60);
for (const platform of ["x", "linkedin", "facebook", "instagram"]) {
  const text = String(social[platform] ?? "").trim();
  if (!text) {
    console.log(`\n${platform.toUpperCase()}: (missing)`);
    continue;
  }
  // Instagram captions can't hold clickable links, so point to the bio instead.
  const withLink =
    platform === "instagram" ? `${text}\n\nFull post: link in bio` : `${text}\n\n${url}`;
  let count = `${withLink.length} chars`;
  if (platform === "x") {
    const xLen = text.length + 1 + X_URL_LEN;
    count = `${xLen}/${X_LIMIT} as X counts it${xLen > X_LIMIT ? "  ⚠ TOO LONG" : ""}`;
  }
  console.log(`\n${line}\n${platform.toUpperCase()}  (${count})\n${line}\n${withLink}`);
}
console.log(`\n${line}`);
