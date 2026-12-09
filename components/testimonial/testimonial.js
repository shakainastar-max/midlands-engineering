import { revealOnScroll } from "../../utils/reveal/reveal.js";

/* ------------------------------------------------------------------
   ADD REAL CLIENT COMMENTS HERE.
   Only use comments a client has actually given you, with their
   permission to use the name. Copy this block for each comment:

   {
     name: "Client name",
     detail: "Toyota Hilux owner",
     text: "Their comment, as they gave it.",
   },

   While this list is empty, the slider stays hidden.
------------------------------------------------------------------ */
const reviews = [];

export function initTestimonial() {
  revealOnScroll("#testimonial .t-head", { type: "up" });
  revealOnScroll("#testimonial .t-google", { type: "zoom" });

  const slider = document.getElementById("t-slider");
  const track = document.getElementById("t-track");
  const dotsBox = document.getElementById("t-dots");
  const prev = document.getElementById("t-prev");
  const next = document.getElementById("t-next");
  if (!slider || !track) return;

  // no real comments yet: hide the slider
  if (!reviews.length) {
    slider.hidden = true;
    return;
  }

  // build the cards (textContent keeps any odd characters safe)
  reviews.forEach((r) => {
    const card = document.createElement("article");
    card.className = "t-card";

    const quote = document.createElement("i");
    quote.className = "fa-solid fa-quote-left t-quote-icon";

    const text = document.createElement("p");
    text.className = "t-text";
    text.textContent = r.text;

    const person = document.createElement("div");
    person.className = "t-person";

    const avatar = document.createElement("div");
    avatar.className = "t-avatar";
    avatar.textContent = r.name.trim().charAt(0).toUpperCase();

    const info = document.createElement("div");
    const name = document.createElement("div");
    name.className = "t-name";
    name.textContent = r.name;
    const detail = document.createElement("div");
    detail.className = "t-detail";
    detail.textContent = r.detail || "";

    info.append(name, detail);
    person.append(avatar, info);
    card.append(quote, text, person);
    track.append(card);
  });

  revealOnScroll("#testimonial .t-card", { type: "up", stagger: 120 });

  let index = 0;
  let timer = null;
  const gap = 24;

  function perView() {
    if (window.innerWidth >= 993) return 3;
    if (window.innerWidth >= 641) return 2;
    return 1;
  }

  function maxIndex() {
    return Math.max(0, reviews.length - perView());
  }

  function buildDots() {
    dotsBox.innerHTML = "";
    for (let i = 0; i <= maxIndex(); i++) {
      const dot = document.createElement("button");
      dot.className = "t-dot";
      dot.setAttribute("aria-label", "Go to testimonial " + (i + 1));
      dot.addEventListener("click", () => {
        goTo(i);
        restart();
      });
      dotsBox.append(dot);
    }
  }

  function goTo(i) {
    const max = maxIndex();
    index = i > max ? 0 : i < 0 ? max : i;

    const card = track.children[0];
    const step = card.offsetWidth + gap;
    track.style.transform = "translateX(" + -index * step + "px)";

    [...dotsBox.children].forEach((d, n) =>
      d.classList.toggle("active", n === index)
    );
  }

  function start() {
    if (reviews.length <= perView()) return; // nothing to scroll
    timer = setInterval(() => goTo(index + 1), 6000);
  }

  function stop() {
    clearInterval(timer);
  }

  function restart() {
    stop();
    start();
  }

  prev.addEventListener("click", () => {
    goTo(index - 1);
    restart();
  });

  next.addEventListener("click", () => {
    goTo(index + 1);
    restart();
  });

  // pause while the mouse or a finger is on the slider
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("touchstart", stop, { passive: true });
  slider.addEventListener("touchend", start);

  window.addEventListener("resize", () => {
    buildDots();
    goTo(Math.min(index, maxIndex()));
  });

  buildDots();
  goTo(0);
  start();

  // with only a few comments, the arrows and dots are not needed
  if (reviews.length <= perView()) {
    slider.querySelector(".t-controls").style.display = "none";
  }
}