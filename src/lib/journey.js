import experience from "../content/experience.json";
import education from "../content/education.json";
import achievements from "../content/achievements.json";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const norm = (d) => (d && d.length === 4 ? `${d}-06` : d);

export function fmt(d) {
  if (!d) return "";
  if (d === "present") return "Present";
  const [y, m] = d.split("-");
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}
export const yearOf = (d) => (d || "").slice(0, 4);


// Timeline resume wali content files se banti hai (alag data nahi).
export function buildJourney() {
  const items = [];
  education.forEach((e) => items.push({ id: e.id, kind: "education", start: e.start, end: e.end, title: e.degree, org: e.org, note: e.note }));
  experience.forEach((e) => items.push({ id: e.id, kind: "work", start: e.start, end: e.end, title: e.headline ?? e.role, subtitle: e.headline ? e.role : undefined, org: e.org, place: e.place, points: e.points }));
  achievements.achievements.filter((a) => a.date).forEach((a) => items.push({ id: a.id, kind: "milestone", start: norm(a.date), end: null, title: a.title, org: a.detail }));
  return items.sort((a, b) => a.start.localeCompare(b.start));
}