// Vercel serverless function: emails contact and job-application forms to the office via Resend.
// Set these in Vercel > Project > Settings > Environment Variables:
//   RESEND_API_KEY  (required)  from https://resend.com/api-keys
//   FORM_TO_EMAIL   (optional)  defaults to admin@vibrantcare.health
//   FORM_FROM_EMAIL (optional)  defaults to Resend's test sender until vibrantcare.health is verified in Resend

const LABELS = {
  contact: "New consultation request",
  application: "New job application",
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(500).json({ error: "Email is not configured" });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const kind = body.kind === "application" ? "application" : "contact";
  const fields = body.fields && typeof body.fields === "object" ? body.fields : {};

  // Honeypot: real visitors never fill the hidden "company" field.
  if (fields.company) return res.status(200).json({ ok: true });

  const entries = Object.entries(fields)
    .filter(([k]) => k !== "company")
    .map(([k, v]) => [String(k).slice(0, 60), String(v ?? "").slice(0, 5000)]);
  const name = entries.find(([k]) => k === "Name")?.[1] || "Website visitor";
  const email = entries.find(([k]) => k === "Email")?.[1] || "";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "A valid email is required" });

  const subject = `${LABELS[kind]} from ${name}`.slice(0, 200);
  const text = entries.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2>${esc(LABELS[kind])}</h2><table cellpadding="6">${entries
    .map(([k, v]) => `<tr><td valign="top"><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FORM_FROM_EMAIL || "Vibrant Care Website <onboarding@resend.dev>",
      to: (process.env.FORM_TO_EMAIL || "admin@vibrantcare.health").split(",").map((s) => s.trim()),
      reply_to: email,
      subject,
      text,
      html,
    }),
  });
  if (!r.ok) {
    console.error("Resend error", r.status, await r.text());
    return res.status(502).json({ error: "Could not send" });
  }
  return res.status(200).json({ ok: true });
}
