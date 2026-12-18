const hideButton = document.querySelector('#hide')
const unhideButton = document.querySelector('#unhide')
const passwordInputElement = document.querySelector('#password-input') 

unhideButton.addEventListener('click', () => {
  
  if(passwordInputElement.type === 'password') {
    passwordInputElement.type = 'text';
    hideButton.classList.remove('hidden')
    unhideButton.classList.add('hidden')
  }
  else {
    passwordInputElement.type = 'password';
  }
})
hideButton.addEventListener('click', () => {
  
  if(passwordInputElement.type === 'text') {
    passwordInputElement.type = 'password';
    hideButton.classList.add('hidden')
    unhideButton.classList.remove('hidden')
  }
  else {
    passwordInputElement.type = 'text';
  }
})