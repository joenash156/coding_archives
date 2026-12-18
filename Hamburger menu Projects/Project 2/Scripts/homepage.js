const hamburgerButton = document.querySelector("#hamburger-button");
const sideBar = document.querySelector("#sidebar");

hamburgerButton.addEventListener("click", onHamburgerButton);

function onHamburgerButton() {
  if (!sideBar.classList.contains("open")) {
    sideBar.classList.add("open");
    hamburgerButton.innerHTML = "✕"
  }
  else {
    sideBar.classList.remove("open");
    hamburgerButton.innerHTML = "≡"
  };
}
