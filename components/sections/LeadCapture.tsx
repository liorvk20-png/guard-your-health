"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import OnboardingModal, { type LeadContact } from "@/components/OnboardingModal";
import { lead, photos, onboarding } from "@/lib/content";

export default function LeadCapture() {
  const [contact, setContact] = useState<LeadContact | null>(null);
  const [itemId, setItemId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const details: LeadContact = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      consentMarketing: data.get("marketing") === "on",
    };

    // Create the Monday item straight away so the lead is never lost, even if
    // the visitor closes the questionnaire before finishing it.
    setContact(details);
    setSubmitted(true);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(details),
      });
      const json = await res.json();
      if (json.itemId) setItemId(json.itemId);
    } catch {
      // OnboardingModal falls back to creating a fresh item if itemId never arrives.
    }
  };

  return (
    <section id="lead" className="border-b border-line scroll-mt-20">
      {/* items-stretch + h-full so the photo matches the form's height exactly,
          leaving no empty band beside it. */}
      <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-20">
        <Reveal className="h-full">
          <div className="card-elevated relative h-full min-h-80 overflow-hidden rounded-xl border border-line bg-panel">
            <Image
              src={photos.consultation.src}
              alt={photos.consultation.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal>
          <h2 className="text-3xl font-semibold text-ink md:text-4xl">
            {lead.title}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">{lead.intro}</p>

          {submitted ? (
            <div className="card-elevated mt-8 rounded-xl border border-accent bg-panel p-6" role="status">
              <p className="font-serif text-xl text-ink">Thank you!</p>
              <p className="mt-2 text-muted">
                We have your details and will be in touch shortly.
              </p>
            </div>
          ) : (
            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="lead-name" className="mb-1.5 block text-sm text-ink">
                  Full name
                </label>
                <input
                  id="lead-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full rounded-lg border border-line bg-panel px-4 py-3 text-ink transition-colors placeholder:text-muted focus:border-accent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="lead-phone" className="mb-1.5 block text-sm text-ink">
                  Phone
                </label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className="w-full rounded-lg border border-line bg-panel px-4 py-3 text-ink transition-colors placeholder:text-muted focus:border-accent"
                  placeholder="Your phone number"
                />
              </div>
              <div>
                <label htmlFor="lead-email" className="mb-1.5 block text-sm text-ink">
                  Email
                </label>
                <input
                  id="lead-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-line bg-panel px-4 py-3 text-ink transition-colors placeholder:text-muted focus:border-accent"
                  placeholder="you@example.com"
                />
              </div>

              {/* Consent */}
              <div className="space-y-2.5 pt-1">
                <label className="flex items-start gap-2.5 text-sm text-muted">
                  <input
                    type="checkbox"
                    name="privacy"
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                  />
                  <span>
                    {onboarding.consentPrivacy}{" "}
                    <Link href="/privacy" className="underline transition-colors hover:text-accent">
                      Privacy policy
                    </Link>
                  </span>
                </label>
                <label className="flex items-start gap-2.5 text-sm text-muted">
                  <input
                    type="checkbox"
                    name="marketing"
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                  />
                  <span>{onboarding.consentMarketing}</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-accent px-6 py-3.5 font-semibold text-cream shadow-md transition-colors hover:bg-accent-soft hover:shadow-lg"
              >
                Request My Free Analysis Call
              </button>
            </form>
          )}
        </Reveal>
      </div>

      {contact && (
        <OnboardingModal
          contact={contact}
          itemId={itemId}
          onClose={() => setContact(null)}
        />
      )}
    </section>
  );
}
