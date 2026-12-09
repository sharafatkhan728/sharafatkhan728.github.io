import { marked } from "marked";
import { legalHtml } from "../../lib/legalHtml.js";
import privacy from "../../kalima-legal/privacy.md?raw";
import terms from "../../kalima-legal/terms.md?raw";
import support from "../../kalima-legal/support.md?raw";
import about from "../../kalima-legal/about.md?raw";

const P = { md: privacy, canonical: "privacy", title: "Privacy Policy | Quran Kalima", description: "Privacy Policy of the Quran Kalima app." };
const T = { md: terms, canonical: "terms", title: "Terms of Service | Quran Kalima", description: "Terms of Service of the Quran Kalima app." };
const S = { md: support, canonical: "support", title: "Support | Quran Kalima", description: "Help and support for the Quran Kalima app." };

const A = { md: about, canonical: "about", title: "About | Quran Kalima", description: "About the Quran Kalima app." };

// Asli URLs: privacy.html, terms.html, support.html. Baaki naam purane links ke liye alias hain.
const docs = {
  "privacy": P,
  "privacy-policy": P,
  "terms": T,
  "terms-of-service": T,
  "terms-and-conditions": T,
  "support": S,
  "about": A,
};

export function getStaticPaths() {
  return Object.keys(docs).map((page) => ({ params: { page } }));
}

export async function GET({ params }) {
  const d = docs[params.page];
  const body = await marked.parse(d.md);
  const html = legalHtml({ title: d.title, description: d.description, body, canonical: d.canonical, noindex: params.page !== d.canonical });
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}