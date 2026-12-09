import projects from "../content/projects.json";
import research from "../content/research.json";
import updates from "../content/updates.json";
import volunteering from "../content/volunteering.json";
import recommendations from "../content/recommendations.json";

const galleryFiles = Object.keys(import.meta.glob("../assets/images/gallery/**/*.{jpg,jpeg,png,webp}"));
const dev = import.meta.env.DEV;

// Live site par section tabhi dikhta hai jab uska asli content ho.
// Local preview (npm run dev) mein sab dikhte hain taaki template dekh sako.
export const show = {
  work: dev || projects.length > 0,
  research: dev || research.length > 0,
  gallery: dev || galleryFiles.length > 0,
  updates: dev || updates.length > 0,
  volunteering: dev || volunteering.length > 0,
  recommendations: dev || recommendations.some((r) => !r.draft),
};
export const counts = { projects: projects.length, research: research.length, gallery: galleryFiles.length, updates: updates.length };