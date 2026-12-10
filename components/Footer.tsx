import { SOCIAL_LINKS } from "@/components/social-links";
import CookieSettingsButton from "@/components/CookieSettingsButton";

export default function Footer() {
  return (
    <footer className="bg-forge-black py-12">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-xl font-bold text-white tracking-tight">
              Hive<span className="text-hive-orange">Forge</span>
            </span>
            <p className="text-white/30 text-sm mt-1">
              Taxi driver building real software with AI agents.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/40">
            <a href="/#products" className="hover:text-white/70 transition-colors">Products</a>
            <a href="/log" className="hover:text-white/70 transition-colors">Build log</a>
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/70 transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} HiveForge · Adule Grant</p>
          <p>
            Built in Wiltshire.{" "}
            <a href="/log/rss.xml" className="underline hover:text-white/50">RSS</a>
            {" · "}
            <a href="/privacy" className="underline hover:text-white/50">Privacy Policy</a>
            {" · "}
            <CookieSettingsButton className="underline hover:text-white/50" />
          </p>
        </div>
      </div>
    </footer>
  );
}
