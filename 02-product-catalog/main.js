const cards = [
  {
    title: "Беспроводные наушники",
    subtitle: "Аудио",
    price: 4990,
    imageSrc: "./наушники.jpg",
    filter: "audio",
    isInCart: false,
  },
  {
    title: "Мышь",
    subtitle: "Аксессуары",
    price: 2490,
    imageSrc: "./мышь.jpg",
    filter: "accessories",
    isInCart: false,
  },
  {
    title: "Клавиатура",
    subtitle: "Аксессуары",
    price: 5990,
    imageSrc: "./клавиатура.jpg",
    filter: "accessories",
    isInCart: false,
  },
  {
    title: "Колонка",
    subtitle: "Аудио",
    price: 3490,
    imageSrc: "./колонка.jpg",
    filter: "audio",
    isInCart: false,
  },
];

let cart = [];

const cardsElement = document.querySelector("[data-js-cards]");

cardsElement.addEventListener("click", (event) => {
  const button = event.target.closest("[data-js-button]");
  if (!button) return;
  cardByButtonId = cards[button.dataset.jsButton];
  if (cart.includes(cardByButtonId)) {
    cart.splice(
      cart.findIndex((card) => card === cardByButtonId),
      1,
    );
    cardByButtonId.isInCart = false;
    button.classList.remove("is-active");
    renderCards(cardsFiltered);
    return;
  }
  cart.push(cardByButtonId);
  cardByButtonId.isInCart = true;
  button.classList.add("is-active");
  renderCards(cardsFiltered);
});
const searchInputElement = document.querySelector("[data-js-input");
const filtersElement = document.querySelector("[data-js-filters]");

let lastFilterButton = filtersElement.firstElementChild;
let currentFilter = "all";
filtersElement.firstElementChild.classList.add("is-active");

let cardsFiltered = [...cards];
let cardsSearched = [];

filtersElement.addEventListener("click", (event) => {
  const button = event.target.closest("[data-js-filters-button]");
  if (!button) return;
  lastFilterButton.classList.remove("is-active");
  button.classList.add("is-active");
  lastFilterButton = button;
  currentFilter = button.dataset.jsFiltersButton;

  if (currentFilter === "all") {
    cardsFiltered = [...cards];
    return renderCards(cardsFiltered);
  }

  cardsFiltered = cards.filter((filteredCard) => {
    return filteredCard.filter === currentFilter;
  });
  renderCards(cardsFiltered);
});

searchInputElement.addEventListener("input", (event) => {
  cardsSearched = cardsFiltered.filter((card) => {
    return card.title.toLowerCase().includes(event.target.value.toLowerCase());
  });
  renderCards(cardsSearched);
});

const cartCountElement = document.querySelector("[data-js-cart-count]");

function renderCart() {
  cartCountElement.textContent = cart.length;
}

function renderCards(cards) {
  cardsElement.textContent = "";
  if (cards.length === 0) {
    cardsElement.textContent = "Товары не найдены";
    return;
  }
  cards.forEach((card, index) => {
    cardsElement.insertAdjacentHTML(
      "beforeend",
      `
      <article class="card">
        <div class="center-image">
          <img
            class="card__image center-image__image"
            src="${card.imageSrc}"
            alt="${card.title}"
            width="465"
            height="310"
          />
        </div>
        <h2 class="card__title">${card.title}</h2>
        <p class="card__subtitle">${card.subtitle}</p>
        <span class="card__price">${card.price} ₽</span>
        <button
          class="card__button ${card.isInCart ? "is-active" : ""}"
          type="button"
          data-js-button="${index}"
        >
          ${card.isInCart ? "В корзине" : "В корзину"}
        </button>
      </article>
    `,
    );
  });
  renderCart();
}

renderCards(cards);
