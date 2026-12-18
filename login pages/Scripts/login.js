const passwordInput = document.querySelector('.js-myInput')
const togglePasswordBtn = document.querySelector(".show-password-checkbox")

togglePasswordBtn.addEventListener('click', showPassword)

function showPassword() {
  if(passwordInput.type === 'password') {
    passwordInput.type = 'text'
  } else {
    passwordInput.type = 'password'
  }
}

console.log(passwordInput)