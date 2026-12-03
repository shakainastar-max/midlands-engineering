import { revealOnScroll } from "../../utils/reveal/reveal.js";

export function initHero() {
  // the text slides in line by line
  revealOnScroll("#hero .herodiv > *", {
    type: "left",
    delay: (el, i) => i * 120,
  });

  revealOnScroll("#hero .hero-services", { type: "up", enterAt: "0%" });
}
