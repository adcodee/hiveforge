"use client";

import { useState, useEffect } from "react";
import { OPEN_SETTINGS_EVENT, readConsent, writeConsent } from "@/lib/consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!readConsent()) setVisible(true);
    // The footer's "Cookie settings" link reopens the banner so a visitor can
    // change their mind at any time.
    const open = () => setVisible(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  const accept = () => {
    writeConsent("accepted");
    setVisible(false);
  };

  const decline = () => {
    setVisible(false);
    writeConsent("declined");
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-line bg-surface">
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-5 py-4 pr-16 sm:flex-row sm:items-center sm:pr-44">
        <p className="flex-1 text-sm leading-relaxed text-muted">
          With your permission, we use Google Analytics cookies to see how the site is used. Nothing
          loads unless you accept. See our{" "}
          <a href="/privacy" className="font-semibold text-gold underline underline-offset-2">
            Privacy Policy
          </a>{" "}
          for details.
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={decline}
            className="px-3 py-2 text-sm font-semibold text-muted hover:text-ink"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="bg-gold-fill px-4 py-2 text-sm font-semibold text-gold-ink hover:opacity-90"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
