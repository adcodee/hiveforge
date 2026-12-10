export default function FounderNote() {
  return (
    <section className="border-t border-line bg-field py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          Who&apos;s actually doing this
        </h2>
        <div className="max-w-[38rem] space-y-4 text-lg leading-relaxed text-muted">
          <p>
            Just me. No agency team, no computer science degree. I drive a taxi in
            Wiltshire: council school runs, hospital trips, airport transfers. Small
            operators still run on paper, spreadsheets and missed calls, and when
            you&apos;re driving you can&apos;t answer the phone. So I built the system I
            needed, and kept going.
          </p>
          <p>
            I direct AI agents the way a lead directs a team: I write the spec, they
            write the code, and nothing ships until it&apos;s been reviewed and tested.
            When it goes wrong, I write it up here, including when it was my fault.
          </p>
          <p className="text-base text-faint">Adule, HiveForge</p>
        </div>
      </div>
    </section>
  );
}
