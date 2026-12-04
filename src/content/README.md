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