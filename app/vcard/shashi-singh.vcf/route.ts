import { site, vcard } from "@/lib/site";

// "Save contact" file for the digital visiting card. Built on request so the website address is always the live one.
export function GET(req: Request) {
  const origin = new URL(req.url).origin;
  const esc = (s: string) => s.replace(/([,;\\])/g, "\\$1");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${esc(vcard.name.split(" ").slice(-1)[0])};${esc(vcard.name.split(" ")[0])};;;`,
    `FN:${esc(vcard.name)}`,
    `ORG:${esc(vcard.org)}`,
    `TITLE:${esc(vcard.title)}`,
    `TEL;TYPE=CELL,VOICE:${site.phone.replace(/\s/g, "")}`,
    `EMAIL;TYPE=INTERNET,WORK:${site.email}`,
    `URL:${origin}`,
    `NOTE:${esc(`${vcard.credential}. ${vcard.tagline.join(" | ")}. Industries: ${vcard.industries.join(" | ")}.`)}`,
    "END:VCARD",
  ];
  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Shashi-Singh-TRIBSHA.vcf"',
    },
  });
}
