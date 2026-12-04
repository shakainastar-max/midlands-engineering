import { revealOnScroll } from "../../utils/reveal/reveal.js";

export function initContact() {
  revealOnScroll("#contact .contact-head", { type: "up" });
  revealOnScroll("#contact .contact-form", { type: "left", enterAt: "5%" });
  revealOnScroll("#contact .contact-info", { type: "right", enterAt: "5%" });

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  const button = form.querySelector(".form-btn");
  const label = button.querySelector("span");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // the form still has the placeholder ID, so tell the developer, not the customer
    if (form.action.includes("YOUR_FORM_ID")) {
      status.className = "form-status error";
      status.textContent = "Form not connected yet: put your Formspree ID in contact.html.";
      return;
    }

    button.disabled = true;
    label.textContent = "Sending...";
    status.className = "form-status";
    status.textContent = "";

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error("HTTP " + res.status);

      form.reset();
      status.className = "form-status ok";
      status.textContent = "Thank you! We have your request and will contact you shortly.";
    } catch (err) {
      status.className = "form-status error";
      status.textContent =
        "Sorry, something went wrong. Please call or WhatsApp us instead.";
    } finally {
      button.disabled = false;
      label.textContent = "Send Request";
    }
  });
}