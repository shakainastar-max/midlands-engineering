export function initHeader() {
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("menu-toggle");
  if (!header || !nav || !toggle) return;

  const barsIcon = '<i class="fa-solid fa-bars"></i>';
  const closeIcon = '<i class="fa-solid fa-xmark"></i>';

  function closeMenu() {
    nav.classList.remove("open");
    toggle.innerHTML = barsIcon;
    toggle.setAttribute("aria-expanded", "false");
  }

  // open and close the mobile menu
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.innerHTML = isOpen ? closeIcon : barsIcon;
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // close the menu after a link is tapped
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // solid background once the page scrolls
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 50);
  }
  window.addEventListener("scroll", onScroll);
  onScroll();

  // highlight the link of the section you are on
  const links = nav.querySelectorAll('a[href^="#"]:not(.nav-cta)');
  const sections = [...links]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
          );
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}
