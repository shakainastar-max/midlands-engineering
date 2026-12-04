import { revealOnScroll } from "../../utils/reveal/reveal.js";

export function initFooter() {
  // current year in the copyright line
  const year = document.getElementById("footer-year");
  if (year) year.textContent = new Date().getFullYear();

  // back-to-top button: appears after scrolling, scrolls smoothly up
  const topBtn = document.getElementById("back-to-top");
  if (topBtn) {
    const toggle = () => topBtn.classList.toggle("show", window.scrollY > 400);
    window.addEventListener("scroll", toggle);
    toggle();

    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // scroll animations
  revealOnScroll("#footer .footer-cta", { type: "zoom", enterAt: "5%" });
  revealOnScroll("#footer .footer-col", { type: "up", stagger: 120, enterAt: "5%" });
  revealOnScroll("#footer .footer-bottom", { type: "up", enterAt: "0%" });
}