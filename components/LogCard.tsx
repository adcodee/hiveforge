import Link from "next/link";
import type { Cause, LogPost, Outcome } from "@/lib/log-shared";
import { formatDate } from "@/lib/log-shared";

const OUTCOME_CLASS: Record<Outcome, string> = {
  shipped: "outcome outcome-shipped",
  broke: "outcome outcome-broke",
  fixed: "outcome outcome-fixed",
};

const CAUSE_LABEL: Record<Cause, string> = { me: "Mine", ai: "The AI's", both: "Both of us", "n/a": "Nobody (yet)" };

export function OutcomeBadge({ outcome }: { outcome: Outcome }) {
  return <span className={OUTCOME_CLASS[outcome]}>{outcome}</span>;
}

/** One row of the run sheet: date, what happened, outcome and whose fault. */
export default function LogCard({ post }: { post: LogPost }) {
  return (
    <Link
      href={`/log/${post.slug}`}
      className="group relative grid gap-x-8 gap-y-2 border-b border-line py-6 pl-5 md:grid-cols-[8rem_minmax(0,1fr)_11rem] hover:bg-surface"
    >
      <span className={`absolute inset-y-6 left-0 w-1 bar-${post.outcome}`} aria-hidden="true" />
      <div className="text-sm tabular-nums text-faint">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <p className="text-muted">{post.project}</p>
      </div>
      <div>
        <h3 className="font-display text-xl font-medium text-ink group-hover:text-gold">{post.title}</h3>
        <p className="mt-1 max-w-[62ch] leading-relaxed text-muted">{post.summary}</p>
        <p className="mt-2 max-w-[62ch] text-sm text-ink">
          <span className="text-faint">Rule added: </span>
          {post.rule}
        </p>
      </div>
      <div className="flex flex-row items-start gap-3 text-sm md:flex-col md:gap-1.5">
        <OutcomeBadge outcome={post.outcome} />
        <span className="text-muted">
          <span className="text-faint">Fault: </span>
          {CAUSE_LABEL[post.cause]}
        </span>
      </div>
    </Link>
  );
}
