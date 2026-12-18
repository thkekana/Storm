const products = [
  {
    id: 1,
    brand: "Chanel",
    name: "Classic Double Flap",
    price: 3650,
    grade: "GRADE A",
    badge: "ICON",
    categories: ["icon", "new"],
    professional: true,
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=84",
    description: "Quilted lambskin, signature turn-lock and chain strap. An enduring house code with exceptional on-camera presence."
  },
  {
    id: 2,
    brand: "Bottega Veneta",
    name: "Jodie Mini",
    price: 2350,
    grade: "GRADE A",
    badge: "NEW IN",
    categories: ["new", "evening"],
    professional: true,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=84",
    description: "Supple intrecciato leather in a sculptural knotted silhouette. Compact, recognisable and made for close-up detail."
  },
  {
    id: 3,
    brand: "Louis Vuitton",
    name: "Capucines BB",
    price: 2950,
    grade: "GRADE A",
    badge: "PRODUCTION",
    categories: ["icon"],
    professional: true,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=84",
    description: "A refined top-handle shape with structured lines and discreet house signatures. Polished enough for every frame."
  },
  {
    id: 4,
    brand: "Prada",
    name: "Cleo Brushed Leather",
    price: 1850,
    grade: "GRADE B",
    badge: "MEMBER FAVOURITE",
    categories: ["new"],
    professional: true,
    image: "https://images.unsplash.com/photo-1585488434455-1e7b6b27ba12?auto=format&fit=crop&w=900&q=84",
    description: "A clean, curved shoulder silhouette in polished leather. Minimal lines give it a distinctly contemporary point of view."
  },
  {
    id: 5,
    brand: "Gucci",
    name: "Jackie 1961",
    price: 2100,
    grade: "GRADE B",
    badge: "ARCHIVE ICON",
    categories: ["icon"],
    professional: false,
    image: "https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=900&q=84",
    description: "The curved hobo silhouette and piston closure make this revival instantly identifiable and effortless to wear."
  },
  {
    id: 6,
    brand: "Saint Laurent",
    name: "Le 5 à 7",
    price: 1750,
    grade: "GRADE B",
    badge: "EVENING",
    categories: ["evening"],
    professional: true,
    image: "https://images.unsplash.com/photo-1566150902887-9679ecc155ba?auto=format&fit=crop&w=900&q=84",
    description: "A compact shoulder bag with a clean hobo line and signature Cassandre hardware. Understated from day into evening."
  },
  {
    id: 7,
    brand: "Chanel",
    name: "Boy Bag Small",
    price: 3250,
    grade: "GRADE A",
    badge: "ICON",
    categories: ["icon", "evening"],
    professional: true,
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=84",
    description: "Graphic quilting, bold hardware and a structured form give this house signature a sharper, modern attitude."
  },
  {
    id: 8,
    brand: "Jacquemus",
    name: "Le Bambino Long",
    price: 1350,
    grade: "GRADE C",
    badge: "NEW IN",
    categories: ["new", "evening"],
    professional: true,
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=84&sat=-30",
    description: "An elongated mini profile with a crisp top handle. Directional proportions make it a natural editorial accent."
  }
];

const state = {
  visibleCount: 4,
  category: "all",
  selectedBrands: [],
  maxPrice: 5000,
  reservation: JSON.parse(localStorage.getItem("tbv-reservation") || "[]"),
  activeProduct: null,
  hireType: "personal"
};

const money = value => `R${Number(value).toLocaleString("en-ZA")}`;
const today = new Date();
const todayString = today.toISOString().split("T")[0];
const futureDate = days => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
};

const productGrid = document.querySelector("#product-grid");
const overlay = document.querySelector("#overlay");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(title, message) {
  document.querySelector("#toast-title").textContent = title;
  document.querySelector("#toast-message").textContent = message;
  toast.classList.add("active");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("active"), 3800);
}

function productCard(product) {
  return `
    <article class="product-card reveal visible" data-product-id="${product.id}">
      <div class="product-image" tabindex="0" role="button" aria-label="View ${product.brand} ${product.name}">
        <img src="${product.image}" alt="${product.brand} ${product.name}" loading="lazy" />
        <span class="product-badge">${product.badge}</span>
        <button class="wishlist-button" data-wishlist="${product.id}" aria-label="Save ${product.name}">♡</button>
        <button class="quick-view" data-quick-view="${product.id}">View details</button>
      </div>
      <div class="product-meta">
        <p class="product-brand">${product.brand}</p>
        <div><h3 class="product-name">${product.name}</h3><span class="product-price">${money(product.price)} / month</span></div>
        <p class="product-use">${product.professional ? "Personal + production hire" : "Personal lease"}</p>
      </div>
    </article>`;
}

function filteredProducts() {
  return products.filter(product => {
    const categoryMatch = state.category === "all" || product.categories.includes(state.category);
    const brandMatch = state.selectedBrands.length === 0 || state.selectedBrands.includes(product.brand);
    return categoryMatch && brandMatch && product.price <= state.maxPrice;
  });
}

function renderProducts() {
  const matches = filteredProducts();
  const visible = matches.slice(0, state.visibleCount);
  productGrid.innerHTML = visible.length
    ? visible.map(productCard).join("")
    : `<div class="empty-state" style="grid-column:1/-1"><span>◇</span><h3>No pieces match</h3><p>Try clearing a filter to see more of the collection.</p></div>`;
  document.querySelector("#show-all-products").classList.toggle("hidden", visible.length >= matches.length);
}

function openLayer(element) {
  closeLayers(false);
  element.classList.add("active");
  element.setAttribute("aria-hidden", "false");
  overlay.classList.add("active");
  document.body.classList.add("no-scroll");
  setTimeout(() => element.querySelector("button, input, select, textarea")?.focus(), 50);
}

function closeLayers(restoreScroll = true) {
  document.querySelectorAll(".drawer.active, .modal.active").forEach(element => {
    element.classList.remove("active");
    element.setAttribute("aria-hidden", "true");
  });
  overlay.classList.remove("active");
  if (restoreScroll) document.body.classList.remove("no-scroll");
}

function openProduct(id) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;
  state.activeProduct = product;
  state.hireType = "personal";
  document.querySelector("#modal-product-image").src = product.image;
  document.querySelector("#modal-product-image").alt = `${product.brand} ${product.name}`;
  document.querySelector("#modal-product-brand").textContent = product.brand;
  document.querySelector("#modal-product-name").textContent = product.name;
  document.querySelector("#modal-product-description").textContent = product.description;
  document.querySelector("#modal-product-grade").textContent = product.grade;
  document.querySelectorAll(".hire-toggle button").forEach(button => button.classList.toggle("active", button.dataset.hire === "personal"));
  const productionButton = document.querySelector('[data-hire="professional"]');
  productionButton.disabled = !product.professional;
  productionButton.title = product.professional ? "" : "This owner has not enabled production use";
  updateModalPrice();
  document.querySelector("#lease-from").value = futureDate(3);
  document.querySelector("#lease-until").value = futureDate(10);
  openLayer(document.querySelector("#product-modal"));
}

function updateModalPrice() {
  const product = state.activeProduct;
  if (!product) return;
  document.querySelector("#modal-price").innerHTML = state.hireType === "personal"
    ? `${money(product.price)} <span>/ MONTH · MEMBERSHIP ELIGIBILITY APPLIES</span>`
    : `From ${money(Math.round(product.price * 1.35))} <span>/ PROJECT · ITEMISED QUOTE</span>`;
  document.querySelector("#add-reservation").textContent = state.hireType === "personal" ? "Add to reservation" : "Add to production pull";
}

function saveReservation() {
  localStorage.setItem("tbv-reservation", JSON.stringify(state.reservation));
}

function renderReservation() {
  const content = document.querySelector("#reservation-content");
  const checkout = document.querySelector(".reservation-checkout");
  document.querySelectorAll(".bag-count").forEach(count => count.textContent = state.reservation.length);
  if (!state.reservation.length) {
    content.innerHTML = `<div class="empty-state"><span>◇</span><h3>Your bag is empty</h3><p>Save a piece from the collection to begin your reservation.</p><a class="button button-outline drawer-close-link" href="#collection">Explore the collection</a></div>`;
    checkout.classList.add("hidden");
    return;
  }
  content.innerHTML = state.reservation.map(item => {
    const product = products.find(productItem => productItem.id === item.productId);
    return `<div class="reservation-item"><img src="${product.image}" alt="${product.name}" /><div><p>${product.brand} · ${item.hireType === "professional" ? "PRODUCTION" : "PERSONAL"}</p><h3>${product.name}</h3><p>${item.from} → ${item.until}</p><p>${money(item.price)}</p><button data-remove-reservation="${item.key}">Remove</button></div></div>`;
  }).join("");
  const total = state.reservation.reduce((sum, item) => sum + item.price, 0);
  document.querySelector("#reservation-total").textContent = money(total);
  checkout.classList.remove("hidden");
}

function addToReservation() {
  if (!state.activeProduct) return;
  const from = document.querySelector("#lease-from").value;
  const until = document.querySelector("#lease-until").value;
  if (!from || !until || new Date(until) <= new Date(from)) {
    showToast("Check your dates", "The return date must be after the start date.");
    return;
  }
  const duplicate = state.reservation.some(item => item.productId === state.activeProduct.id && item.hireType === state.hireType);
  if (duplicate) {
    closeLayers();
    showToast("Already in your bag", "You can update the dates during checkout.");
    return;
  }
  const price = state.hireType === "professional" ? Math.round(state.activeProduct.price * 1.35) : state.activeProduct.price;
  state.reservation.push({
    key: Date.now(),
    productId: state.activeProduct.id,
    hireType: state.hireType,
    from,
    until,
    price
  });
  saveReservation();
  renderReservation();
  closeLayers();
  showToast("Added to your reservation", `${state.activeProduct.name} is waiting in your bag.`);
}

function openSearch() {
  const panel = document.querySelector("#search-panel");
  panel.classList.add("active");
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  setTimeout(() => document.querySelector("#search-input").focus(), 100);
}

function closeSearch() {
  const panel = document.querySelector("#search-panel");
  panel.classList.remove("active");
  panel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function searchProducts(query) {
  const resultContainer = document.querySelector("#search-results");
  const value = query.trim().toLowerCase();
  if (!value) {
    resultContainer.innerHTML = `<p>Popular now</p><div class="search-chips"><button>Chanel</button><button>Evening bags</button><button>New arrivals</button><button>Under R2,000</button></div>`;
    return;
  }
  const results = products.filter(product => `${product.brand} ${product.name} ${product.categories.join(" ")}`.toLowerCase().includes(value));
  resultContainer.innerHTML = results.length
    ? `<p>${results.length} ${results.length === 1 ? "piece" : "pieces"} found</p><div class="search-result-list">${results.map(product => `<article class="search-result-card" data-search-product="${product.id}" tabindex="0"><img src="${product.image}" alt="${product.name}" /><h3>${product.name}</h3><p>${product.brand} · ${money(product.price)}</p></article>`).join("")}</div>`
    : `<div class="empty-state"><span>◇</span><h3>Nothing in the vault</h3><p>Try a designer, style or colour instead.</p></div>`;
}

renderProducts();
renderReservation();

document.querySelectorAll('input[type="date"]').forEach(input => input.min = todayString);

document.addEventListener("click", event => {
  const quickView = event.target.closest("[data-quick-view]");
  const productImage = event.target.closest(".product-image");
  if (quickView) {
    event.stopPropagation();
    openProduct(quickView.dataset.quickView);
  } else if (productImage && !event.target.closest(".wishlist-button")) {
    openProduct(productImage.closest(".product-card").dataset.productId);
  }

  const wishlist = event.target.closest("[data-wishlist]");
  if (wishlist) {
    event.stopPropagation();
    wishlist.classList.toggle("active");
    wishlist.textContent = wishlist.classList.contains("active") ? "♥" : "♡";
    showToast(wishlist.classList.contains("active") ? "Saved to your wishlist" : "Removed from your wishlist", "Sign in to keep your favourites across devices.");
  }

  const removeButton = event.target.closest("[data-remove-reservation]");
  if (removeButton) {
    state.reservation = state.reservation.filter(item => item.key !== Number(removeButton.dataset.removeReservation));
    saveReservation();
    renderReservation();
  }

  const searchProduct = event.target.closest("[data-search-product]");
  if (searchProduct) {
    closeSearch();
    openProduct(searchProduct.dataset.searchProduct);
  }

  if (event.target.closest(".drawer-close-link")) closeLayers();
});

document.querySelectorAll(".filter-tab").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter-tab").forEach(tab => tab.classList.remove("active"));
  button.classList.add("active");
  state.category = button.dataset.filter;
  state.visibleCount = 8;
  renderProducts();
}));

document.querySelector("#show-all-products").addEventListener("click", () => {
  state.visibleCount = products.length;
  renderProducts();
});

document.querySelector("#open-filters").addEventListener("click", () => openLayer(document.querySelector("#filter-drawer")));
document.querySelector("#apply-filters").addEventListener("click", () => {
  state.selectedBrands = [...document.querySelectorAll(".brand-filter:checked")].map(input => input.value);
  state.maxPrice = Number(document.querySelector("#price-filter").value);
  state.visibleCount = products.length;
  renderProducts();
  closeLayers();
  document.querySelector("#collection").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#clear-filters").addEventListener("click", () => {
  document.querySelectorAll(".brand-filter").forEach(input => input.checked = false);
  document.querySelectorAll(".swatches button").forEach(button => button.classList.remove("selected"));
  document.querySelector("#price-filter").value = 5000;
  document.querySelector("#price-filter-value").textContent = "Up to R5,000";
  state.selectedBrands = [];
  state.maxPrice = 5000;
  renderProducts();
});
document.querySelector("#price-filter").addEventListener("input", event => {
  document.querySelector("#price-filter-value").textContent = `Up to ${money(event.target.value)}`;
});
document.querySelectorAll(".swatches button").forEach(button => button.addEventListener("click", () => button.classList.toggle("selected")));

document.querySelectorAll(".hire-toggle button").forEach(button => button.addEventListener("click", () => {
  if (button.disabled) return;
  state.hireType = button.dataset.hire;
  document.querySelectorAll(".hire-toggle button").forEach(item => item.classList.toggle("active", item === button));
  updateModalPrice();
}));
document.querySelector("#add-reservation").addEventListener("click", addToReservation);

document.querySelectorAll(".reservation-trigger").forEach(button => button.addEventListener("click", () => openLayer(document.querySelector("#reservation-drawer"))));
document.querySelectorAll(".sign-in-trigger").forEach(button => button.addEventListener("click", () => openLayer(document.querySelector("#auth-modal"))));
document.querySelectorAll(".provider-trigger").forEach(button => button.addEventListener("click", () => openLayer(document.querySelector("#provider-modal"))));
document.querySelectorAll(".drawer-close, .modal-close").forEach(button => button.addEventListener("click", () => closeLayers()));
overlay.addEventListener("click", () => closeLayers());

document.querySelectorAll(".search-trigger").forEach(button => button.addEventListener("click", openSearch));
document.querySelector(".search-close").addEventListener("click", closeSearch);
document.querySelector("#search-input").addEventListener("input", event => searchProducts(event.target.value));
document.querySelector("#search-results").addEventListener("click", event => {
  const chip = event.target.closest(".search-chips button");
  if (chip) {
    const query = chip.textContent.replace(" bags", "").replace(" arrivals", "");
    document.querySelector("#search-input").value = query;
    searchProducts(query);
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeLayers();
    closeSearch();
    document.querySelector(".mobile-menu").classList.remove("active");
    document.querySelector(".menu-button").setAttribute("aria-expanded", "false");
  }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".product-image, [data-search-product]")) {
    event.preventDefault();
    const id = event.target.closest("[data-product-id]")?.dataset.productId || event.target.dataset.searchProduct;
    openProduct(id);
  }
});

const menuButton = document.querySelector(".menu-button");
menuButton.addEventListener("click", () => {
  const menu = document.querySelector(".mobile-menu");
  const active = menu.classList.toggle("active");
  menu.setAttribute("aria-hidden", String(!active));
  menuButton.setAttribute("aria-expanded", String(active));
  document.body.classList.toggle("no-scroll", active);
});
document.querySelectorAll(".mobile-menu a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".mobile-menu").classList.remove("active");
  menuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");
}));

document.querySelector(".announcement-close").addEventListener("click", event => event.target.closest(".announcement").remove());

document.querySelector("#value-range").addEventListener("input", event => {
  const value = Number(event.target.value);
  document.querySelector("#range-value").textContent = money(value);
  document.querySelector("#earning-value").textContent = `${money(Math.round(value * .07))} – ${money(Math.round(value * .1))}`;
});

document.querySelector("#project-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.target);
  const type = form.get("projectType");
  event.target.reset();
  showToast("Project brief started", `Your ${String(type).toLowerCase()} request is saved. We’ll guide you through the full brief next.`);
});

document.querySelector("#newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  event.target.reset();
  showToast("You’re on the list", "Private arrivals and vault notes are heading your way.");
});

document.querySelector("#auth-form").addEventListener("submit", event => {
  event.preventDefault();
  closeLayers();
  showToast("Demo sign-in complete", "Connect an authentication service to enable live accounts.");
});

document.querySelector("#provider-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.target);
  const model = form.get("model");
  event.target.reset();
  closeLayers();
  showToast("Appraisal request received", `${model} has been added to your provider application.`);
});

document.querySelectorAll(".choose-plan").forEach(button => button.addEventListener("click", () => {
  showToast(`${button.dataset.plan} selected`, "Create an account to continue with identity verification.");
  setTimeout(() => openLayer(document.querySelector("#auth-modal")), 450);
}));

document.querySelector("#checkout-button").addEventListener("click", () => {
  closeLayers();
  showToast("Reservation saved", "Sign in to verify eligibility and complete your booking.");
  setTimeout(() => openLayer(document.querySelector("#auth-modal")), 450);
});

document.querySelector("#back-to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));

window.addEventListener("scroll", () => document.querySelector("#site-header").classList.toggle("scrolled", window.scrollY > 20), { passive: true });

window.addEventListener("hashchange", () => {
  if (window.location.hash === "#signin") openLayer(document.querySelector("#auth-modal"));
});
