import { test } from "node:test";
import assert from "node:assert/strict";
import { getAllPosts, getGenesis, getNeighbours, parsePostSource } from "../lib/log";

function post(overrides: Record<string, string> = {}, body = "The post body.") {
  const f = {
    title: '"A title"',
    date: "2026-12-11",
    summary: '"A summary."',
    project: "Patch Access",
    outcome: "broke",
    cause: "both",
    rule: '"A rule."',
    ...overrides,
  };
  const social = overrides.__social ?? `social:
  x: "Short X text"
  linkedin: "LinkedIn text"
  instagram: "Instagram text"
  facebook: "Facebook text"`;
  const lines = Object.entries(f)
    .filter(([k, v]) => !k.startsWith("__") && v !== "__omit")
    .map(([k, v]) => `${k}: ${v}`);
  return `---\n${lines.join("\n")}\n${social}\n---\n${body}\n`;
}

test("a valid post parses", () => {
  const p = parsePostSource("2026-12-11-test.md", post());
  assert.equal(p.slug, "2026-12-11-test");
  assert.equal(p.date, "2026-12-11");
  assert.equal(p.outcome, "broke");
  assert.equal(p.social.x, "Short X text");
});

test("an unknown outcome fails with the file name", () => {
  assert.throws(() => parsePostSource("bad.md", post({ outcome: "exploded" })), /bad\.md.*outcome/);
});

test("an unknown cause fails", () => {
  assert.throws(() => parsePostSource("bad.md", post({ cause: "aliens" })), /cause/);
});

test("a missing required field fails", () => {
  for (const field of ["title", "summary", "project", "rule"]) {
    assert.throws(() => parsePostSource("bad.md", post({ [field]: "__omit" })), new RegExp(field), field);
  }
});

test("a bad date fails", () => {
  assert.throws(() => parsePostSource("bad.md", post({ date: '"11/12/2026"' })), /date/);
});

test("a missing social block fails", () => {
  assert.throws(() => parsePostSource("bad.md", post({ __social: "" })), /social/);
});

test("X text that leaves no room for the link fails", () => {
  const long = "x".repeat(257);
  const social = `social:
  x: "${long}"
  linkedin: "a"
  instagram: "a"
  facebook: "a"`;
  assert.throws(() => parsePostSource("bad.md", post({ __social: social })), /social\.x/);
});

test("an empty body fails", () => {
  assert.throws(() => parsePostSource("bad.md", post({}, "   ")), /body/);
});

test("every real post in content/log is valid", () => {
  const posts = getAllPosts();
  assert.ok(posts.length > 0);
  for (let i = 1; i < posts.length; i++) assert.ok(posts[i - 1].date >= posts[i].date, "newest first");
});

test("genesis is the oldest post and reading in order walks every post once", () => {
  const posts = getAllPosts(); // newest first
  const genesis = getGenesis();
  assert.ok(genesis);
  assert.equal(genesis.slug, posts[posts.length - 1].slug);
  assert.equal(getNeighbours(genesis.slug).earlier, undefined, "nothing before the start");
  const walked: string[] = [];
  let at: string | undefined = genesis.slug;
  while (at) {
    walked.push(at);
    at = getNeighbours(at).later?.slug;
  }
  assert.deepEqual(walked, posts.map((p) => p.slug).reverse(), "Next walks oldest to newest");
  assert.equal(getNeighbours(posts[0].slug).later, undefined, "nothing after the latest");
  assert.deepEqual(getNeighbours("no-such-post"), {});
});
