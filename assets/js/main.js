const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
const parents = document.querySelectorAll(".nav-parent");

function setMenu(button, open) {
  button.setAttribute("aria-expanded", String(open));
  button.parentElement.classList.toggle("is-open", open);
}

function closeMenus(except) {
  parents.forEach((button) => {
    if (button !== except) setMenu(button, false);
  });
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  parents.forEach((button) => {
    button.addEventListener("click", () => {
      closeMenus(button);
      setMenu(button, button.getAttribute("aria-expanded") !== "true");
    });
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenus();
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target)) closeMenus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const open = document.querySelector('.nav-parent[aria-expanded="true"]');
    closeMenus();
    if (open) open.focus();
  });
}
