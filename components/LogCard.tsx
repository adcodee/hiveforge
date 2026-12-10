import Link from "next/link";
import type { LogPost, Outcome } from "@/lib/log-shared";
import { formatDate } from "@/lib/log-shared";

const OUTCOME_CLASS: Record<Outcome, string> = {
  shipped: "outcome outcome-shipped",
  broke: "outcome outcome-broke",
  fixed: "outcome outcome-fixed",
};

export function OutcomeBadge({ outcome }: { outcome: Outcome }) {
  return <span className={OUTCOME_CLASS[outcome]}>{outcome}</span>;
}

export default function LogCard({ post }: { post: LogPost }) {
  return (
    <Link
      href={`/log/${post.slug}`}
      className="group block h-full border border-line bg-field p-6 hover:bg-surface"
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-faint">
        <OutcomeBadge outcome={post.outcome} />
        <span className="text-muted">{post.project}</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>
      <h3 className="mt-3 text-lg font-medium text-ink group-hover:text-gold">
        {post.title}
      </h3>
      <p className="mt-2 text-sm text-muted leading-relaxed">{post.summary}</p>
      <span className="mt-4 inline-block text-sm font-semibold text-gold">Read</span>
    </Link>
  );
}
