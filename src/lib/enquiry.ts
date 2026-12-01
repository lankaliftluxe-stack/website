// Form field names and their labels, in the order they appear in the email and WhatsApp message.
const labels: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  service: "Service",
  topic: "Topic",
  vehicle: "Vehicle",
  pickup: "Pickup",
  dropoff: "Drop-off",
  date: "Date",
  time: "Time",
  passengers: "Passengers",
  requests: "Requests",
  message: "Message",
};

export const field = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

const rows = (data: FormData) =>
  Object.entries(labels)
    .filter(([key]) => field(data, key))
    .map(([key, label]) => [label, field(data, key)] as const);

export const enquiryText = (data: FormData) => rows(data).map(([label, value]) => `${label}: ${value}`).join("\n");

// Visitors type these values, so every one is escaped before it goes into the HTML.
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// The email the business receives: a branded HTML version of enquiryText. Table layout and inline styles only,
// because email apps ignore most CSS. shortcut: system fonts (email cannot load the site's); no logo image until one exists.
export function enquiryHtml(data: FormData) {
  const about = field(data, "service") || field(data, "topic") || "General enquiry";
  const email = field(data, "email");
  const phone = field(data, "phone").replace(/[^\d+]/g, "");
  const cell = "padding:10px 0;border-bottom:1px solid #e8d3b0;font-size:15px;line-height:22px;vertical-align:top;";
  const button = (href: string, label: string, bg: string, color: string) =>
    `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 20px;border-radius:999px;background:${bg};color:${color};font-size:14px;font-weight:bold;text-decoration:none;">${label}</a>`;
  const details = rows(data)
    .map(([label, value]) => `<tr><td style="${cell}width:112px;padding-right:12px;color:#075d52;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">${esc(label)}</td><td style="${cell}color:#0a2e29;white-space:pre-wrap;word-break:break-word;">${esc(value)}</td></tr>`)
    .join("");
  return `<!doctype html><html><body style="margin:0;padding:24px 12px;background:#f7e7ce;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;border-collapse:collapse;background:#ffffff;border-radius:4px;overflow:hidden;">
<tr><td style="padding:24px 28px;background:#0a7c6e;text-align:center;"><div style="font-family:'Trebuchet MS',Arial,sans-serif;font-size:24px;font-weight:bold;color:#fafafa;">LankaLiftLuxe</div><div style="font-family:Georgia,serif;font-size:15px;font-style:italic;color:#f59e0b;">Sri Lanka Journeys</div></td></tr>
<tr><td style="height:4px;background:#f59e0b;font-size:0;line-height:0;">&nbsp;</td></tr>
<tr><td style="padding:28px;">
<div style="font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#c76a00;">New website enquiry</div>
<h1 style="margin:4px 0 18px;font-size:22px;line-height:28px;color:#0a2e29;">${esc(about)} from ${esc(field(data, "name"))}</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid #e8d3b0;">${details}</table>
<div style="padding-top:22px;">${button(`mailto:${encodeURIComponent(email)}`, "Reply by email", "#0a7c6e", "#ffffff")}${button(`tel:${phone}`, "Call", "#f59e0b", "#0a2e29")}</div>
</td></tr>
<tr><td style="padding:16px 28px;background:#fafafa;font-size:12px;line-height:18px;color:#4a6b66;text-align:center;">Sent from the LankaLiftLuxe website form. You can also reply to this email to answer the guest directly.</td></tr>
</table></body></html>`;
}

export function isValidEnquiry(data: FormData) {
  return Boolean(field(data, "name") && field(data, "phone")) && /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(field(data, "email"));
}
