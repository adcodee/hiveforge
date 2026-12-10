import { ArrowUpRight } from "lucide-react";

// Status is deliberately literal. Update it when reality changes: nothing
// here should claim more than is true today.
// on = true today, half = in progress, off = paused or private.
type State = "on" | "half" | "off";

const products: {
  name: string;
  tagline: string;
  body: string;
  status: [string, State][];
  stack: string;
  href?: string;
}[] = [
  {
    name: "Patch Access",
    tagline: "Booking and dispatch for small private-hire operators",
    body: "Web app, customer and staff apps for Android and iOS, a driver portal and an admin desk, on one multi-tenant codebase. I use it every day as my own job log and weekly earnings breakdown.",
    status: [
      ["Live on the web", "on"],
      ["iOS in TestFlight", "half"],
      ["Public bookings paused", "off"],
    ],
    stack: "Next.js, FastAPI, Supabase, Capacitor",
    href: "https://www.patchaccess.uk",
  },
  {
    name: "Brass",
    tagline: "Money app for UK self-employed people",
    body: "Bank feeds through open banking, business and personal splitting, income tax and Class 4 NI estimates, and savings and investments in one view.",
    status: [
      ["Native app in development", "half"],
      ["HMRC MTD in sandbox", "half"],
    ],
    stack: "Expo, Next.js, Supabase, TrueLayer",
  },
  {
    name: "Lang",
    tagline: "AI-tutored Japanese, built for one learner first: me",
    body: "Kana with stroke tracing, structured units, belt-style exams, and voice conversation with an AI tutor. I'm using it to get ready for a trip to Japan in 2027.",
    status: [
      ["Used daily", "on"],
      ["Personal Android app", "off"],
    ],
    stack: "Next.js, Claude, Grok, speech-to-text",
  },
  {
    name: "G and the Roundtable",
    tagline: "A private AI setup on my own hardware",
    body: "G is an assistant on a local LLM, reachable from the desktop and Telegram, with my notes as its memory. The Roundtable is a set of agent chambers with fixed roles and hand-offs I approve.",
    status: [
      ["Runs at home", "on"],
      ["Private", "off"],
    ],
    stack: "Ollama, Python, Telegram",
  },
];

const KEY: [State, string][] = [
  ["on", "True today"],
  ["half", "In progress"],
  ["off", "Paused or private"],
];

const SR_LABEL: Record<State, string> = { on: " (true today)", half: " (in progress)", off: " (paused or private)" };

function Diamond({ state }: { state: State }) {
  const cls = state === "on" ? "diamond diamond-on" : state === "half" ? "diamond diamond-half" : "diamond";
  return <span className={cls} aria-hidden="true" />;
}

export default function Products() {
  return (
    <section id="products" className="scroll-mt-20 bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Where each one actually is
            </h2>
            <p className="mt-3 max-w-[38rem] text-muted">
              Four things under one name. The status is today&apos;s, not the plan&apos;s.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-faint" aria-label="Key">
            {KEY.map(([state, label]) => (
              <li key={state} className="flex items-center gap-2">
                <Diamond state={state} />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-10 border-t border-line">
          {products.map((p) => (
            <li
              key={p.name}
              className="grid gap-x-10 gap-y-4 border-b border-line py-8 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)]"
            >
              <div>
                <h3 className="font-display text-2xl font-medium text-ink">{p.name}</h3>
                <p className="mt-1 text-ink">{p.tagline}</p>
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold hover:underline"
                  >
                    Visit patchaccess.uk <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
              <div>
                <p className="leading-relaxed text-muted">{p.body}</p>
                <p className="mt-3 text-sm text-faint">{p.stack}</p>
              </div>
              <ul className="space-y-2.5">
                {p.status.map(([label, state]) => (
                  <li key={label} className="flex items-center gap-3 text-ink">
                    <Diamond state={state} />
                    <span>
                      {label}
                      <span className="sr-only">{SR_LABEL[state]}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
