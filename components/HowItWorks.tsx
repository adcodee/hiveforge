const steps = [
  {
    num: "01",
    title: "Spec it",
    body: "Say exactly what should exist, and what shouldn't. Most AI mistakes start with a vague ask.",
  },
  {
    num: "02",
    title: "Plan it",
    body: "Break the work into steps small enough to check one at a time.",
  },
  {
    num: "03",
    title: "Agents build",
    body: "AI coding agents write the code, one step at a time.",
  },
  {
    num: "04",
    title: "Review it",
    body: "A second agent, and me, read every change before it's allowed near the live app.",
  },
  {
    num: "05",
    title: "Test it",
    body: "Tests and CI run before anything ships. If it isn't checked, it isn't done.",
  },
  {
    num: "06",
    title: "Add a rule",
    body: "When something breaks, the fix becomes a rule the agents follow next time.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-surface py-16 md:py-24 scroll-mt-20">
      <div className="max-w-3xl mx-auto px-5">
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-ink">
          I set the rules. The agents write the code.
        </h2>
        <p className="mt-4 text-lg text-muted">
          The same six steps for every change, from a one-line fix to a whole new app.
        </p>

        <ol className="mt-10 border-t border-line">
          {steps.map(({ num, title, body }) => (
            <li key={num} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6">
              <span className="text-gold font-medium tabular-nums">{num}</span>
              <div>
                <h3 className="text-xl font-medium text-ink">{title}</h3>
                <p className="mt-1 text-muted leading-relaxed">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
