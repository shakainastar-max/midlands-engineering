export function initAbout() {
  const stats = document.querySelectorAll("#about .stat strong");
  if (!stats.length) return;

  function countUp(el) {
    const text = el.textContent.trim();          // for example "500+"
    const target = parseInt(text, 10);
    const suffix = text.replace(/[0-9]/g, "");   // for example "+"
    if (isNaN(target)) return;

    const duration = 1500;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  stats.forEach((el) => observer.observe(el));
}