const hamburgerButton = document.querySelector("#hamburger-button");
const slideBar = document.querySelector("#slidebar");
const mainHeader = document.querySelector("#mainheader");

hamburgerButton.addEventListener("click", onHamburgerButton);

function onHamburgerButton() {
  if (!slideBar.classList.contains("open") && !mainHeader.classList.contains("open-mh")) {
    slideBar.classList.add("open");
    mainHeader.classList.add("open-mh")
  }
  else {
    slideBar.classList.remove("open");
    mainHeader.classList.remove("open-mh");
  }
}