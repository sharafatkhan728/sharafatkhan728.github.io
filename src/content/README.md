# Content guide (kya kahan badalna hai)

Site ka saara content in files se aata hai. Badlo, save karo, site badal jayegi.

## projects.json  (Work section + project pages)
Khaali [] = Work section live site par nahi dikhta. Ek project aise jodo:

  {
    "slug": "my-project",
    "title": "Project ka naam",
    "summary": "Do line ka saar (confidential kuch nahi).",
    "role": "Meri bhumika",
    "year": "2025",
    "tags": ["CAD", "FEA"],
    "detail": true,
    "details": ["Pehla paragraph...", "Doosra paragraph..."],
    "highlights": ["Ek khaas baat", "Doosri khaas baat"]
  }

Cover photo: src/assets/images/projects/my-project.jpg (naam slug jaisa hi)
"detail": true ho to /projects/my-project/ par poora page banta hai.

## research.json  (Research & Innovation)
  {
    "title": "Research ka title",
    "period": "2022 - 2023",
    "summary": "Kya kiya aur kya mila.",
    "tags": ["Fatigue", "Materials"],
    "link": "https://... (optional)"
  }

## Gallery (koi JSON zaroori nahi)
Photos in folders mein daalo:
  src/assets/images/gallery/workplace/
  src/assets/images/gallery/iit-kanpur/
  src/assets/images/gallery/events/
  src/assets/images/gallery/milestones/
Caption chahiye to gallery.json mein:
  [ { "file": "workplace/lab-1.jpg", "caption": "Caption yahan" } ]

## Certificates ke scans (optional)
src/assets/images/certificates/<id>.jpg   (id: pm-foundations, communication-foundations, solidworks-course)
Pehle personal numbers blur karo.

## Timeline photos
src/assets/images/journey/<id>.jpg  (diploma, be, award, cloudxfox, gate, mtech, ta, smt)

## Update karne ke baad
  git add -A
  git commit -m "kya badla"
  git push

## updates.json  (Latest Updates)
Khaali [] = section live site par nahi dikhta. Nayi post:

  { "date": "2026-12-04", "title": "Chhota title", "text": "Ek-do line.", "link": "https://... (optional)", "linkLabel": "Read more" }

Sabse nayi 6 posts dikhti hain.

## kalima.json  (Quran Kalima page)
Naam, tagline, intro, 8 features, aur screenshots ki list yahin se aati hai.
Screenshots: src/assets/images/kalima/<file>.jpeg, logo: src/assets/images/kalima-logo.png

## socials.json  (Contact + footer + Google ke liye links)
Jis entry ka "url" bhara hai wahi site par dikhti hai. Khaali "" = chhupi rahegi.
WhatsApp: https://wa.me/91XXXXXXXXXX   Telegram: https://t.me/username

## src/config/services.js  (form, analytics)
formKey          = Web3Forms access key. Khaali = form nahi dikhega.
analytics.provider = "goatcounter" (code bharo) ya "cloudflare" (token bharo) ya "none".

## recommendations.json
[ { "quote": "2-3 line", "name": "Naam", "role": "Pad", "org": "Sanstha" } ]   (khaali = section chhupa rahega)

## volunteering.json
{ "org", "role", "period", "summary", "url" }

## updates photo
src/assets/images/updates/<id>.jpg   (id: updates.json ki entry ka "id", jaise micro1-cad)

## vCard phone
src/config/site.js mein phone: "+91..." bharo to Save my contact mein number aayega.
