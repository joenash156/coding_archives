const hamburgerButton = document.querySelector("#hamburger-toggle");
const slideBar = document.querySelector("#slidebar");

hamburgerButton.addEventListener("click", openSlideBar);

//Function to open sidebar.
function openSlideBar() {
  if (!slideBar.classList.contains("open")) {
    slideBar.classList.add("open")
  }
  else {
    slideBar.classList.remove("open")
  };
}
