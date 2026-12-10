import { ArrowUpRight, BookOpen, Bot, CarTaxiFront, PoundSterling } from "lucide-react";

// Status labels are deliberately literal. Update them when reality changes:
// nothing here should claim more than is true today.
const products = [
  {
    icon: CarTaxiFront,
    name: "Patch Access",
    tagline: "Booking and dispatch for small private-hire operators",
    body: "Web app, customer and staff apps for Android and iOS, a driver portal and an admin desk, on one multi-tenant codebase. I use it every day as my own job log and weekly earnings breakdown.",
    status: ["Live on the web", "iOS in TestFlight", "Public bookings paused"],
    href: "https://www.patchaccess.uk",
    stack: "Next.js, FastAPI, Supabase, Capacitor",
  },
  {
    icon: PoundSterling,
    name: "Brass",
    tagline: "Money app for UK self-employed people",
    body: "Bank feeds through open banking, business/personal splitting, income tax and Class 4 NI estimates, and savings and investments in one view.",
    status: ["Native app in development", "HMRC MTD in sandbox"],
    stack: "Expo, Next.js, Supabase, TrueLayer",
  },
  {
    icon: BookOpen,
    name: "Lang",
    tagline: "AI-tutored Japanese, built for one learner first: me",
    body: "Kana with stroke tracing, structured units, belt-style exams, and voice conversation with an AI tutor. I'm using it to get ready for a trip to Japan in 2027.",
    status: ["Personal Android app", "Used daily"],
    stack: "Next.js, Claude, Grok, speech-to-text",
  },
  {
    icon: Bot,
    name: "G and the Roundtable",
    tagline: "A private AI setup on my own hardware",
    body: "G is an assistant on a local LLM, reachable from the desktop and Telegram, with my notes as its memory. The Roundtable is a set of agent 'chambers' with fixed roles and hand-offs I approve.",
    status: ["Private", "Runs at home"],
    stack: "Ollama, Python, Telegram",
  },
];

export default function Products() {
  return (
    <section id="products" className="bg-surface py-16 md:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-ink">
          Real software, in real use.
        </h2>
        <p className="mt-4 text-lg text-muted max-w-2xl">
          Everything here sits under one name, HiveForge. The status on each
          piece is where it actually is today, not where I hope it&apos;ll be.
        </p>

        <div className="mt-12 grid md:grid-cols-2 border border-line bg-line gap-px">
          {products.map((p) => {
            const Icon = p.icon;
            return (
              <article key={p.name} className="bg-surface p-7 md:p-8 flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-medium text-ink flex items-center gap-2">
                    <Icon size={18} className="text-gold shrink-0" aria-hidden="true" />
                    {p.name}
                  </h3>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-gold hover:underline shrink-0"
                    >
                      Visit <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
                <p className="mt-2 text-ink">{p.tagline}</p>
                <p className="mt-3 text-muted leading-relaxed flex-1">{p.body}</p>
                <p className="mt-5 text-sm text-ink">{p.status.join(", ")}</p>
                <p className="mt-2 text-sm text-faint">{p.stack}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
