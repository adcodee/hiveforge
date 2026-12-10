import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — HiveForge",
  description: "HiveForge privacy policy. How we collect, use and protect your data.",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white py-20 px-5">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-hive-orange font-semibold text-sm mb-10 hover:underline"
        >
          ← Back to HiveForge
        </Link>

        <h1 className="text-4xl font-extrabold text-forge-black mb-2">Privacy Policy</h1>
        <p className="text-forge-black/40 text-sm mb-10">Last updated: December 2026</p>

        <div className="prose prose-sm max-w-none text-forge-black/70 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-forge-black mb-3">1. Who we are</h2>
            <p>
              HiveForge is a trading name operated by Adule Grant, providing software, web development, design and AI services. Our website address is{" "}
              <a href="https://hiveforge.co.uk" className="text-hive-orange hover:underline">
                hiveforge.co.uk
              </a>
              .
            </p>
            <p className="mt-2">Contact: adulegrant@hiveforge.co.uk</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-forge-black mb-3">2. What data we collect</h2>
            <p>When you use the chat on our website:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                The messages you type are sent to an AI service (xAI) to generate a reply. We do not store chat messages on our own systems.
              </li>
              <li>
                If you choose &ldquo;Email this chat to Adule&rdquo;, we collect your email address, your message and the chat so far, and email them to Adule. We also send one confirmation email to the address you gave.
              </li>
            </ul>
            <p className="mt-3">
              We also collect standard server logs (IP address, browser type, pages visited) and, if you accept cookies, analytics data via Google Analytics 4.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-forge-black mb-3">3. How we use your data</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To answer your questions in the chat</li>
              <li>To reply to you by email if you ask us to</li>
              <li>To improve our website</li>
              <li>We do not sell or share your data with third parties for marketing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-forge-black mb-3">4. Legal basis (UK GDPR)</h2>
            <p>
              We process chat messages and any email you send us under <strong>legitimate interests</strong>: specifically, to answer a question you chose to ask. Analytics data is processed only with your <strong>consent</strong>, which you can withdraw at any time by declining cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-forge-black mb-3">5. Third-party services</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Resend</strong>: delivers the emails you choose to send us from the chat, and our confirmation (resend.com privacy policy applies)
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
          </section>

          <section>
            <h2 className="text-xl font-bold text-forge-black mb-3">6. Cookies</h2>
            <p>
              We use cookies for website analytics (Google Analytics 4). You can accept or decline cookies when you first visit our site. Declining cookies means no analytics data is collected. You can change your preference at any time by clearing your browser cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-forge-black mb-3">7. Data retention</h2>
            <p>
              Emails you send us from the chat are kept for up to 12 months, then deleted. Chat messages that are not emailed to us are not stored by us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-forge-black mb-3">8. Your rights</h2>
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
                className="text-hive-orange hover:underline"
              >
                ICO (ico.org.uk)
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-forge-black mb-3">9. Changes to this policy</h2>
            <p>
              We may update this policy from time to time. Material changes will be noted at the top of this page with an updated date.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
