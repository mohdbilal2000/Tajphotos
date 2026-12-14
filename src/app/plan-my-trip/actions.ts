"use server";
import { z } from "zod";
import { headers } from "next/headers";
import { sendEnquiry, MailNotConfiguredError } from "@/lib/mail";
import { isRateLimited } from "@/lib/reliability";
import { whatsappLink } from "@/config/site";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  contactMethod: z.enum(["whatsapp", "email"]),
  contact: z.string().trim().min(5, "Please enter a valid contact"),
  country: z.string().trim().optional(),
  destinations: z.array(z.string()).min(1, "Pick at least one destination"),
  travelDates: z.string().trim().optional(),
  travellers: z.string().trim().optional(),
  budget: z.string().trim().optional(),
  hotelTier: z.string().trim().optional(),
  interests: z.string().trim().optional(),
  message: z.string().trim().optional(),
  page: z.string().trim().optional(),
  // Checkbox inputs send "on" when checked and are absent from FormData when unchecked.
  marketingOptIn: z.literal("on").optional().transform((v) => v === "on"),
  // honeypot: real visitors never fill this hidden field
  company: z.string().max(0).optional(),
  submissionId: z.string().trim().max(64).optional(),
});

export interface EnquiryState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
  /** On failure: the same enquiry, ready to send on WhatsApp, so a failed email never loses the lead. */
  whatsappUrl?: string;
}

const waText = (d: { name: string; destinations: string[]; travelDates?: string; travellers?: string; message?: string }) =>
  [`Hi TajPhotos, I'm ${d.name}.`, d.destinations.length ? `I'd like to visit: ${d.destinations.join(", ")}.` : "", d.travelDates ? `Dates: ${d.travelDates}.` : "", d.travellers ? `Travellers: ${d.travellers}.` : "", d.message ?? ""].filter(Boolean).join(" ");

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const raw = {
    name: formData.get("name"),
    contactMethod: formData.get("contactMethod") ?? "whatsapp",
    contact: formData.get("contact"),
    country: formData.get("country") ?? undefined,
    destinations: formData.getAll("destinations"),
    travelDates: formData.get("travelDates") ?? undefined,
    travellers: formData.get("travellers") ?? undefined,
    budget: formData.get("budget") ?? undefined,
    hotelTier: formData.get("hotelTier") ?? undefined,
    interests: formData.get("interests") ?? undefined,
    message: formData.get("message") ?? undefined,
    page: formData.get("page") ?? undefined,
    marketingOptIn: formData.get("marketingOptIn") ?? undefined,
    company: formData.get("company") ?? "",
    submissionId: formData.get("submissionId") ?? undefined,
  };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  if (parsed.data.company) {
    // Honeypot tripped — pretend success, do nothing.
    return { status: "success", message: "Thanks! We'll be in touch shortly." };
  }

  const h = await headers();
  const who = (h.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (isRateLimited(`enquiry:${who}`)) {
    return { status: "error", message: "That is a lot of enquiries in a short time. Please wait a few minutes, or message us on WhatsApp.", whatsappUrl: whatsappLink(waText(parsed.data)) };
  }

  try {
    await sendEnquiry({
      ...parsed.data,
      // Stamped server-side, never trusted from client input, so there's a defensible consent record.
      marketingOptInAt: parsed.data.marketingOptIn ? new Date().toISOString() : undefined,
    });
    return { status: "success", message: "Thanks! We usually reply within a few hours — check WhatsApp or your email." };
  } catch (err) {
    const notSet = err instanceof MailNotConfiguredError;
    if (!notSet) console.error("[plan-my-trip] failed to send enquiry after retries", err);
    return { status: "error", message: "We could not send that by email just now. Nothing is lost: send the same details on WhatsApp in one tap.", whatsappUrl: whatsappLink(waText(parsed.data)) };
  }
}
