// Direct integration with the "לידים" board Lior built by hand in his
// dedicated "guard your health" Monday.com workspace (no Make/Integromat —
// one GraphQL call straight to Monday's API).
//
// Board: https://liorvk20s-team.monday.com/boards/5102272107
// Column IDs below were read directly off that board — if Lior renames or
// removes a column in the Monday UI, update the matching constant here.

const MONDAY_API_URL = "https://api.monday.com/v2";
export const LEADS_BOARD_ID = 5102272107;
const NEW_LEADS_GROUP_ID = "topics"; // "לידים נכנסים"

export const COLUMN = {
  entryDate: "date_mm68kfma", // תאריך כניסה
  channel: "color_mm689jvb", // ערוץ הגעה (status)
  phone: "phone_mm68k8fc",
  email: "email_mm68ccx4",
  callTime: "text_mm69cs3x", // שעה שנוח לחזור אלייך
  trainingNow: "text_mm69gf3b", // האם מתאמן היום
  goal: "text_mm6929sn", // מה המטרה שלך
  reason: "text_mm6jcyab", // למה פנית אלינו
  commitment: "text_mm69g4f5", // כמה אתה מחייב מ1-5
  // NOTE: summary ("סיכום לקוח / למה לא נסגר / סיבה לפולואפ") is Lior's own
  // manual note column, filled in by him after a call — the code must never
  // write to it automatically.
} as const;

// "אתר" (Website) isn't one of the board's existing ערוץ הגעה labels
// (ממומן / פה לאוזן / אורגני) — create_labels_if_missing adds it the first
// time a lead comes in, so no manual setup is needed on the board.
const WEBSITE_CHANNEL_LABEL = "אתר";

type MondayResponse<T> = { data?: T; errors?: { message: string }[] };

async function mondayRequest<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  const token = process.env.MONDAY_API_TOKEN;
  if (!token) throw new Error("MONDAY_API_TOKEN is not set");

  const res = await fetch(MONDAY_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
      "API-Version": "2024-10",
    },
    body: JSON.stringify({ query, variables }),
  });

  const json = (await res.json()) as MondayResponse<T>;
  if (!res.ok || json.errors?.length) {
    throw new Error(json.errors?.map((e) => e.message).join("; ") || `Monday API ${res.status}`);
  }
  return json.data as T;
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

export type NewLeadInput = {
  name: string;
  phone: string;
  email: string;
  consentMarketing: boolean;
};

/** Creates the item the moment contact details are submitted, before the questionnaire. */
export async function createLeadItem(lead: NewLeadInput): Promise<string> {
  const columnValues: Record<string, unknown> = {
    [COLUMN.entryDate]: { date: todayISO() },
    [COLUMN.channel]: { label: WEBSITE_CHANNEL_LABEL },
    // Monday's phone/email columns need this structured shape — a plain
    // string is rejected by the API (confirmed against the real board).
    [COLUMN.phone]: { phone: lead.phone, countryShortName: "US" },
    [COLUMN.email]: { email: lead.email, text: lead.email },
  };

  const data = await mondayRequest<{ create_item: { id: string } }>(
    `mutation CreateLead($boardId: ID!, $groupId: String!, $itemName: String!, $columnValues: JSON!) {
      create_item(
        board_id: $boardId
        group_id: $groupId
        item_name: $itemName
        column_values: $columnValues
        create_labels_if_missing: true
      ) { id }
    }`,
    {
      boardId: LEADS_BOARD_ID,
      groupId: NEW_LEADS_GROUP_ID,
      itemName: lead.name,
      columnValues: JSON.stringify(columnValues),
    }
  );

  const itemId = data.create_item.id;

  // Marketing opt-in has no column of its own — record it as an Update
  // (comment) on the item instead of a board column, so it never collides
  // with Lior's manual notes column.
  await mondayRequest(
    `mutation LogConsent($itemId: ID!, $body: String!) {
      create_update(item_id: $itemId, body: $body) { id }
    }`,
    { itemId, body: `Marketing opt-in: ${lead.consentMarketing ? "Yes" : "No"}` }
  );

  return itemId;
}

export type LeadAnswers = {
  callTime?: string;
  trainingNow?: string;
  goal?: string;
  reason?: string;
  commitment?: string;
};

/** Fills in the questionnaire answers once the visitor finishes the onboarding modal. */
export async function updateLeadAnswers(itemId: string, answers: LeadAnswers): Promise<void> {
  const columnValues: Record<string, unknown> = {};
  if (answers.callTime) columnValues[COLUMN.callTime] = answers.callTime;
  if (answers.trainingNow) columnValues[COLUMN.trainingNow] = answers.trainingNow;
  if (answers.goal) columnValues[COLUMN.goal] = answers.goal;
  if (answers.reason) columnValues[COLUMN.reason] = answers.reason;
  if (answers.commitment) columnValues[COLUMN.commitment] = answers.commitment;

  await mondayRequest(
    `mutation UpdateLead($boardId: ID!, $itemId: ID!, $columnValues: JSON!) {
      change_multiple_column_values(
        board_id: $boardId
        item_id: $itemId
        column_values: $columnValues
      ) { id }
    }`,
    { boardId: LEADS_BOARD_ID, itemId, columnValues: JSON.stringify(columnValues) }
  );
}
