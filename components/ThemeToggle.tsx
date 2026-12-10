"use client";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Switch colour theme"
      className={`text-sm font-medium text-muted hover:text-gold ${className}`}
      onClick={() => {
        const next =
          document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("hf-theme", next);
        } catch {
          /* private mode */
        }
      }}
    >
      <span className="theme-dark">Light</span>
      <span className="theme-light">Dark</span>
    </button>
  );
}
