const cards = [
  {
    id: 1,
    title: "Беспроводные наушники",
    subtitle: "Аудио",
    price: 4990,
    imageSrc: "./наушники.jpg",
    filter: "audio",
  },
  {
    id: 2,
    title: "Мышь",
    subtitle: "Аксессуары",
    price: 2490,
    imageSrc: "./мышь.jpg",
    filter: "accessories",
  },
  {
    id: 3,
    title: "Клавиатура",
    subtitle: "Аксессуары",
    price: 5990,
    imageSrc: "./клавиатура.jpg",
    filter: "accessories",
  },
  {
    id: 4,
    title: "Колонка",
    subtitle: "Аудио",
    price: 3490,
    imageSrc: "./колонка.jpg",
    filter: "audio",
  },
];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  const savedCart = JSON.parse(localStorage.getItem("cart"));

  if (!savedCart) return;
  cart = savedCart;
}

let cart = [];

const cardsElement = document.querySelector("[data-js-cards]");

cardsElement.addEventListener("click", (event) => {
  const button = event.target.closest("[data-js-button]");
  if (!button) return;
  const cardByButtonId = cards.find(
    (card) => card.id === Number(button.dataset.jsButton),
  );
  if (!cardByButtonId) return;
  if (cart.includes(cardByButtonId.id)) {
    cart.splice(cart.indexOf(cardByButtonId.id), 1);
    button.classList.remove("is-active");
    updateCards();
    saveCart();
    return;
  }
  cart.push(cardByButtonId.id);
  button.classList.add("is-active");
  updateCards();
  saveCart();
});
const searchInputElement = document.querySelector("[data-js-input]");
const filtersElement = document.querySelector("[data-js-filters]");

let lastFilterButton = filtersElement.firstElementChild;
let currentFilter = "all";
filtersElement.firstElementChild.classList.add("is-active");

function updateCards() {
  renderCards(
    cards.filter((card) => {
      return (
        (currentFilter === "all" || card.filter === currentFilter) &&
        card.title
          .toLowerCase()
          .includes(searchInputElement.value.toLowerCase())
      );
    }),
  );
}

filtersElement.addEventListener("click", (event) => {
  const button = event.target.closest("[data-js-filters-button]");
  if (!button) return;
  lastFilterButton.classList.remove("is-active");
  button.classList.add("is-active");
  lastFilterButton = button;
  currentFilter = button.dataset.jsFiltersButton;

  updateCards();
});

searchInputElement.addEventListener("input", () => {
  updateCards();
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
  cards.forEach((card) => {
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
          class="card__button ${cart.includes(card.id) ? "is-active" : ""}"
          type="button"
          data-js-button="${card.id}"
        >
          ${cart.includes(card.id) ? "В корзине" : "В корзину"}
        </button>
      </article>
    `,
    );
  });
  renderCart();
}

loadCart();
renderCards(cards);
