import { SOCIAL_LINKS } from "@/components/social-links";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import BrandMark from "@/components/BrandMark";

export default function Footer() {
  return (
    <footer className="bg-field border-t border-line py-12">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="flex items-center gap-2.5">
              <BrandMark className="w-8 h-8" />
              <span className="text-xl font-medium tracking-tight text-gold">HiveForge</span>
            </span>
            <p className="text-muted text-sm mt-2">
              Taxi driver building real software with AI agents.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <a href="/#products" className="hover:text-gold">Products</a>
            <a href="/log" className="hover:text-gold">Build log</a>
            <a href="mailto:adulegrant@hiveforge.co.uk" className="hover:text-gold">Contact</a>
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-line mt-8 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-sm text-faint">
          <p>© {new Date().getFullYear()} HiveForge, Adule Grant</p>
          <p>
            Built in Wiltshire.{" "}
            <a href="mailto:adulegrant@hiveforge.co.uk" className="underline hover:text-gold">adulegrant@hiveforge.co.uk</a>
            {" · "}
            <a href="/log/rss.xml" className="underline hover:text-gold">RSS</a>
            {" · "}
            <a href="/privacy" className="underline hover:text-gold">Privacy Policy</a>
            {" · "}
            <CookieSettingsButton className="underline hover:text-gold" />
          </p>
        </div>
      </div>
    </footer>
  );
}
