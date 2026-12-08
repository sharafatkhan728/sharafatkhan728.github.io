// NAVIGATION: menu ke items yahin se badlenge.
// Khaali sections live menu se apne aap chhup jate hain.
import { show } from "../lib/sections.js";

const raw = {
  main: [
    { id: "home", label: "Home", href: "/#home" },
    { id: "about", label: "About", href: "/#about" },
    { id: "journey", label: "Journey", href: "/#journey" },
    { id: "work", label: "Work", href: "/#work" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "kalima", label: "Quran Kalima", href: "/quran-kalima/" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ],
  more: [
    { id: "education", label: "Education", href: "/#education" },
    { id: "research", label: "Research", href: "/#research" },
    { id: "achievements", label: "Achievements", href: "/#achievements" },
    { id: "volunteering", label: "Volunteering", href: "/#volunteering" },
    { id: "recommendations", label: "Recommendations", href: "/#recommendations" },
    { id: "gallery", label: "Gallery", href: "/#gallery" },
    { id: "updates", label: "Updates", href: "/#updates" },
  ],
  // Mobile menu ka order
  all: [
    { id: "home", label: "Home", href: "/#home" },
    { id: "about", label: "About", href: "/#about" },
    { id: "journey", label: "Journey", href: "/#journey" },
    { id: "education", label: "Education", href: "/#education" },
    { id: "work", label: "Work", href: "/#work" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "research", label: "Research", href: "/#research" },
    { id: "achievements", label: "Achievements", href: "/#achievements" },
    { id: "volunteering", label: "Volunteering", href: "/#volunteering" },
    { id: "recommendations", label: "Recommendations", href: "/#recommendations" },
    { id: "gallery", label: "Gallery", href: "/#gallery" },
    { id: "updates", label: "Updates", href: "/#updates" },
    { id: "kalima", label: "Quran Kalima", href: "/quran-kalima/" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ],
};
const ok = (i) => show[i.id] !== false;
export const nav = { main: raw.main.filter(ok), more: raw.more.filter(ok), all: raw.all.filter(ok) };