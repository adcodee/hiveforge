import { Wrench } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function FounderNote() {
  return (
    <section className="py-16 md:py-20 bg-white border-t border-gray-100">
      <div className="max-w-3xl mx-auto px-5">
        <Reveal>
          <div className="flex items-start gap-5">
            <div className="w-11 h-11 rounded-xl bg-hive-orange/10 flex items-center justify-center shrink-0">
              <Wrench size={20} className="text-hive-orange" />
            </div>
            <div>
              <p className="text-hive-orange font-semibold text-sm uppercase tracking-wider mb-2">
                Who&apos;s actually doing this
              </p>
              <p className="text-forge-black/70 leading-relaxed mb-3">
                Just me. No agency team, no computer science degree. I drive a
                taxi in Wiltshire: council school runs, hospital trips, airport
                transfers. Small operators still run on paper, spreadsheets and
                missed calls, and when you&apos;re driving you can&apos;t answer
                the phone. So I built the system I needed, and kept going.
              </p>
              <p className="text-forge-black/70 leading-relaxed">
                I direct AI agents the way a lead directs a team: I write the
                spec, they write the code, and nothing ships until it&apos;s been
                reviewed and tested. When it goes wrong, I write it up here,
                including when it was my fault.
              </p>
              <p className="text-forge-black/40 text-sm mt-3">— Adule, HiveForge</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
