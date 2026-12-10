import { FileText, ListChecks, Bot, Eye, FlaskConical, Lightbulb } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const steps = [
  {
    icon: FileText,
    num: "01",
    title: "Spec it",
    body: "Say exactly what should exist, and what shouldn't. Most AI mistakes start with a vague ask.",
  },
  {
    icon: ListChecks,
    num: "02",
    title: "Plan it",
    body: "Break the work into steps small enough to check one at a time.",
  },
  {
    icon: Bot,
    num: "03",
    title: "Agents build",
    body: "AI coding agents write the code, one step at a time.",
  },
  {
    icon: Eye,
    num: "04",
    title: "Review it",
    body: "A second agent, and me, read every change before it's allowed near the live app.",
  },
  {
    icon: FlaskConical,
    num: "05",
    title: "Test it",
    body: "Tests and CI run before anything ships. If it isn't checked, it isn't done.",
  },
  {
    icon: Lightbulb,
    num: "06",
    title: "Add a rule",
    body: "When something breaks, the fix becomes a rule the agents follow next time.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 honeycomb-bg">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-hive-orange font-semibold text-sm uppercase tracking-wider mb-3">
              How I build
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-forge-black mb-4">
              I set the rules. The agents write the code.
            </h2>
            <p className="text-forge-black/50 text-lg max-w-xl mx-auto">
              The same six steps for every change, from a one-line fix to a whole new app.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map(({ icon: Icon, num, title, body }, i) => (
            <Reveal key={num} delay={i * 100}>
            <div
              className="group relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-hive-orange/30 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <span className="absolute top-6 right-6 text-5xl font-extrabold text-gray-100 group-hover:text-hive-orange/10 transition-colors select-none">
                {num}
              </span>
              <div className="w-11 h-11 rounded-lg bg-hive-orange/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                <Icon size={22} className="text-hive-orange" />
              </div>
              <h3 className="text-xl font-bold text-forge-black mb-1">
                {title}
              </h3>
              <p className="text-forge-black/50 leading-relaxed">{body}</p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}