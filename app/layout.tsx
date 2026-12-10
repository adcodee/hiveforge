import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SOCIAL_LINKS } from "@/components/social-links";

// Self-hosted via next/font instead of a CSS @import from
// fonts.googleapis.com - the @import was render-blocking and added an
// avoidable network round-trip on a site whose whole pitch is page speed.
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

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
      logo: "https://hiveforge.co.uk/Icon-Logo.png",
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
    <html lang="en-GB" className={`scroll-smooth ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white antialiased font-body">
        {children}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', { anonymize_ip: true });
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
