// Types and helpers shared by server code (lib/log.ts) and client components.
// No Node imports here, so client components can use it.

export const OUTCOMES = ["shipped", "broke", "fixed"] as const;
export const CAUSES = ["me", "ai", "both", "n/a"] as const;
export const X_LIMIT = 280;
export const SITE_URL = "https://hiveforge.co.uk";

export type Outcome = (typeof OUTCOMES)[number];
export type Cause = (typeof CAUSES)[number];

export interface Social {
  x: string;
  linkedin: string;
  instagram: string;
  facebook: string;
}

export interface LogPost {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  project: string;
  outcome: Outcome;
  cause: Cause;
  rule: string;
  social: Social;
  body: string; // raw Markdown
}

export function formatDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
