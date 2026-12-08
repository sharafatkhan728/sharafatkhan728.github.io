// MOTION: poori site ke scroll reveals, image reveals, cursor, magnetic buttons.
// Reduced-motion setting par ye sab band rehta hai.
import { gsap, ScrollTrigger } from "./gsap.js";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce) {
  const fine = matchMedia("(pointer: fine)").matches;

  // ---- 1. Section titles: mask reveal ----
  document.querySelectorAll(".sec-title, .kp h2").forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(0 0 100% 0)", y: 30 },
      { clipPath: "inset(0 0 0% 0)", y: 0, duration: 1, ease: "power4.out", clearProps: "clipPath,transform",
        scrollTrigger: { trigger: el, start: "top 90%", once: true } }
    );
  });

  // ---- 2. Photos: wipe reveal ----
  document.querySelectorAll(".facts .photo, .journey .shot").forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(0 0 100% 0)", scale: 1.06 },
      { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1.2, ease: "power3.inOut", clearProps: "clipPath,transform",
        scrollTrigger: { trigger: el, start: "top 92%", once: true } }
    );
  });

  // ---- 3. Cards, paragraphs, rows: batched fade-up ----
  const sel = [
    ".sec .para", ".sec .lead", ".sec .actions", ".facts dl > div",
    ".edu .card", ".ach .cards .card", ".certs-title", ".certs li",
    ".work .card", ".research .rows > li", ".updates .feed > li", ".gallery .g-item",
    ".contact .links li", ".contact .more", ".contact .form", ".skills .tabs",
    ".teaser .in", ".feat li", ".follow .chips li", ".vol .card", ".reco .card", ".vol .card", ".reco .card",
  ].join(", ");
  document.querySelectorAll(sel).forEach((el) => el.classList.add("rv"));
  if (document.querySelector(".rv")) {
    ScrollTrigger.batch(".rv", {
      start: "top 90%",
      once: true,
      onEnter: (els) =>
        gsap.to(els, {
          opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.09, overwrite: true,
          onComplete: () => els.forEach((el) => { el.classList.remove("rv"); gsap.set(el, { clearProps: "opacity,transform" }); }),
        }),
    });
  }

  // ---- 4. Skills: first tab's chips pop in once ----
  const firstChips = document.querySelectorAll("#skill-panel-0 li");
  if (firstChips.length) {
    gsap.set(firstChips, { opacity: 0, y: 10 });
    ScrollTrigger.create({
      trigger: "#skills .tabs", start: "top 88%", once: true,
      onEnter: () => gsap.to(firstChips, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.03, clearProps: "opacity,transform" }),
    });
  }

  // ---- 5. Desktop only: cursor ring + magnetic buttons ----
  if (fine && window.innerWidth >= 960) {
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    ring.setAttribute("aria-hidden", "true");
    document.body.appendChild(ring);
    const xTo = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3" });
    window.addEventListener("pointermove", (e) => {
      ring.classList.add("on");
      xTo(e.clientX);
      yTo(e.clientY);
    }, { passive: true });
    document.addEventListener("pointerover", (e) => {
      const hot = (e.target).closest && (e.target).closest("a, button, [data-lightbox], input, textarea, label");
      ring.classList.toggle("hot", !!hot);
    });
    document.documentElement.addEventListener("mouseleave", () => ring.classList.remove("on"));

    document.querySelectorAll(".btn.primary").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.18, y: (e.clientY - r.top - r.height / 2) * 0.25, duration: 0.3, ease: "power3.out" });
      });
      b.addEventListener("pointerleave", () => gsap.to(b, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" }));
    });
  }
}