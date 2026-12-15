import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

// Build-log posts live as Markdown in content/log/. Each post carries its own
// short versions for other platforms (social.*) so one file feeds the site,
// LinkedIn, Facebook, Instagram and X. Validation THROWS: a malformed post
// fails `next build` instead of shipping a half-broken page.

const LOG_DIR = path.join(process.cwd(), "content", "log");

import { CAUSES, OUTCOMES, X_LIMIT, type Cause, type LogPost, type Outcome, type Social } from "./log-shared";
export * from "./log-shared";

function fail(file: string, msg: string): never {
  throw new Error(`content/log/${file}: ${msg}`);
}

function str(file: string, data: Record<string, unknown>, key: string): string {
  const v = data[key];
  // gray-matter turns unquoted YYYY-MM-DD into a Date; accept it for `date`.
  if (key === "date" && v instanceof Date) return v.toISOString().slice(0, 10);
  if (typeof v !== "string" || !v.trim()) fail(file, `missing or empty "${key}"`);
  return v.trim();
}

/** Validate one post's source. Exported so tests can check the rules without files. */
export function parsePostSource(file: string, raw: string): LogPost {
  const { data, content } = matter(raw);

  const date = str(file, data, "date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(file, `"date" must be YYYY-MM-DD, got "${date}"`);

  const outcome = str(file, data, "outcome") as Outcome;
  if (!OUTCOMES.includes(outcome)) fail(file, `"outcome" must be one of ${OUTCOMES.join(", ")}`);
  const cause = str(file, data, "cause") as Cause;
  if (!CAUSES.includes(cause)) fail(file, `"cause" must be one of ${CAUSES.join(", ")}`);

  const s = data.social;
  if (!s || typeof s !== "object") fail(file, `missing "social" block`);
  const sd = s as Record<string, unknown>;
  const social: Social = {
    x: str(file, sd, "x"),
    linkedin: str(file, sd, "linkedin"),
    instagram: str(file, sd, "instagram"),
    facebook: str(file, sd, "facebook"),
  };
  // X counts every URL as 23 chars, but we append the post link ourselves, so
  // the text itself must leave room for " " + a 23-char link.
  if (social.x.length > X_LIMIT - 24) {
    fail(file, `"social.x" is ${social.x.length} chars; max ${X_LIMIT - 24} (room is kept for the post link)`);
  }

  if (!content.trim()) fail(file, "post body is empty");

  return {
    slug: file.replace(/\.md$/, ""),
    title: str(file, data, "title"),
    date,
    summary: str(file, data, "summary"),
    project: str(file, data, "project"),
    outcome,
    cause,
    rule: str(file, data, "rule"),
    social,
    body: content,
  };
}

let cache: LogPost[] | null = null;

export function getAllPosts(): LogPost[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  if (!fs.existsSync(LOG_DIR)) return [];
  const posts = fs
    .readdirSync(LOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parsePostSource(f, fs.readFileSync(path.join(LOG_DIR, f), "utf8")))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug < b.slug ? 1 : -1));
  cache = posts;
  return posts;
}

export function getPost(slug: string): LogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

/** The posts either side of this one in time: `earlier` happened before it, `later` after. */
export function getNeighbours(slug: string): { earlier?: LogPost; later?: LogPost } {
  const posts = getAllPosts(); // newest first
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) return {};
  return { earlier: posts[i + 1], later: i > 0 ? posts[i - 1] : undefined };
}

/** The very first post: where the log begins. */
export function getGenesis(): LogPost | undefined {
  const posts = getAllPosts();
  return posts[posts.length - 1];
}

export function renderMarkdown(md: string): string {
  // Posts are written by the owner in this repo, not by visitors, so the HTML
  // marked produces is trusted content.
  return marked.parse(md, { async: false, gfm: true }) as string;
}

