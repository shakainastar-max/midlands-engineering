import { initHeader } from "./components/header/header.js";
import { initAbout } from "./components/About/about.js";

async function loadComponent(id, file) {
  const target = document.getElementById(id);
  if (!target) return;

  try {
    const res = await fetch(file);
    if (!res.ok) throw new Error(res.status);
    target.innerHTML = await res.text();
  } catch (err) {
    console.error("Could not load " + file, err);
  }
}

async function init() {
  // 1. load all the HTML first
  await Promise.all([
    loadComponent("header", "components/header/header.html"),
    loadComponent("hero", "components/hero/hero.html"),
    loadComponent("about", "components/About/about.html"),
    // add one line per component as you build it
  ]);

  // 2. then start each component's own JavaScript
  initHeader();
  initAbout();
}

init();