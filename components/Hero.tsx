export default function Hero() {
  return (
    <section className="pt-16">
      <figure className="w-full overflow-hidden" aria-hidden="true">
        <img src="/brand/banner-dark.jpg" alt="" className="theme-dark brand-banner" />
        <img src="/brand/banner-light.jpg" alt="" className="theme-light brand-banner" />
      </figure>

      <div className="mx-auto max-w-3xl px-5 pb-16 pt-8 md:pb-20 md:pt-10">
        <h1 className="text-4xl md:text-6xl font-medium leading-[1.05] tracking-tight text-ink">
          Taxi driver building real software with AI agents.
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed max-w-xl">
          I drive a taxi in Wiltshire. The rest of the time I direct AI agents
          to build the software my trade runs on. This is the log: what shipped,
          what broke, whether it was me or the AI, and the rule I added so it
          doesn&apos;t happen twice.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href="/log"
            className="inline-flex items-center justify-center bg-gold-fill text-gold-ink text-base font-semibold px-6 py-3 hover:opacity-90"
          >
            Read the build log
          </a>
          <a
            href="#products"
            className="inline-flex items-center justify-center border border-line text-ink text-base font-semibold px-6 py-3 hover:border-gold"
          >
            See what I&apos;ve built
          </a>
        </div>
        <ul className="mt-10 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-8">
          <li>Built from the driver&apos;s seat</li>
          <li>AI agents write the code</li>
          <li>Reviewed and tested before it ships</li>
        </ul>
      </div>
    </section>
  );
}
