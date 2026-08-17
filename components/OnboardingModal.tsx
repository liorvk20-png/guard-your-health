"use client";

import { useEffect, useRef, useState } from "react";
import { onboardingQuestions, onboarding, site } from "@/lib/content";

export type LeadContact = {
  name: string;
  phone: string;
  email: string;
  consentMarketing: boolean;
};
export type LeadAnswers = Record<string, string>;

// Shown immediately after the contact details are captured. Walks through the
// onboarding questions one at a time, then submits everything as a single lead.
export default function OnboardingModal({
  contact,
  itemId,
  onClose,
}: {
  contact: LeadContact;
  itemId: string | null;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<LeadAnswers>({});
  const [status, setStatus] = useState<"asking" | "sending" | "done" | "error">("asking");
  const dialogRef = useRef<HTMLDivElement>(null);

  const total = onboardingQuestions.length;
  const current = onboardingQuestions[step];
  const isLast = step === total - 1;

  // Lock body scroll and close on Escape while the dialog is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const setAnswer = (value: string) =>
    setAnswers((a) => ({ ...a, [current.id]: value }));

  const submit = async (finalAnswers: LeadAnswers) => {
    setStatus("sending");
    try {
      // Normally the item already exists (created the instant the contact
      // form was submitted) and we just fill in the answers. If itemId
      // hasn't arrived yet — the visitor answered very fast, or the first
      // request failed — fall back to a single combined create so nothing
      // is lost.
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          itemId ? { itemId, answers: finalAnswers } : { ...contact, answers: finalAnswers }
        ),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  const next = () => {
    if (isLast) submit(answers);
    else setStep((s) => s + 1);
  };

  const answered = Boolean(answers[current?.id]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/50 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && status === "done") onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="page-fade card-elevated max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-base p-6 shadow-2xl outline-none sm:p-8"
      >
        {status === "done" ? (
          <div className="text-center">
            <span className="float-slow mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-cream">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </span>
            <h2 id="onboarding-title" className="text-2xl font-semibold text-ink">
              {onboarding.successTitle}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">{onboarding.successText}</p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={site.whatsappHref}
                className="rounded-lg border-2 border-accent bg-accent/10 px-6 py-3 font-semibold text-ink transition-colors hover:bg-accent/20"
              >
                Message us on WhatsApp
              </a>
              <button
                onClick={onClose}
                className="rounded-lg px-6 py-2.5 font-semibold text-muted transition-colors hover:text-accent"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div className="flex items-center justify-between gap-4">
                <h2 id="onboarding-title" className="text-xl font-semibold text-ink">
                  {onboarding.introTitle}
                </h2>
                <span className="shrink-0 text-sm font-medium text-muted">
                  {step + 1} / {total}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-muted">{onboarding.introText}</p>
              {/* progress */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-300"
                  style={{ width: `${((step + (answered ? 1 : 0)) / total) * 100}%` }}
                />
              </div>
            </div>

            <p className="text-lg font-medium text-ink">{current.question}</p>

            <div className="mt-4">
              {current.type === "choice" && (
                <div className="grid gap-2.5">
                  {current.options!.map((opt) => {
                    const selected = answers[current.id] === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => setAnswer(opt)}
                        className={`rounded-lg border-2 px-4 py-3 text-left font-medium transition-colors ${
                          selected
                            ? "border-accent bg-accent/10 text-ink"
                            : "border-line text-muted hover:border-accent hover:text-ink"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {current.type === "text" && (
                <textarea
                  rows={4}
                  value={answers[current.id] ?? ""}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder={current.placeholder}
                  className="w-full rounded-lg border border-line bg-panel px-4 py-3 text-ink transition-colors placeholder:text-muted focus:border-accent"
                />
              )}

              {current.type === "scale" && (
                <>
                  <div className="flex justify-between gap-2">
                    {[1, 2, 3, 4, 5].map((n) => {
                      const selected = answers[current.id] === String(n);
                      return (
                        <button
                          key={n}
                          onClick={() => setAnswer(String(n))}
                          aria-label={`${n} out of 5`}
                          className={`flex h-14 flex-1 items-center justify-center rounded-lg border-2 text-lg font-semibold transition-colors ${
                            selected
                              ? "border-accent bg-accent text-cream"
                              : "border-line text-muted hover:border-accent hover:text-ink"
                          }`}
                        >
                          {n}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-muted">
                    <span>{onboarding.scaleLowLabel}</span>
                    <span>{onboarding.scaleHighLabel}</span>
                  </div>
                </>
              )}
            </div>

            {status === "error" && (
              <p className="mt-4 rounded-lg border border-accent bg-accent/10 px-4 py-3 text-sm text-ink" role="alert">
                Something went wrong sending your answers. Your details reached us —
                we&apos;ll be in touch. You can close this window.
              </p>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                onClick={() => (step === 0 ? submit(answers) : setStep((s) => s - 1))}
                className="text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                {step === 0 ? onboarding.skipLabel : "Back"}
              </button>

              <button
                onClick={next}
                disabled={!answered || status === "sending"}
                className="rounded-lg bg-accent px-7 py-3 font-semibold text-cream shadow-md transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40"
              >
                {status === "sending"
                  ? "Sending…"
                  : isLast
                    ? onboarding.submitLabel
                    : "Next"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
