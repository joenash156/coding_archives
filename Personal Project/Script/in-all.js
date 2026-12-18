let cartQuantity = 0

function cartQuant() {
  cartQuantity = cartQuantity + 1
  document.querySelector('.js-shoppingCartCount').innerHTML = cartQuantity;
}

function showPassword() {
  let inputElement = document.querySelector('.js-password-bars');

  if(inputElement.type === 'password') {
    inputElement.type = 'text';
  }
  else {
    inputElement.type = 'password';
  }
}