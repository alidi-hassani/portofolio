const menu = document.querySelector(".menu");
const nav = document.querySelector("header nav");
if (menu && nav) {
  menu.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(opened));
    menu.setAttribute("aria-label", opened ? "Fermer le menu" : "Ouvrir le menu");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Ouvrir le menu");
  }));
}
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();