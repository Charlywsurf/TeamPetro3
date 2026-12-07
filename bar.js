const navMenu = document.querySelector(".nav-menu");
const navToggle = document.querySelector(".nav-toggle");
const navBar = navToggle?.querySelector(".uil-bars");
const navClose = navToggle?.querySelector(".uil-times");

function setMenuOpen(open) {
  navMenu?.classList.toggle("nav-menu_visible", open);
  navToggle?.setAttribute("aria-expanded", String(open));
  navToggle?.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  navBar?.classList.toggle("uil-visible", !open);
  navClose?.classList.toggle("uil-visible", open);
}

if (navMenu && navToggle) {
  setMenuOpen(false);
  navToggle.addEventListener("click", () => {
    setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });
}

