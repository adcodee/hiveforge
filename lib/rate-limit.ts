import "server-only";
import { isIP } from "node:net";

// Per-IP sliding-window rate limiter, ported from Lang (~/Code/lang/lib/ai/guard.ts,
// where the reasoning behind each choice is written up in full).
//
// Honest limits: the Map lives in one serverless instance, so this is a cap on a
// single source hammering one instance, not a global limit. The real ceiling on
// spend is the monthly cap in the xAI console. Never describe this as "secured".

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSec: number;
}

const MAX_TRACKED_KEYS = 5000;
const MAX_IP_KEY_CHARS = 45;
const UNPARSEABLE_IP_KEY = "invalid";
const LOCAL_IP_KEY = "local";

export function createLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  let lastPruneMs = 0;

  const pruneExpired = (now: number) => {
    const cutoff = now - windowMs;
    for (const [ip, times] of hits) {
      const live = times.filter((t) => t > cutoff);
      if (live.length === 0) hits.delete(ip);
      else hits.set(ip, live);
    }
  };

  return {
    check(ip: string, now = Date.now()): RateLimitResult {
      if (now - lastPruneMs >= windowMs) {
        pruneExpired(now);
        lastPruneMs = now;
      }
      const cutoff = now - windowMs;
      const existing = hits.get(ip);
      const times = (existing ?? []).filter((t) => t > cutoff);

      // Only a new key can grow the Map; keep it bounded under an address spray.
      if (!existing && hits.size >= MAX_TRACKED_KEYS) {
        pruneExpired(now);
        lastPruneMs = now;
        while (hits.size >= MAX_TRACKED_KEYS) {
          const oldest = hits.keys().next();
          if (oldest.done) break;
          hits.delete(oldest.value);
        }
      }

      if (times.length >= max) {
        const retryAfterSec = Math.max(1, Math.ceil((times[0] + windowMs - now) / 1000));
        hits.set(ip, times);
        return { allowed: false, retryAfterSec };
      }
      times.push(now);
      hits.set(ip, times);
      return { allowed: true, retryAfterSec: 0 };
    },
  };
}

function expandIpv6Hextets(addr: string): string[] | null {
  const parts = addr.split("::");
  if (parts.length > 2) return null;
  const pad = (h: string) => h.padStart(4, "0");
  const head = parts[0].length > 0 ? parts[0].split(":").map(pad) : [];
  if (parts.length === 1) return head.length === 8 ? head : null;
  const tail = parts[1].length > 0 ? parts[1].split(":").map(pad) : [];
  const fill = 8 - head.length - tail.length;
  if (fill < 0) return null;
  return [...head, ...new Array<string>(fill).fill("0000"), ...tail];
}

/** IPv6 collapses to its /64 (the unit a caller is actually handed); junk shares one bucket. */
export function normalizeIpKey(raw: string): string {
  let value = raw.trim();
  if (value.length === 0 || value.length > MAX_IP_KEY_CHARS * 2) return UNPARSEABLE_IP_KEY;
  const bracketed = /^\[([^\]]+)\](?::\d{1,5})?$/.exec(value);
  if (bracketed) value = bracketed[1];
  if (value.split(":").length === 2) {
    const [host] = value.split(":");
    if (isIP(host) === 4) value = host;
  }
  if (value.length > MAX_IP_KEY_CHARS) return UNPARSEABLE_IP_KEY;
  const family = isIP(value);
  if (family === 4) return value;
  if (family !== 6) return UNPARSEABLE_IP_KEY;
  const lower = value.toLowerCase();
  if (lower.startsWith("::ffff:") && lower.includes(".")) {
    const embedded = lower.slice(lower.lastIndexOf(":") + 1);
    if (isIP(embedded) === 4) return embedded;
  }
  const hextets = expandIpv6Hextets(lower);
  if (!hextets) return UNPARSEABLE_IP_KEY;
  return `${hextets.slice(0, 4).join(":")}::/64`;
}

/** Vercel's own single-valued headers first; x-forwarded-for read from the right. */
export function clientIpFromHeaders(headers: Headers): string {
  const trusted = headers.get("x-vercel-forwarded-for") ?? headers.get("x-real-ip");
  if (trusted && trusted.trim().length > 0) return normalizeIpKey(trusted);
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const entries = forwarded.split(",").map((e) => e.trim()).filter(Boolean);
    const rightmost = entries[entries.length - 1];
    if (rightmost) return normalizeIpKey(rightmost);
  }
  return LOCAL_IP_KEY;
}
