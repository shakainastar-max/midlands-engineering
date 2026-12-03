import { revealOnScroll } from "../../utils/reveal/reveal.js";

export function initHow() {
  revealOnScroll("#how .how-head", { type: "up" });
  revealOnScroll("#how .how-card", { type: "up", stagger: 150 });
  revealOnScroll("#how .how-btn", { type: "zoom" });
}
