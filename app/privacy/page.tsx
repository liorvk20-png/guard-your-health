import type { Metadata } from "next";
import { site, medicalDisclaimer } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Guard Your Health collects, uses and protects your personal information.",
};

// NOTE: written in plain English to be accurate to what the site actually does.
// Have it reviewed by a lawyer before launch, especially if you run paid ads.
const updated = "August 2026";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
      <h1 className="text-4xl font-semibold text-ink">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted">Last updated: {updated}</p>

      <div className="mt-10 space-y-10 leading-relaxed text-muted">
        <section>
          <h2 className="text-xl font-semibold text-ink">Who we are</h2>
          <p className="mt-3">
            Guard Your Health provides personal fitness, nutrition and mindset
            coaching. You can reach us at{" "}
            <a href={`mailto:${site.email}`} className="text-accent underline">
              {site.email}
            </a>{" "}
            with any question about this policy or your data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">What we collect</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-ink">Contact details</strong> you enter in our
              form: your name, phone number and email address.
            </li>
            <li>
              <strong className="text-ink">Your answers</strong> to the short
              questionnaire — preferred call time, current training habits, your
              goal, why you got in touch, and how ready you are to start.
            </li>
            <li>
              <strong className="text-ink">Basic usage data</strong> collected by
              analytics tools, such as pages visited and general location. This is
              aggregated and is not used to identify you personally.
            </li>
          </ul>
          <p className="mt-3">
            We do not ask for, and you should not send us, medical records or other
            sensitive health documentation through this website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">Why we collect it</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>To contact you and arrange your free analysis call.</li>
            <li>
              To understand your situation before the call, so the conversation is
              useful rather than generic.
            </li>
            <li>
              If — and only if — you ticked the box, to send you occasional training
              and nutrition tips by email. You can unsubscribe at any time.
            </li>
            <li>To understand how the site is used so we can improve it.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">Who can see it</h2>
          <p className="mt-3">
            Your details are stored in our own records and are accessible only to
            our coaching team. We use Google services (Sheets and Gmail) to store
            enquiries and send email, so your information is processed on their
            infrastructure.
          </p>
          <p className="mt-3">
            <strong className="text-ink">We never sell your information</strong>, and
            we do not share it with third parties for their own marketing.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">How long we keep it</h2>
          <p className="mt-3">
            We keep enquiry details for as long as needed to follow up and, if you
            become a client, for the duration of our work together and a reasonable
            period afterwards. You can ask us to delete your information at any time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">Your choices</h2>
          <p className="mt-3">
            You can ask us to show you what we hold about you, correct it, delete it,
            or stop contacting you. Email{" "}
            <a href={`mailto:${site.email}`} className="text-accent underline">
              {site.email}
            </a>{" "}
            and we&apos;ll take care of it. Marketing emails include an unsubscribe
            link in every message.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">Cookies and analytics</h2>
          <p className="mt-3">
            We use analytics tools to count visits and understand which pages are
            useful. These may set cookies in your browser. You can block or delete
            cookies in your browser settings — the site will still work.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">Medical disclaimer</h2>
          <p className="mt-3">{medicalDisclaimer}</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink">Changes to this policy</h2>
          <p className="mt-3">
            If we change how we handle your information, we&apos;ll update this page
            and the date at the top.
          </p>
        </section>
      </div>
    </div>
  );
}
