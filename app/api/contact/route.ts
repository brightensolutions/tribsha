import nodemailer from "nodemailer";

// Runs on the server only. The Gmail login lives in environment variables (see .env.example), never in code.
export const runtime = "nodejs";

const LIMITS = { name: 100, email: 200, business: 150, sector: 50, aspiration: 3000 } as const;
type Field = keyof typeof LIMITS;

// Simple per-visitor limit: at most 5 messages in 10 minutes from one IP address.
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now); hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function POST(req: Request) {
  const { SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    console.error("Contact form: SMTP_USER, SMTP_PASS or CONTACT_TO is not set.");
    return Response.json({ ok: false, error: "The form is not set up yet." }, { status: 500 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return Response.json({ ok: false, error: "Too many messages. Please try again in a few minutes." }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: "Invalid request." }, { status: 400 }); }

  // Hidden "website" field: people never fill it in, spam bots usually do. Pretend success and send nothing.
  if (typeof body.website === "string" && body.website.trim()) return Response.json({ ok: true });

  const v = {} as Record<Field, string>;
  for (const k of Object.keys(LIMITS) as Field[]) {
    const raw = typeof body[k] === "string" ? (body[k] as string).trim() : "";
    if (raw.length > LIMITS[k]) return Response.json({ ok: false, error: `Please shorten the ${k} field.` }, { status: 400 });
    v[k] = raw;
  }
  if (!v.name || !v.email || !v.business) return Response.json({ ok: false, error: "Please fill in your name, email and business name." }, { status: 400 });
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(v.email)) return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });

  const rows: [string, string][] = [["Name", v.name], ["Email", v.email], ["Business", v.business], ["Sector", v.sector || "Not given"], ["Where they want to scale", v.aspiration || "Not given"]];
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:620px;color:#1a0d24">
      <h2 style="color:#2C123D;margin:0 0 4px">New enquiry from the website</h2>
      <p style="color:#6b6075;margin:0 0 20px">Sent from the contact form on the TRIBSHA website.</p>
      <table style="width:100%;border-collapse:collapse">
        ${rows.map(([k, val]) => `<tr><td style="padding:10px 12px;border-bottom:1px solid #eee;width:180px;color:#7135A0;font-weight:bold;vertical-align:top">${k}</td><td style="padding:10px 12px;border-bottom:1px solid #eee;white-space:pre-wrap">${esc(val)}</td></tr>`).join("")}
      </table>
      <p style="color:#6b6075;font-size:13px;margin-top:20px">Reply to this email to answer ${esc(v.name)} directly.</p>
    </div>`;
  const text = rows.map(([k, val]) => `${k}: ${val}`).join("\n");

  try {
    const transporter = nodemailer.createTransport({ service: "gmail", auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s+/g, "") } });
    await transporter.sendMail({
      from: { name: "TRIBSHA Website", address: SMTP_USER },
      to: CONTACT_TO,
      replyTo: { name: oneLine(v.name), address: v.email },
      subject: oneLine(`New enquiry: ${v.name}, ${v.business}`),
      text, html,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form: sending failed", err);
    return Response.json({ ok: false, error: "We could not send your message right now." }, { status: 502 });
  }
}
