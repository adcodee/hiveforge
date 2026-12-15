import { test } from "node:test";
import assert from "node:assert/strict";
import { clientIpFromHeaders, createLimiter, normalizeIpKey } from "../lib/rate-limit";

test("allows 20 requests in the window and blocks the 21st", () => {
  const limiter = createLimiter(20, 10 * 60 * 1000);
  const now = 1_000_000;
  for (let i = 0; i < 20; i++) assert.equal(limiter.check("1.2.3.4", now + i).allowed, true, `request ${i + 1}`);
  const blocked = limiter.check("1.2.3.4", now + 20);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec >= 1);
});

test("the window slides: requests are allowed again once old hits age out", () => {
  const limiter = createLimiter(2, 1000);
  assert.equal(limiter.check("a", 0).allowed, true);
  assert.equal(limiter.check("a", 10).allowed, true);
  assert.equal(limiter.check("a", 20).allowed, false);
  assert.equal(limiter.check("a", 1001).allowed, true);
});

test("separate IPs get separate buckets", () => {
  const limiter = createLimiter(1, 1000);
  assert.equal(limiter.check("1.1.1.1", 0).allowed, true);
  assert.equal(limiter.check("2.2.2.2", 0).allowed, true);
  assert.equal(limiter.check("1.1.1.1", 1).allowed, false);
});

test("IPv6 addresses in the same /64 share one bucket", () => {
  assert.equal(normalizeIpKey("2001:db8:1:1::1"), normalizeIpKey("2001:db8:1:1::ffff"));
  assert.notEqual(normalizeIpKey("2001:db8:1:1::1"), normalizeIpKey("2001:db8:1:2::1"));
});

test("IPv4 ports and IPv4-mapped IPv6 collapse to the plain IPv4", () => {
  assert.equal(normalizeIpKey("203.0.113.5:443"), "203.0.113.5");
  assert.equal(normalizeIpKey("::ffff:203.0.113.5"), "203.0.113.5");
});

test("junk and oversized values share one bucket instead of making new ones", () => {
  assert.equal(normalizeIpKey("not-an-ip"), normalizeIpKey("x".repeat(500)));
});

test("Vercel's own header wins over a forged x-forwarded-for", () => {
  const h = new Headers({ "x-vercel-forwarded-for": "198.51.100.7", "x-forwarded-for": "6.6.6.6" });
  assert.equal(clientIpFromHeaders(h), "198.51.100.7");
});

test("x-forwarded-for is read from the right (the trusted proxy's entry)", () => {
  const h = new Headers({ "x-forwarded-for": "6.6.6.6, 198.51.100.7" });
  assert.equal(clientIpFromHeaders(h), "198.51.100.7");
});
