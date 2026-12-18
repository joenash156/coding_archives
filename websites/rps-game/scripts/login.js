const inputElement = document.getElementById("password-input");
const hideButton = document.getElementById("hide-password-button");
const hide = document.getElementById("hide");
const unhide = document.getElementById("unhide");

hideButton.addEventListener('click', togglePassword);

function togglePassword() {
  if(inputElement.type == "password") {
    inputElement.type = "text";
    hide.style.display = "none";
    unhide.style.display = "block";
  }
  else {
    inputElement.type = "password";
    hide.style.display = "block";
    unhide.style.display = "none";
  }
}