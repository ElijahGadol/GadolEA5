// Hamburger menu: shows and hides the navigation links on small screens.

const button = document.querySelector(".menu-button");
const nav = document.querySelector("#primary-nav");

button.addEventListener("click", function () {
  // toggle() adds the "open" class if it's missing, removes it if it's there,
  // and returns true when the menu is now open.
  const isOpen = nav.classList.toggle("open");

  // Tell screen readers whether the menu is open or closed.
  button.setAttribute("aria-expanded", isOpen);
});
