"use client";

import { useEffect, useState } from "react";

type Prefs = {
  fontScale: number;
  contrast: boolean;
  underlineLinks: boolean;
  reduceMotion: boolean;
};

const DEFAULTS: Prefs = {
  fontScale: 100,
  contrast: false,
  underlineLinks: false,
  reduceMotion: false,
};

const STORAGE_KEY = "gyh-a11y";

// Accessibility panel: text size, high contrast, link underlines and reduced
// motion. Preferences persist and are applied to the document root.
export default function AccessibilityMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);

  // restore saved preferences
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setPrefs({ ...DEFAULTS, ...JSON.parse(saved) });
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  // apply + persist
  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${prefs.fontScale}%`;
    root.classList.toggle("a11y-contrast", prefs.contrast);
    root.classList.toggle("a11y-underline", prefs.underlineLinks);
    root.classList.toggle("a11y-reduce-motion", prefs.reduceMotion);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      /* storage may be unavailable */
    }
  }, [prefs]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const set = <K extends keyof Prefs>(key: K, value: Prefs[K]) =>
    setPrefs((p) => ({ ...p, [key]: value }));

  const Toggle = ({
    label,
    active,
    onToggle,
  }: {
    label: string;
    active: boolean;
    onToggle: () => void;
  }) => (
    <button
      onClick={onToggle}
      aria-pressed={active}
      className={`flex w-full items-center justify-between rounded-lg border-2 px-4 py-3 text-left text-sm font-medium transition-colors ${
        active
          ? "border-accent bg-accent/10 text-ink"
          : "border-line text-muted hover:border-accent hover:text-ink"
      }`}
    >
      {label}
      <span
        className={`ml-3 flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
          active ? "bg-accent" : "bg-line"
        }`}
      >
        <span
          className={`h-4 w-4 rounded-full bg-base transition-transform ${
            active ? "translate-x-4" : ""
          }`}
        />
      </span>
    </button>
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-start bg-ink/40 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Accessibility options"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="page-fade card-elevated w-full max-w-sm rounded-2xl border border-line bg-base p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Accessibility</h2>
          <button
            onClick={onClose}
            aria-label="Close accessibility options"
            className="rounded p-1.5 text-muted transition-colors hover:text-accent"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Text size */}
        <div className="mb-4">
          <p className="mb-2 text-sm font-medium text-ink">Text size</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => set("fontScale", Math.max(90, prefs.fontScale - 10))}
              aria-label="Decrease text size"
              className="h-10 w-10 rounded-lg border-2 border-line text-lg font-semibold text-ink transition-colors hover:border-accent"
            >
              −
            </button>
            <span className="flex-1 text-center text-sm font-medium text-muted">
              {prefs.fontScale}%
            </span>
            <button
              onClick={() => set("fontScale", Math.min(150, prefs.fontScale + 10))}
              aria-label="Increase text size"
              className="h-10 w-10 rounded-lg border-2 border-line text-lg font-semibold text-ink transition-colors hover:border-accent"
            >
              +
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          <Toggle
            label="High contrast"
            active={prefs.contrast}
            onToggle={() => set("contrast", !prefs.contrast)}
          />
          <Toggle
            label="Underline links"
            active={prefs.underlineLinks}
            onToggle={() => set("underlineLinks", !prefs.underlineLinks)}
          />
          <Toggle
            label="Reduce motion"
            active={prefs.reduceMotion}
            onToggle={() => set("reduceMotion", !prefs.reduceMotion)}
          />
        </div>

        <button
          onClick={() => setPrefs(DEFAULTS)}
          className="mt-5 w-full rounded-lg px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:text-accent"
        >
          Reset to defaults
        </button>
      </div>
    </div>
  );
}
