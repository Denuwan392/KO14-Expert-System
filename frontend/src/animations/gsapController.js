import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let activeContext = null;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function cleanupAnimations() {
  if (activeContext) {
    activeContext.revert();
    activeContext = null;
  }
  ScrollTrigger.getAll().forEach((st) => st.kill());
}

export function initLandingMotion(root) {
  cleanupAnimations();
  if (!root || prefersReducedMotion()) {
    root.querySelectorAll(".hero-meta, .hero-sub, .hero-cta, .hero-viz, .hero-scroll").forEach((node) => {
      node.style.opacity = "1";
    });
    return;
  }

  activeContext = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(".hero-meta", { opacity: 1, y: 0, duration: 0.45 })
      .from(".hero-line > span", { y: "105%", duration: 0.75, stagger: 0.1 }, "-=0.25")
      .to(".hero-sub", { opacity: 1, y: 0, duration: 0.55 }, "-=0.45")
      .to(".hero-cta", { opacity: 1, y: 0, duration: 0.55 }, "-=0.45")
      .to(".hero-viz", { opacity: 1, y: 0, duration: 0.65 }, "-=0.35")
      .to(".hero-scroll", { opacity: 1, duration: 0.45 }, "-=0.25");

    gsap.utils.toArray(".reveal-card").forEach((card) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: "top 88%", once: true },
        y: 22,
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    });

    gsap.utils.toArray(".reveal-text").forEach((item) => {
      gsap.from(item, {
        scrollTrigger: { trigger: item, start: "top 88%", once: true },
        y: 16,
        opacity: 0,
        duration: 0.5,
        clearProps: "transform,opacity",
      });
    });
  }, root);
}
