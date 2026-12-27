const buttonElement = document.querySelector("[data-js-button]");

let isInCart = false;

buttonElement.addEventListener("click", () => {
  isInCart = !isInCart;
  buttonElement.classList.toggle("is-active", isInCart);
  if (isInCart) {
    buttonElement.textContent = "В корзине";
    return;
  }

  buttonElement.textContent = "В корзину";
});
