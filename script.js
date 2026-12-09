import { initHeader } from "./components/header/header.js";
import { initHero } from "./components/hero/hero.js";
import { initAbout } from "./components/about/about.js";
import { initServices } from "./components/services/service.js";
import { initWhy } from "./components/why/why.js";
import { initHow } from "./components/how/how.js";
import { initContact } from "./components/contact/contact.js";
import { initFooter } from "./components/footer/footer.js";
import { initFAQ } from "./components/faq/faq.js";
import { initIndustries } from "./components/industries/industries.js";
import { initTestimonial } from "./components/testimonial/testimonial.js";            // top, with the other imports



(loadComponent("contact", "components/contact/contact.html"), // inside Promise.all([...])
  initContact()); // after initHow();

async function loadComponent(id, file) {
  const target = document.getElementById(id);
  if (!target) {
    console.error('No <section id="' + id + '"> found in index.html');
    return;
  }

  try {
    const res = await fetch(file);
    if (!res.ok) throw new Error("HTTP " + res.status);
    target.innerHTML = await res.text();
  } catch (err) {
    console.error("Could not load " + file, err);
  }
}

async function init() {
  await Promise.all([
    loadComponent("header", "components/header/header.html"),
    loadComponent("hero", "components/hero/hero.html"),
    loadComponent("about", "components/about/about.html"),
    loadComponent("services", "components/services/service.html"),
    loadComponent("why", "components/why/why.html"),
    loadComponent("how", "components/how/how.html"),
    loadComponent("contact", "components/contact/contact.html"),
    loadComponent("footer", "components/footer/footer.html"),
    loadComponent("faq", "components/faq/faq.html"),
    loadComponent("industries", "components/industries/industries.html"),
        loadComponent("testimonial", "components/testimonial/testimonial.html"),           // inside Promise.all([...])

                                                                     // after initHow();

  ]);

  initHeader();
  initHero();
  initAbout();
  initServices();
  initIndustries();
  initWhy();
  initHow();
  initContact();
  initFooter();
  initFAQ();
  initTestimonial();
}

init();
