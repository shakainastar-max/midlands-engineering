import { revealOnScroll } from "../../utils/reveal/reveal.js";

export function initWhy() {
  revealOnScroll("#why .why-head", { type: "up" });
  revealOnScroll("#why .why-card", { type: "zoom", stagger: 100 });
}
