import { ArrowRight, Bot, Car, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden honeycomb-bg">
      {/* Gradient orbs */}
      <div className="absolute top-20 -left-32 w-96 h-96 bg-hive-orange/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 -right-32 w-80 h-80 bg-hive-amber/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-5">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-hive-orange/10 text-hive-orange text-sm font-semibold px-4 py-1.5 rounded-full mb-6 animate-fade-in">
            <Bot size={14} />
            The honest build log
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight text-forge-black mb-6 animate-fade-up">
            Taxi driver building{" "}
            <span className="text-gradient-orange">real software with AI agents.</span>
          </h1>

          <p className="text-lg md:text-xl text-forge-black/60 leading-relaxed mb-8 max-w-xl animate-fade-up stagger-2">
            I drive a taxi in Wiltshire. The rest of the time I direct AI agents
            to build the software my trade runs on. This is the log: what shipped,
            what broke, whether it was me or the AI, and the rule I added so it
            doesn&apos;t happen twice.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up stagger-3">
            <a
              href="/log"
              className="group inline-flex items-center justify-center gap-2 bg-hive-orange text-white text-lg font-bold px-8 py-4 rounded-xl forge-glow hover:scale-[1.02] transition-transform"
            >
              Read the build log
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 border-2 border-forge-navy/20 text-forge-navy text-lg font-semibold px-8 py-4 rounded-xl hover:bg-forge-navy/5 transition-colors"
            >
              See what I&apos;ve built
            </a>
          </div>

          <div className="flex flex-wrap gap-4 animate-fade-up stagger-4">
            {[
              { icon: Car, text: "Built from the driver's seat" },
              { icon: Bot, text: "AI agents write the code" },
              { icon: ShieldCheck, text: "Reviewed and tested before it ships" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-forge-black/50 font-medium">
                <Icon size={16} className="text-hive-orange" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
