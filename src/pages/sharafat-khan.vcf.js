import { site } from "../config/site.js";
import socials from "../content/socials.json";
import experience from "../content/experience.json";

export function GET() {
  const personal = socials.filter((s) => s.group !== "kalima" && s.url);
  const find = (n) => personal.find((s) => s.name === n)?.url ?? "";
  const mail = find("Email").replace("mailto:", "");
  const [first, ...rest] = site.name.split(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${rest.join(" ")};${first};;;`,
    `FN:${site.name}`,
    `ORG:${experience[0].org}`,
    `TITLE:${site.title}`,
    ...(site.phone ? [`TEL;TYPE=CELL:${site.phone}`] : []),
    ...(mail ? [`EMAIL;TYPE=INTERNET:${mail}`] : []),
    `URL:${site.url}`,
    ...(find("LinkedIn") ? [`URL:${find("LinkedIn")}`] : []),
    "ADR;TYPE=WORK:;;;Surat;Gujarat;;India",
    "END:VCARD",
  ];
  return new Response(lines.join("\r\n") + "\r\n", { headers: { "Content-Type": "text/vcard; charset=utf-8" } });
}