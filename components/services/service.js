import { revealOnScroll } from "../../utils/reveal/reveal.js";

export function initServices() {
  revealOnScroll("#services .services-head", { type: "up" });
  revealOnScroll("#services .service-card", { type: "up", stagger: 120 });
  revealOnScroll("#services .services-cta", { type: "zoom" });
}
