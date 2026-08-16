"use client";

import { useEffect, useState } from "react";
import AccessibilityMenu from "@/components/AccessibilityMenu";
import { site } from "@/lib/content";

// Fixed WhatsApp button (bottom-right) + accessibility button (bottom-left).
// Hidden until the visitor scrolls past the hero, so they never sit on top
// of the hero CTA copy on short mobile viewports.
export default function FloatingButtons() {
  const [visible, setVisible] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shared =
    "fixed z-50 flex h-13 w-13 items-center justify-center rounded-full shadow-lg transition-all duration-300 p-3.5";
  const state = visible
    ? "translate-y-0 opacity-100"
    : "pointer-events-none translate-y-4 opacity-0";

  return (
    <>
      <a
        href={site.whatsappHref}
        className={`${shared} ${state} bottom-5 right-5 bg-accent text-cream hover:bg-accent-soft`}
        aria-label="Contact us on WhatsApp"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.2-.7l.4-.5c.1-.2.1-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 2.6 1.1 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2 0-.1-.2-.2-.4-.3Z" />
        </svg>
      </a>

      <button
        className={`${shared} ${state} bottom-5 left-5 border border-line bg-panel text-ink hover:border-accent`}
        aria-label="Accessibility options"
        aria-haspopup="dialog"
        aria-expanded={a11yOpen}
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        onClick={() => setA11yOpen(true)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="5" r="2" />
          <path d="M4 9h16M12 9v5m0 0-3 6m3-6 3 6" />
        </svg>
      </button>

      <AccessibilityMenu open={a11yOpen} onClose={() => setA11yOpen(false)} />
    </>
  );
}
