"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/#products", label: "Products" },
  { href: "/log", label: "Build log" },
  { href: "/#how-it-works", label: "How I build" },
];

// The chat widget listens for this event, so "Ask the AI" works from any page.
const openChat = () => window.dispatchEvent(new Event("hiveforge:open-chat"));

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-field/90 backdrop-blur-md border-b border-line">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-5 py-3">
        <a href="/" className="flex items-center gap-2.5 min-w-0">
          <BrandMark />
          <span className="text-xl font-medium tracking-tight text-gold">HiveForge</span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted hover:text-gold"
            >
              {l.label}
            </a>
          ))}
          <ThemeToggle />
          <button
            type="button"
            onClick={openChat}
            className="bg-gold-fill text-gold-ink text-sm font-semibold px-4 py-2 hover:opacity-90"
          >
            Ask the AI
          </button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="text-ink"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-field border-t border-line px-5 pb-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-ink font-medium border-b border-line"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openChat();
            }}
            className="mt-4 block w-full text-center bg-gold-fill text-gold-ink font-semibold py-3"
          >
            Ask the AI
          </button>
        </div>
      )}
    </nav>
  );
}
