const SITE = "https://sharafatkhan728.github.io";

export function legalHtml({ title, description, body, canonical, noindex }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE}/quran-kalima-legal/${canonical}.html">
${noindex ? '<meta name="robots" content="noindex">' : ""}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
  :root { color-scheme: dark; }
  body { margin: 0; background: radial-gradient(90% 30% at 50% 0%, #103f1b, transparent 75%), #000; color: #e6edf7; font: 17px/1.65 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; }
  main { max-width: 760px; margin: 0 auto; padding: 3.5rem 1.25rem 5rem; }
  a { color: #f8d080; overflow-wrap: anywhere; }
  .back { display: inline-block; margin-bottom: 2rem; color: #8a97ab; text-decoration: none; }
  .back:hover { color: #e6edf7; }
  h1 { font-size: clamp(1.9rem, 6vw, 2.8rem); line-height: 1.12; letter-spacing: -0.02em; color: #f8d080; margin: 0; }
  h2 { font-size: 1.35rem; margin: 2.6rem 0 0; }
  p, li { color: #c3cddc; }
  strong { color: #e6edf7; }
  ul, ol { margin: 1rem 0 0; padding-left: 1.3rem; }
  li { margin-top: 0.6rem; }
  footer { margin-top: 3.5rem; padding-top: 1.5rem; border-top: 1px solid rgba(230, 237, 247, 0.15); color: #8a97ab; font-size: 0.92rem; }
  footer a { color: #8a97ab; margin-right: 1.2rem; }
</style>
</head>
<body>
<main>
<a class="back" href="/quran-kalima/">Back to Quran Kalima</a>
${body}
<footer>
<p>&copy; Quran Kalima</p>
<a href="/quran-kalima-legal/privacy.html">Privacy Policy</a>
<a href="/quran-kalima-legal/terms.html">Terms of Service</a>
<a href="/quran-kalima-legal/support.html">Support</a>
<a href="/quran-kalima-legal/delete-account.html">Delete account</a>
</footer>
</main>
</body>
</html>`;
}