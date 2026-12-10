import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Outfit } from "next/font/google";
import Analytics from "@/components/Analytics";
import "./globals.css";
import { SOCIAL_LINKS } from "@/components/social-links";

// Self-hosted via next/font. Outfit matches the geometric wordmark; used for headings.
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

// Body and data: built to be read at a glance, with figures that line up.
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  display: "swap",
});

const themeScript = `(function(){try{var s=localStorage.getItem("hf-theme");var t=s==="light"||s==="dark"?s:(window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

const TITLE = "HiveForge — taxi driver building real software with AI agents";
const DESCRIPTION =
  "Adule Grant drives a taxi in Wiltshire and builds software by directing AI agents: Patch Access, Brass, Lang and more. The honest build log: what shipped, what broke, whose fault.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hiveforge.co.uk"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "en_GB",
    url: "https://hiveforge.co.uk",
    siteName: "HiveForge",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/log/rss.xml" },
  },
  robots: { index: true, follow: true },
  // app/icon.png + app/apple-icon.png (Next.js file convention) generate the
  // right <link> tags automatically.
};

/* ---------- JSON-LD ----------
   HiveForge is a sole trade and a build log, not a local agency, so this
   describes the person and the brand rather than a ProfessionalService with a
   service area and phone number. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://hiveforge.co.uk/#adule",
      name: "Adule Grant",
      jobTitle: "Founder and developer, HiveForge",
      url: "https://hiveforge.co.uk",
      homeLocation: { "@type": "AdministrativeArea", name: "Wiltshire, England" },
      sameAs: SOCIAL_LINKS.map((s) => s.href),
    },
    {
      "@type": "Organization",
      "@id": "https://hiveforge.co.uk/#hiveforge",
      name: "HiveForge",
      url: "https://hiveforge.co.uk",
      logo: "https://hiveforge.co.uk/brand/mark-dark.jpg",
      founder: { "@id": "https://hiveforge.co.uk/#adule" },
      foundingDate: "2026-04",
      sameAs: ["https://www.facebook.com/HiveForgeUK"],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`scroll-smooth ${outfit.variable} ${atkinson.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-field text-ink antialiased font-body">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
