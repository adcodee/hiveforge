import Link from "next/link";
import { getAllPosts } from "@/lib/log";
import { formatDate, type Cause, type Outcome } from "@/lib/log-shared";

const OUTCOME_LABEL: Record<Outcome, string> = { shipped: "Shipped", broke: "Broke", fixed: "Fixed" };
const CAUSE_LABEL: Record<Cause, string> = { me: "Mine", ai: "The AI's", both: "Both of us", "n/a": "Nobody (yet)" };

export default function Hero() {
  const latest = getAllPosts()[0];

  return (
    <section className="pt-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-20">
        <div>
          <h1 className="font-display text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[5.25rem]">
            Taxi driver building real software with AI&nbsp;agents.
          </h1>
          <div className="mt-8 max-w-[38rem] space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I drive a taxi in Wiltshire. The rest of the time I direct AI agents to build the software my trade runs on. Every change goes in the public log: what shipped, what broke, whose fault it was, and the rule I added so it doesn&apos;t happen twice.
            </p>
            <p>
              This site is the record. Patch Access is the live booking and dispatch system I use every day. The log shows the process, the failures, and the fixes. No agency language, no team, no degree — just the work.
            </p>
            <p>
              Open to project collaborations, grant applications, and early-stage conversations where the evidence is the work itself.
            </p>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/log"
              className="inline-flex items-center justify-center bg-gold-fill px-6 py-3 font-semibold text-gold-ink hover:opacity-90"
            >
              Read the build log
            </Link>
            <a
              href="#products"
              className="inline-flex items-center justify-center border border-line px-6 py-3 font-semibold text-ink hover:border-gold"
            >
              See what I&apos;ve built
            </a>
            <a
              href="mailto:adulegrant@hiveforge.co.uk"
              className="inline-flex items-center justify-center border border-gold px-6 py-3 font-semibold text-gold hover:bg-gold hover:text-gold-ink"
            >
              Get in touch
            </a>
          </div>
        </div>

        {latest && (
          <Link
            href={`/log/${latest.slug}`}
            className="ticket ticket-in group relative block bg-surface p-7 pl-9 sm:p-10 sm:pl-12"
            aria-label={`Latest log entry: ${latest.title}`}
          >
            <span className={`absolute inset-y-0 left-0 w-1.5 bar-${latest.outcome}`} aria-hidden="true" />
            <p className="text-sm text-faint">
              Latest entry, <time dateTime={latest.date}>{formatDate(latest.date)}</time>
            </p>
            <p className="mt-3 font-display text-3xl font-medium leading-tight text-ink group-hover:text-gold">
              {latest.title}
            </p>
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3.5 border-t border-line pt-6 text-base">
              <dt className="text-faint">Project</dt>
              <dd className="text-ink">{latest.project}</dd>
              <dt className="text-faint">Outcome</dt>
              <dd className="text-ink">{OUTCOME_LABEL[latest.outcome]}</dd>
              <dt className="text-faint">Whose fault</dt>
              <dd className="text-ink">{CAUSE_LABEL[latest.cause]}</dd>
              <dt className="text-faint">Rule added</dt>
              <dd className="text-ink">{latest.rule}</dd>
            </dl>
            <p className="mt-7 text-sm font-semibold text-gold">Read this entry</p>
          </Link>
        )}
      </div>
    </section>
  );
}
