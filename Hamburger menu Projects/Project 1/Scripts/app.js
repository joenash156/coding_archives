const hamburgerToggle = document.querySelector("#hamburger-toggle");
const navBar = document.querySelector("#navbar");

hamburgerToggle.addEventListener("click", onHamburgerClick);

function onHamburgerClick() {
  if (!navBar.classList.contains("open")) {
    navBar.classList.add("open");
  }
  else {
    navBar.classList.remove("open");
  };
}