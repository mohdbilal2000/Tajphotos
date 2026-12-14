import { Resend } from "resend";
import { site } from "@/config/site";
import { retry, withTimeout } from "@/lib/reliability";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export interface EnquiryPayload {
  name: string;
  contactMethod: "whatsapp" | "email";
  contact: string; // phone or email, per contactMethod
  country?: string;
  destinations: string[];
  travelDates?: string;
  travellers?: string;
  budget?: string;
  hotelTier?: string;
  interests?: string;
  message?: string;
  page?: string; // which tour/page they enquired from
  /**
   * India's DPDP Act (and GDPR) require explicit, purpose-specific, timestamped consent for
   * marketing use of contact details — an inbound enquiry alone doesn't license later outbound
   * "trip-planning tips" emails, which the privacy policy promises are opt-in. `marketingOptInAt`
   * is stamped server-side in the Server Action (never trusted from client input) at the moment
   * the box was checked, so there's a defensible record of when consent was given.
   */
  marketingOptIn: boolean;
  marketingOptInAt?: string;
  /** Random id made in the browser when the form loads. The same id on a double-tap or a refresh means "same enquiry", so it is sent once. */
  submissionId?: string;
}

/** Thrown when email is not set up, so the visitor is sent to WhatsApp instead of being told "thanks" while nothing was delivered. */
export class MailNotConfiguredError extends Error {
  constructor() { super("RESEND_API_KEY is not set"); this.name = "MailNotConfiguredError"; }
}

/** The Resend SDK returns { error } instead of throwing, so turn it back into an error that retry() can read. */
async function deliver(send: () => Promise<{ error: { message: string; statusCode?: number | null } | null }>) {
  const { error } = await withTimeout(send(), 8000);
  if (error) throw Object.assign(new Error(error.message), { statusCode: error.statusCode ?? undefined });
}

/**
 * Sends the enquiry to the team inbox via Resend, and an auto-reply to the traveller.
 * Protections: an 8 s timeout per attempt, up to 3 attempts with exponential backoff, and an
 * idempotency key so a double-tap or refresh cannot send the same enquiry twice. If email is not
 * configured it throws MailNotConfiguredError rather than pretending the enquiry was delivered.
 */
export async function sendEnquiry(payload: EnquiryPayload) {
  const summary = [
    `Name: ${payload.name}`,
    `Contact (${payload.contactMethod}): ${payload.contact}`,
    payload.country && `Country: ${payload.country}`,
    payload.destinations.length && `Destinations: ${payload.destinations.join(", ")}`,
    payload.travelDates && `Dates: ${payload.travelDates}`,
    payload.travellers && `Travellers: ${payload.travellers}`,
    payload.budget && `Budget: ${payload.budget}`,
    payload.hotelTier && `Hotel tier: ${payload.hotelTier}`,
    payload.interests && `Interests: ${payload.interests}`,
    payload.page && `Enquired from: ${payload.page}`,
    payload.message && `Message: ${payload.message}`,
    `Marketing opt-in: ${payload.marketingOptIn ? `yes (${payload.marketingOptInAt})` : "no"}`,
  ]
    .filter(Boolean)
    .join("\n");

  if (!resend) {
    console.warn("[mail] RESEND_API_KEY not set. Enquiry was NOT emailed. Payload:\n" + summary);
    throw new MailNotConfiguredError();
  }

  const from = process.env.RESEND_FROM_EMAIL ?? `${site.name} <enquiries@${new URL(site.url).hostname}>`;
  // This is the email that actually gets the lead to the team — its failure is the one that
  // should surface as a submission error, since the enquiry genuinely wasn't received.
  const idempotencyKey = payload.submissionId ? `enquiry-${payload.submissionId}` : undefined;
  await retry(() =>
    deliver(() =>
      resend.emails.send(
        {
          from,
          to: site.contact.email,
          replyTo: payload.contactMethod === "email" ? payload.contact : undefined,
          subject: `New trip enquiry — ${payload.name}${payload.destinations[0] ? ` (${payload.destinations[0]})` : ""}`,
          text: summary,
        },
        idempotencyKey ? { idempotencyKey } : undefined,
      ),
    ),
  );

  // The traveller-facing auto-reply is a courtesy on top of an already-captured lead — isolated
  // in its own try/catch so a transient failure here (a bad email address, Resend hiccup) doesn't
  // tell a visitor whose enquiry WAS received that "something went wrong," which risked prompting
  // a confused duplicate resubmission for no reason.
  if (payload.contactMethod === "email") {
    try {
      await retry(() => deliver(() => resend.emails.send({
        from,
        to: payload.contact,
        subject: `We received your trip enquiry — ${site.name}`,
        text: `Hi ${payload.name},\n\nThanks for reaching out to ${site.name}! We've received your enquiry and will reply within a few hours with a tailored itinerary and price (${site.contact.hoursNote}).\n\nIn the meantime, you can reach us on WhatsApp at ${site.contact.phoneDisplay} for a faster response.\n\n${site.legalName}\n${site.contact.email}`,
      }, idempotencyKey ? { idempotencyKey: `${idempotencyKey}-reply` } : undefined)), { tries: 2 });
    } catch (err) {
      console.error("[mail] traveller auto-reply failed (enquiry itself was still delivered)", err);
    }
  }

  return { ok: true, delivered: true };
}
