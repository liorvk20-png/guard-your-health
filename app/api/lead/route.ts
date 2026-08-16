import { NextResponse } from "next/server";

// Receives a lead from the site and forwards it to the Google Apps Script
// web app, which writes the row to the sheet and sends both emails.
//
// Set GOOGLE_SHEETS_WEBHOOK_URL in .env.local to the Apps Script deployment URL
// (see docs/google-apps-script.md). Without it, leads are logged server-side
// only so nothing is silently lost while the webhook is being set up.

export const runtime = "nodejs";

type LeadPayload = {
  name?: string;
  phone?: string;
  email?: string;
  consentMarketing?: boolean;
  answers?: Record<string, string>;
};

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = body.name?.trim();
  const phone = body.phone?.trim();
  const email = body.email?.trim();

  if (!name || !phone || !email) {
    return NextResponse.json(
      { error: "Name, phone and email are required" },
      { status: 400 }
    );
  }

  const payload = {
    name,
    phone,
    email,
    consentMarketing: Boolean(body.consentMarketing),
    answers: body.answers ?? {},
    submittedAt: new Date().toISOString(),
    source: "website",
  };

  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (!webhook) {
    console.warn("[lead] GOOGLE_SHEETS_WEBHOOK_URL is not set. Lead:", payload);
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      // Apps Script redirects to script.googleusercontent.com on success
      redirect: "follow",
    });

    if (!res.ok) {
      console.error("[lead] Webhook responded", res.status, await res.text());
      return NextResponse.json({ ok: false, delivered: false }, { status: 502 });
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error("[lead] Webhook request failed:", error, payload);
    return NextResponse.json({ ok: false, delivered: false }, { status: 502 });
  }
}
