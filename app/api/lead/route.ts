import { NextResponse } from "next/server";
import { createLeadItem, updateLeadAnswers, type LeadAnswers } from "@/lib/monday";

// Receives a lead from the site and writes it straight to Lior's "לידים"
// board on Monday.com (see lib/monday.ts) — no middleman service.
//
// The form on the site calls this twice:
//   1. Immediately on submit, with just the contact details → creates the
//      Monday item and returns its id, so the lead is saved even if the
//      visitor closes the questionnaire before finishing it.
//   2. When the questionnaire is completed, with that id + the answers →
//      fills in the rest of the item's columns.
//
// Set MONDAY_API_TOKEN in .env.local (Monday ▸ avatar ▸ Admin ▸ API).
// Without it, leads are logged server-side only so nothing is silently lost
// while the token is being set up.

export const runtime = "nodejs";

type LeadPayload = {
  itemId?: string;
  name?: string;
  phone?: string;
  email?: string;
  consentMarketing?: boolean;
  answers?: LeadAnswers;
};

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!process.env.MONDAY_API_TOKEN) {
    console.warn("[lead] MONDAY_API_TOKEN is not set. Lead:", body);
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    // Second call: the questionnaire answers, for an item already created.
    if (body.itemId) {
      await updateLeadAnswers(body.itemId, body.answers ?? {});
      return NextResponse.json({ ok: true, delivered: true, itemId: body.itemId });
    }

    // First call: contact details only.
    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const email = body.email?.trim();

    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: "Name, phone and email are required" },
        { status: 400 }
      );
    }

    const itemId = await createLeadItem({
      name,
      phone,
      email,
      consentMarketing: Boolean(body.consentMarketing),
    });

    // Fallback path: the questionnaire answers arrived in this same request
    // (itemId never made it back to the browser in time) — fill them in now
    // instead of losing them.
    if (body.answers && Object.keys(body.answers).length > 0) {
      await updateLeadAnswers(itemId, body.answers);
    }

    return NextResponse.json({ ok: true, delivered: true, itemId });
  } catch (error) {
    console.error("[lead] Monday request failed:", error, body);
    return NextResponse.json({ ok: false, delivered: false }, { status: 502 });
  }
}
