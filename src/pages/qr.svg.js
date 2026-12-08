import QRCode from "qrcode";
import { site } from "../config/site.js";

export async function GET() {
  const svg = await QRCode.toString(site.url, { type: "svg", margin: 2, errorCorrectionLevel: "M", color: { dark: "#05070D", light: "#FFFFFF" } });
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}