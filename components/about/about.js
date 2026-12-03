import { revealOnScroll } from "../../utils/reveal/reveal.js";

export function initAbout() {
  revealOnScroll("#about .about-photo", { type: "left", enterAt: "5%" });
  revealOnScroll("#about .about-content", { type: "right", enterAt: "5%" });
  revealOnScroll("#about .stat", { type: "zoom", stagger: 150 });

  // numbers count up every time the stats come into view
  const stats = document.querySelectorAll("#about .stat strong");
  if (!stats.length || !("IntersectionObserver" in window)) return;

  const original = new Map();
  const frames = new Map();
  const running = new Set();

  stats.forEach((el) => original.set(el, el.textContent.trim()));

  function split(el) {
    const text = original.get(el);
    return { target: parseInt(text, 10), suffix: text.replace(/[0-9]/g, "") };
  }

  function countUp(el) {
    const { target, suffix } = split(el);
    if (isNaN(target)) return;

    const duration = 1500;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target) + suffix;
      if (progress < 1) frames.set(el, requestAnimationFrame(step));
    }

    frames.set(el, requestAnimationFrame(step));
  }

  function reset(el) {
    cancelAnimationFrame(frames.get(el));
    running.delete(el);
    const { suffix } = split(el);
    el.textContent = "0" + suffix;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.intersectionRatio >= 0.6 && !running.has(el)) {
          running.add(el);
          countUp(el);
        } else if (entry.intersectionRatio === 0) {
          reset(el);
        }
      });
    },
    { threshold: [0, 0.6] }
  );

  stats.forEach((el) => observer.observe(el));
}
