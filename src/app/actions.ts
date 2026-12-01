"use server";
import { enquiryHtml, enquiryText, field, isValidEnquiry } from "@/lib/enquiry";

const to = "lankaliftluxe@gmail.com";
// shortcut: Resend's test sender only delivers to the Resend account's own address; use a sender on the site's
// domain once that domain is verified in Resend.
const from = "LankaLiftLuxe <onboarding@resend.dev>";

// Emails a form's details to the business. Returns false when the email was not accepted.
// shortcut: no rate limit, so bots could use up the Resend quota; add one (or a captcha) if spam arrives.
export async function sendEnquiry(data: FormData): Promise<boolean> {
  if (!isValidEnquiry(data)) return false;
  const key = process.env.NEXT_RESEND_API_KEY;
  if (!key) {
    console.error("NEXT_RESEND_API_KEY is not set");
    return false;
  }
  const about = field(data, "service") || field(data, "topic") || "General";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: field(data, "email"),
        subject: `Website enquiry: ${about} - ${field(data, "name")}`.replace(/\s+/g, " ").slice(0, 150),
        html: enquiryHtml(data),
        text: enquiryText(data), // for email apps that do not show HTML
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Resend rejected the email:", res.status, await res.text());
    return res.ok;
  } catch (error) {
    console.error("Could not reach Resend:", error);
    return false;
  }
}
