import { z } from "zod";
import { EVENT_TYPES } from "@/content/types";
import { mediaServices, services, weddingServices } from "@/content/services";

export const INQUIRY_EVENTS = ["Full weekend", ...EVENT_TYPES] as const;
export const ON_SITE_STYLING = "On-Site Styling";

/** Service options, grouped the way they are shown on the form. */
export const SERVICE_GROUPS = [
  { brand: "Ekta Weddings", options: weddingServices.map((s) => s.name) },
  { brand: "Ekta Media", options: mediaServices.map((s) => s.name) },
];

export const INQUIRY_SERVICES = services.map((s) => s.name);

/** Add-ons that can only be booked alongside On-Site Styling. */
export const STYLING_ADD_ONS = services.filter((s) => s.addOn).map((s) => s.name);

/** Name of the service a ?service=<key> link preselects. */
export const serviceNameForKey = (key: string | null) =>
  key ? services.find((s) => s.key === key)?.name : undefined;

/** Keeps On-Site Styling and its add-ons consistent after a change. */
export function applyServiceRules(selected: string[], changed: string, nowChecked: boolean): string[] {
  const set = new Set(selected);
  if (nowChecked) {
    set.add(changed);
    // An add-on cannot stand on its own.
    if (STYLING_ADD_ONS.includes(changed)) set.add(ON_SITE_STYLING);
  } else {
    set.delete(changed);
    // Dropping the base service drops what hangs off it.
    if (changed === ON_SITE_STYLING) STYLING_ADD_ONS.forEach((a) => set.delete(a));
  }
  return INQUIRY_SERVICES.filter((name) => set.has(name));
}
export const HEARD_FROM = ["Instagram", "A friend or family member", "A vendor", "Google", "Other"] as const;

/* One schema for both sides of the form: the client shows the errors, the server enforces them. */
export const inquirySchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name.").max(120),
  email: z.string().trim().email("Please enter a valid email.").max(200),
  phone: z.string().trim().max(40).optional().default(""),
  date: z.string().trim().max(40).optional().default(""),
  location: z.string().trim().max(200).optional().default(""),
  events: z.array(z.string()).max(INQUIRY_EVENTS.length).default([]),
  services: z.array(z.string()).max(INQUIRY_SERVICES.length).default([]),
  heardFrom: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().min(1, "Please add a message.").max(4000),
});

export type Inquiry = z.infer<typeof inquirySchema>;

export function inquiryFromFormData(fd: FormData) {
  return inquirySchema.safeParse({
    name: fd.get("name") ?? "",
    email: fd.get("email") ?? "",
    phone: fd.get("phone") ?? "",
    date: fd.get("date") ?? "",
    location: fd.get("location") ?? "",
    events: fd.getAll("events").map(String),
    services: fd.getAll("services").map(String),
    heardFrom: fd.get("heardFrom") ?? "",
    message: fd.get("message") ?? "",
  });
}

/** Raw submitted values, echoed back so the form keeps what was typed. */
export function valuesFromFormData(fd: FormData): Record<string, string | string[]> {
  const text = ["name", "email", "phone", "date", "location", "heardFrom", "message"];
  return {
    ...Object.fromEntries(text.map((k) => [k, String(fd.get(k) ?? "")])),
    events: fd.getAll("events").map(String),
    services: fd.getAll("services").map(String),
  };
}

/** First error per field, in the shape the form renders. */
export function fieldErrorsOf(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "");
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
