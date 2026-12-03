export function revealOnScroll(targets, options = {}) {
  const {
    type = "up",      // "up" | "left" | "right" | "zoom"
    stagger = 120,    // ms between items in the same row
    delay = null,     // optional: (element, index) => milliseconds
    enterAt = "12%",  // how far into the screen before it animates
  } = options;

  const elements =
    typeof targets === "string"
      ? Array.from(document.querySelectorAll(targets))
      : Array.from(targets);

  if (!elements.length) return;
  if (!("IntersectionObserver" in window)) return; // old browser: show everything

  elements.forEach((el) => {
    el.classList.add("reveal");
    el.dataset.anim = type;
  });

  // items in the same row appear one after another
  function getDelay(el, index) {
    if (typeof delay === "function") return delay(el, index);
    const siblings = Array.from(el.parentElement.children);
    const row = siblings.filter((s) => Math.abs(s.offsetTop - el.offsetTop) < 5);
    return row.indexOf(el) * stagger;
  }

  // plays the animation when the item comes into view
  const showObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.classList.contains("visible")) return;
        el.style.setProperty("--delay", getDelay(el, elements.indexOf(el)) + "ms");
        el.classList.add("visible");
      });
    },
    { rootMargin: "0px 0px -" + enterAt + " 0px", threshold: 0 }
  );

  // resets the item once it has fully left the screen, so it can play again
  const hideObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) entry.target.classList.remove("visible");
      });
    },
    { threshold: 0 }
  );

  elements.forEach((el) => {
    showObserver.observe(el);
    hideObserver.observe(el);
  });
}
