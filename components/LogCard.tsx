import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LogPost, Outcome } from "@/lib/log-shared";
import { formatDate } from "@/lib/log-shared";

const OUTCOME_STYLE: Record<Outcome, string> = {
  shipped: "bg-green-50 text-green-700 border-green-200",
  broke: "bg-red-50 text-red-700 border-red-200",
  fixed: "bg-amber-50 text-amber-700 border-amber-200",
};

export function OutcomeBadge({ outcome }: { outcome: Outcome }) {
  return (
    <span
      className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${OUTCOME_STYLE[outcome]}`}
    >
      {outcome}
    </span>
  );
}

export default function LogCard({ post }: { post: LogPost }) {
  return (
    <Link
      href={`/log/${post.slug}`}
      className="group block h-full bg-white border border-gray-100 rounded-2xl p-6 hover:border-hive-orange/40 hover:shadow-lg transition-all"
    >
      <div className="flex items-center gap-2 mb-3 text-xs text-forge-black/40">
        <OutcomeBadge outcome={post.outcome} />
        <span className="font-semibold text-forge-black/60">{post.project}</span>
        <span>·</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>
      <h3 className="text-lg font-bold text-forge-black mb-2 group-hover:text-hive-orange transition-colors">
        {post.title}
      </h3>
      <p className="text-sm text-forge-black/60 leading-relaxed mb-4">{post.summary}</p>
      <span className="inline-flex items-center gap-1 text-sm font-semibold text-hive-orange">
        Read <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </span>
    </Link>
  );
}
