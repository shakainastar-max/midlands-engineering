
import { revealOnScroll } from "../../utils/reveal/reveal.js";

export function initFAQ() {

  // Scroll animations
  revealOnScroll("#faq .faq-head", { type: "up" });
  revealOnScroll("#faq .faq-list", { type: "up" });
  revealOnScroll("#faq .faq-bottom", { type: "up" });

  // Get all FAQ items
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const icon = question.querySelector("i");

    question.addEventListener("click", () => {

      // Check if this question is already open
      const isOpen = item.classList.contains("active");

      // Close all questions
      faqItems.forEach((otherItem) => {

        otherItem.classList.remove("active");

        const otherQuestion =
          otherItem.querySelector(".faq-question");

        const otherAnswer =
          otherItem.querySelector(".faq-answer");

        const otherIcon =
          otherQuestion.querySelector("i");

        otherQuestion.setAttribute("aria-expanded", "false");
        otherAnswer.hidden = true;

        otherIcon.classList.remove("fa-minus");
        otherIcon.classList.add("fa-plus");

      });

      // Open the clicked question if it was closed
      if (!isOpen) {

        item.classList.add("active");

        question.setAttribute("aria-expanded", "true");
        answer.hidden = false;

        icon.classList.remove("fa-plus");
        icon.classList.add("fa-minus");

      }

    });

  });

}
