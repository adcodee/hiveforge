import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";

export const metadata: Metadata = {
  title: "Privacy Policy — HiveForge",
  description: "HiveForge privacy policy. How we collect, use and protect your data.",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-field">
      <Navbar />
      <div className="mx-auto max-w-3xl px-5 pb-20 pt-28">
        <Link
          href="/"
          className="mb-10 inline-block text-sm font-bold text-ink underline underline-offset-2"
        >
          Back to HiveForge
        </Link>

        <h1 className="mb-2 font-display text-4xl font-medium text-ink">Privacy Policy</h1>
        <p className="text-faint text-sm mb-10">Last updated: December 2026</p>

        <div className="prose prose-sm max-w-none text-muted space-y-8">
          <section>
            <h2 className="text-xl font-bold text-ink mb-3">1. Who we are</h2>
            <p>
              HiveForge is the name Adule Grant, a sole trader in Wiltshire, UK, uses for the software he builds and the build log on this site. Our website address is{" "}
              <a href="https://hiveforge.co.uk" className="text-gold hover:underline">
                hiveforge.co.uk
              </a>
              .
            </p>
            <p className="mt-2">Contact: adulegrant@hiveforge.co.uk</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">2. What data we collect</h2>
            <p>When you use the chat on our website:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                The messages you type are sent to an AI service (xAI) to generate a reply. We do not store chat messages on our own systems.
              </li>
              <li>
                If you choose &ldquo;Email this chat to Adule&rdquo;, we collect your email address, your message and the chat so far, and email them to Adule. We don&apos;t send anything to the address you give until Adule replies to you personally.
              </li>
            </ul>
            <p className="mt-3">
              We also collect standard server logs (IP address, browser type, pages visited) and, if you accept cookies, analytics data via Google Analytics 4.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">3. How we use your data</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To answer your questions in the chat</li>
              <li>To reply to you by email if you ask us to</li>
              <li>To improve our website</li>
              <li>We do not sell or share your data with third parties for marketing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">4. Legal basis (UK GDPR)</h2>
            <p>
              We process chat messages and any email you send us under <strong>legitimate interests</strong>: specifically, to answer a question you chose to ask. Analytics data is processed only with your <strong>consent</strong>, which you can withdraw at any time by declining cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">5. Third-party services</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Resend</strong>: delivers the emails you choose to send us from the chat (resend.com privacy policy applies)
              </li>
              <li>
                <strong>Google Analytics 4</strong> — used for anonymous website analytics (only if you accept cookies)
              </li>
              <li>
                <strong>xAI</strong>: generates the chat assistant&apos;s replies from the messages you type (x.ai privacy policy applies)
              </li>
              <li>
                <strong>Vercel</strong> — website hosting and serverless functions
              </li>
            </ul>
            <p className="mt-3">
              <strong>International transfers.</strong> xAI, Resend, Google and Vercel are based in the
              United States, so chat messages, emails you send us, and (only if you accept cookies)
              analytics data are processed outside the UK. These providers protect such transfers
              under the UK International Data Transfer Addendum or Standard Contractual Clauses, or
              the UK–US data bridge where the provider is certified under it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">6. Cookies</h2>
            <p>
              We use cookies only for website analytics (Google Analytics 4), and only if you choose to accept them. Until you accept, the analytics script isn't loaded at all and no analytics cookies are set. You can change your choice at any time with the &ldquo;Cookie settings&rdquo; link at the bottom of every page; declining after accepting removes the analytics cookies. We store your choice in your browser&apos;s local storage so we don&apos;t ask on every visit.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">7. Data retention</h2>
            <p>
              Emails you send us from the chat are kept for up to 12 months, then deleted. Chat messages that are not emailed to us are not stored by us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">8. Your rights</h2>
            <p>Under UK GDPR you have the right to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to or restrict processing</li>
              <li>Data portability</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, email us at adulegrant@hiveforge.co.uk. We will respond within 30 days. You also have the right to lodge a complaint with the{" "}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                ICO (ico.org.uk)
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">9. Changes to this policy</h2>
            <p>
              We may update this policy from time to time. Material changes will be noted at the top of this page with an updated date.
            </p>
          </section>
        </div>
      </div>
      <Footer />
      <CookieBanner />
    </main>
  );
}
