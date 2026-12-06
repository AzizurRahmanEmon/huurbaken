import { NextResponse } from "next/server";

import { getResend } from "@/lib/resend";
import { contactSchema } from "@/lib/validation";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Check the highlighted fields and try again.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const resend = getResend();
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!resend || !from || !to) {
    return NextResponse.json(
      {
        ok: false,
        message: "Email is not configured. Set RESEND_API_KEY, CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL.",
      },
      { status: 503 },
    );
  }

  const { name, email, phone, address, type, units, info } = parsed.data;

  const rows = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "Not given"],
    ["Property address", address],
    ["Property type", type],
    ["Rental units", units || "Not given"],
    ["Message", info || "Not given"],
  ];

  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");

  const html = `
    <h2>New property enquiry</h2>
    <table cellpadding="6" cellspacing="0" style="border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="vertical-align:top"><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(value)}</td></tr>`,
        )
        .join("")}
    </table>
  `;

  const result = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: "New property enquiry",
    text,
    html,
  });

  if (result.error) {
    return NextResponse.json(
      {
        ok: false,
        message: "Your details could not be sent. Please try again.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
