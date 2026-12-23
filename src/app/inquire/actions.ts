"use server";

import { site } from "@/content/site";
import { fieldErrorsOf, inquiryFromFormData, valuesFromFormData, type Inquiry } from "@/lib/inquiry";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export type InquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
  /** Echoed back so the form keeps what the visitor typed after an error. */
  values?: Record<string, string | string[]>;
};

const dm = `Please DM us on Instagram @${site.instagram.handle}.`;

export async function submitInquiry(_prev: InquiryState, fd: FormData): Promise<InquiryState> {
  // Honeypot: real people never fill this hidden field.
  if (String(fd.get("company") ?? "").trim()) return { status: "success" };

  const parsed = inquiryFromFormData(fd);
  const values = valuesFromFormData(fd);

  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrorsOf(parsed.error), values };
  }

  const { ok } = await rateLimit(await clientKey());
  if (!ok) {
    return { status: "error", values, message: `Too many inquiries from this connection. ${dm}` };
  }

  const data = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log("\n[inquiry] Email not configured; printing instead:\n" + asText(data) + "\n");
      return { status: "success" };
    }
    console.error("[inquiry] RESEND_API_KEY / INQUIRY_TO_EMAIL not set");
    return { status: "error", values, message: `Our form is being set up. ${dm}` };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM_EMAIL || "Ekta Weddings <onboarding@resend.dev>",
        to: [to],
        reply_to: data.email,
        subject: `New inquiry: ${data.name}${data.date ? ` · ${data.date}` : ""}`,
        text: asText(data),
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  } catch (err) {
    // The inquiry is logged so it can be recovered from the Vercel logs.
    console.error("[inquiry] send failed", err, asText(data));
    return { status: "error", values, message: `Something went wrong sending your message. ${dm}` };
  }

  return { status: "success" };
}

function asText(data: Inquiry) {
  return [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "-"}`,
    `Event date: ${data.date || "-"}`,
    `Location: ${data.location || "-"}`,
    `Events: ${data.events.join(", ") || "-"}`,
    `Services: ${data.services.join(", ") || "-"}`,
    `Heard from: ${data.heardFrom || "-"}`,
    "",
    data.message,
  ].join("\n");
}
