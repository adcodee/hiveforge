import { ArrowUpRight, BookOpen, Bot, CarTaxiFront, PoundSterling } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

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
    stack: "Next.js · FastAPI · Supabase · Capacitor",
  },
  {
    icon: PoundSterling,
    name: "Brass",
    tagline: "Money app for UK self-employed people",
    body: "Bank feeds through open banking, business/personal splitting, income tax and Class 4 NI estimates, and savings and investments in one view.",
    status: ["Native app in development", "HMRC MTD in sandbox"],
    stack: "Expo · Next.js · Supabase · TrueLayer",
  },
  {
    icon: BookOpen,
    name: "Lang",
    tagline: "AI-tutored Japanese, built for one learner first: me",
    body: "Kana with stroke tracing, structured units, belt-style exams, and voice conversation with an AI tutor. I'm using it to get ready for a trip to Japan in 2027.",
    status: ["Personal Android app", "Used daily"],
    stack: "Next.js · Claude · Grok · speech-to-text",
  },
  {
    icon: Bot,
    name: "G and the Roundtable",
    tagline: "A private AI setup on my own hardware",
    body: "G is an assistant on a local LLM, reachable from the desktop and Telegram, with my notes as its memory. The Roundtable is a set of agent 'chambers' with fixed roles and hand-offs I approve.",
    status: ["Private", "Runs at home"],
    stack: "Ollama · Python · Telegram",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-20 md:py-28 bg-gray-50/60 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal>
          <p className="text-hive-orange font-semibold text-sm uppercase tracking-wider mb-3">
            What I&apos;ve built
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-forge-black tracking-tight mb-4">
            Real software, in real use.
          </h2>
          <p className="text-lg text-forge-black/60 max-w-2xl mb-12">
            Everything here sits under one name, HiveForge. The status on each
            card is where it actually is today, not where I hope it&apos;ll be.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {products.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.name} delay={i * 80} className="h-full">
                <div className="h-full bg-white border border-gray-100 rounded-2xl p-7 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-hive-orange/10 flex items-center justify-center shrink-0">
                      <Icon size={22} className="text-hive-orange" />
                    </div>
                    {p.href && (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-hive-orange hover:underline"
                      >
                        Visit <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-forge-black">{p.name}</h3>
                  <p className="text-sm font-semibold text-forge-black/50 mb-3">{p.tagline}</p>
                  <p className="text-forge-black/70 leading-relaxed mb-5 flex-1">{p.body}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.status.map((s) => (
                      <span
                        key={s}
                        className="text-xs font-semibold px-2.5 py-1 rounded-full bg-forge-navy/5 text-forge-navy"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-forge-black/40">{p.stack}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
