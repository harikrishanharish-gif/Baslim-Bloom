const dishes = [
  {
    name: "Green Goddess Bowl",
    category: "Veg",
    price: 14,
    description: "Herby grains, avocado, crunchy greens & our dreamy tahini.",
    image: "photo-1512621776951-a57141f2eefd",
    alt: "Fresh green goddess salad bowl"
  },
  {
    name: "Sunday Roast Chicken",
    category: "Non-Veg",
    price: 18,
    description: "Herb-roasted chicken, buttery mash & pan gravy.",
    image: "photo-1532550907401-a500c9a57435",
    alt: "Roasted chicken served with vegetables"
  },
  {
    name: "Roasted Tomato Toast",
    category: "Veg",
    price: 12,
    description: "Whipped ricotta, slow-roasted tomatoes & garden basil.",
    image: "photo-1525351484163-7529414344d8",
    alt: "Toast with tomatoes and fresh herbs"
  },
  {
    name: "Little Lemon Tart",
    category: "Desserts",
    price: 9,
    description: "Sunny lemon curd, crisp pastry & a cloud of cream.",
    image: "photo-1519915028121-7d3463d20b13",
    alt: "Lemon tart topped with fresh fruit"
  },
  {
    name: "Miso-glazed Eggplant",
    category: "Veg",
    price: 15,
    description: "Sweet-savoury miso, sesame crunch & fluffy jasmine rice.",
    image: "photo-1547592180-85f173990554",
    alt: "Colourful vegetable bowl with grains",
    isNew: true
  },
  {
    name: "Pistachio Rose Panna Cotta",
    category: "Desserts",
    price: 10,
    description: "Silky vanilla cream, rose syrup & toasted pistachio.",
    image: "photo-1488477181946-6428a0291777",
    alt: "Creamy dessert garnished with fruit",
    isNew: true
  },
  {
    name: "Crispy Fish Tacos",
    category: "Non-Veg",
    price: 16,
    description: "Golden fish, zingy slaw & a squeeze of lime.",
    image: "photo-1551504734-5ee1c4a1479b",
    alt: "Fish tacos topped with fresh slaw"
  },
  {
    name: "Chocolate Cloud Cake",
    category: "Desserts",
    price: 11,
    description: "Rich chocolate, a soft centre & whipped vanilla cream.",
    image: "photo-1578985545062-69928b1d9587",
    alt: "Chocolate cake with a rich frosting"
  }
];

const menuGrid = document.querySelector("#menu-grid");
const cartCount = document.querySelector(".cart-count");
const cartLink = document.querySelector(".cart-link");
let cartTotal = 0;

function renderDishes(category = "All") {
  const visibleDishes = category === "All"
    ? dishes
    : dishes.filter((dish) => dish.category === category);

  menuGrid.innerHTML = visibleDishes.map((dish) => `
    <article class="menu-card">
      <div class="dish-image-wrap">
        <img class="dish-image" src="https://images.unsplash.com/${dish.image}?auto=format&fit=crop&w=700&q=80" alt="${dish.alt}" loading="lazy">
        <span class="dish-tag${dish.isNew ? " new-tag" : ""}">${dish.isNew ? "NEW ✳" : dish.category}</span>
      </div>
      <div class="dish-content">
        <div class="dish-heading"><h3>${dish.name}</h3><span class="dish-price">$${dish.price}</span></div>
        <p class="dish-description">${dish.description}</p>
        <button class="add-button" type="button" aria-label="Add ${dish.name} to bag">+ Add to bag</button>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-button.active")?.classList.remove("active");
    document.querySelector(".filter-button[aria-pressed='true']")?.setAttribute("aria-pressed", "false");
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderDishes(button.dataset.filter);
  });
});

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;

  cartTotal += 1;
  cartCount.textContent = cartTotal;
  cartLink.setAttribute("aria-label", `Cart, ${cartTotal} ${cartTotal === 1 ? "item" : "items"}`);
  button.textContent = "✓ Added";
  button.classList.add("added");
  window.setTimeout(() => {
    button.textContent = "+ Add to bag";
    button.classList.remove("added");
  }, 1100);
});

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("open");
  }
});

document.querySelector("#order-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = document.querySelector("#form-feedback");

  if (!form.reportValidity()) return;

  const name = form.elements.name.value.trim();
  if (name.length < 2) {
    form.elements.name.setCustomValidity("Please enter at least two characters.");
    form.elements.name.reportValidity();
    form.elements.name.setCustomValidity("");
    return;
  }

  feedback.textContent = `Thanks, ${name}! Your note is ready — this demo doesn't send messages yet.`;
  form.reset();
});

renderDishes();
