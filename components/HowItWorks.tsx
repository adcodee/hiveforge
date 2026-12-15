const steps = [
  {
    num: "1",
    title: "Spec it",
    body: "Say exactly what should exist, and what shouldn't. Most AI mistakes start with a vague ask.",
  },
  {
    num: "2",
    title: "Plan it",
    body: "Break the work into steps small enough to check one at a time.",
  },
  {
    num: "3",
    title: "Agents build",
    body: "AI coding agents write the code, one step at a time.",
  },
  {
    num: "4",
    title: "Review it",
    body: "A second agent, and me, read every change before it's allowed near the live app.",
  },
  {
    num: "5",
    title: "Test it",
    body: "Tests and CI run before anything ships. If it isn't checked, it isn't done.",
  },
  {
    num: "6",
    title: "Add a rule",
    body: "When something breaks, the fix becomes a rule the agents follow next time.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="max-w-[20ch] font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          I set the rules. The agents write the code.
        </h2>
        <p className="mt-3 max-w-[38rem] text-muted">
          The same six steps for every change, from a one-line fix to a whole new app.
        </p>

        <ol className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-6">
          {steps.map(({ num, title, body }) => (
            <li key={num} className="bg-surface pb-2 pr-6 pt-5 sm:pb-6">
              <span className="font-display text-4xl font-semibold tabular-nums text-gold" aria-hidden="true">
                {num}
              </span>
              <h3 className="mt-3 font-display text-lg font-medium text-ink">{title}</h3>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
