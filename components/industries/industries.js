
import { revealOnScroll } from "../../utils/reveal/reveal.js";

export function initIndustries() {
  const industryCards = document.querySelectorAll(".industry-card");

  // Stop if the cards don't exist
  if (!industryCards.length) return;

  // Animate cards when they appear on screen
  revealOnScroll(".industry-card");
}
