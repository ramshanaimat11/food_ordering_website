// =========================================
// FLAVOUR HUB - COMPLETE MENU.JS (22 ITEMS)
// Exact IDs matched with menu.html + menuSearchInput fix
// =========================================

const menuItems = [
  // --- BURGERS (5 items) ---
  {
    id: 1,
    name: "Double Smash Cheeseburger",
    category: "Burger",
    price: 850,
    rating: 4.9,
    time: "15-20 min",
    badge: "BESTSELLER",
    desc: "Two juicy smashed beef patties, melted cheddar cheese, caramelized onions, pickles, and signature sauce on a toasted brioche bun.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    id: 2,
    name: "Crispy Zinger Crunch Burger",
    category: "Burger",
    price: 720,
    rating: 4.8,
    time: "15 min",
    badge: "SPICY",
    desc: "Golden crispy chicken fillet topped with lettuce, jalapenos, and smoky chipotle mayo.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600"
  },
  {
    id: 3,
    name: "Smoky BBQ Beef Burger",
    category: "Burger",
    price: 920,
    rating: 4.8,
    time: "20-25 min",
    badge: "CHEF SPECIAL",
    desc: "Juicy grilled beef patty glazed with hickory BBQ sauce, crispy onion rings, and swiss cheese.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600"
  },
  {
    id: 4,
    name: "Crispy Jalapeno Burger",
    category: "Burger",
    price: 740,
    rating: 4.7,
    time: "15-20 min",
    badge: "HOT",
    desc: "Crunchy fried chicken fillet loaded with fiery jalapenos, pepper jack cheese, and garlic mayo.",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600"
  },
  {
    id: 5,
    name: "Mushroom Swiss Burger",
    category: "Burger",
    price: 890,
    rating: 4.6,
    time: "20 min",
    badge: "CREAMY",
    desc: "Flame-grilled beef patty smothered in sautéed garlic mushrooms and melted Swiss cheese.",
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=600"
  },

  // --- PIZZAS (5 items) ---
  {
    id: 6,
    name: "Wood-Fired Pepperoni Pizza",
    category: "Pizza",
    price: 1650,
    rating: 4.9,
    time: "20-25 min",
    badge: "HOT & FRESH",
    desc: "Hand-tossed sourdough crust, rich tomato basil sauce, bubbling mozzarella, and crispy beef pepperoni.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600"
  },
  {
    id: 7,
    name: "Margherita Classico Pizza",
    category: "Pizza",
    price: 1350,
    rating: 4.7,
    time: "20 min",
    badge: "VEGETARIAN",
    desc: "Classic Italian pizza with San Marzano tomatoes, fresh mozzarella pearls, basil leaves, and olive oil.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
  },
  {
    id: 8,
    name: "Crown Crust Special Pizza",
    category: "Pizza",
    price: 1750,
    rating: 4.9,
    time: "25-30 min",
    badge: "BESTSELLER",
    desc: "Cheese-filled crown crust topped with tikka chicken, black olives, onions, and jalapenos.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600"
  },
  {
    id: 9,
    name: "Chicken Fajita Pizza",
    category: "Pizza",
    price: 1450,
    rating: 4.7,
    time: "25 min",
    badge: "POPULAR",
    desc: "Loaded with spicy fajita chicken, bell peppers, onions, olives, and extra mozzarella cheese.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
  },
  {
    id: 10,
    name: "BBQ Chicken Supreme",
    category: "Pizza",
    price: 1590,
    rating: 4.8,
    time: "25-30 min",
    badge: "SMOKY",
    desc: "Smoky BBQ sauce base topped with grilled chicken chunks, red onions, cilantro, and cheddar blend.",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600"
  },

  // --- ASIAN & SUSHI (4 items) ---
  {
    id: 11,
    name: "California Sushi Roll",
    category: "Asian",
    price: 1250,
    rating: 4.8,
    time: "20-25 min",
    badge: "FRESH",
    desc: "Fresh crab stick, creamy avocado, and cucumber wrapped in toasted sesame sushi rice.",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600"
  },
  {
    id: 12,
    name: "Spicy Tuna Sushi Roll",
    category: "Asian",
    price: 1350,
    rating: 4.8,
    time: "20-25 min",
    badge: "TOP RATED",
    desc: "Hand-rolled sushi with fresh tuna, spicy sriracha mayo, crunchy cucumber, and sesame seeds.",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600"
  },
  {
    id: 13,
    name: "Chicken Chowmein",
    category: "Asian",
    price: 850,
    rating: 4.7,
    time: "15-20 min",
    badge: "POPULAR",
    desc: "Wok-tossed noodles with tender chicken strips, crisp vegetables, and savory soy glaze.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600"
  },
  {
    id: 14,
    name: "Spicy Chicken Ramen",
    category: "Asian",
    price: 980,
    rating: 4.8,
    time: "20 min",
    badge: "HOT",
    desc: "Rich aromatic broth with wheat noodles, grilled chicken, soft-boiled egg, scallions, and chili oil.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600"
  },

  // --- HEALTHY BOWLS (4 items) ---
  {
    id: 15,
    name: "Quinoa Chicken Bowl",
    category: "Healthy",
    price: 980,
    rating: 4.8,
    time: "15-20 min",
    badge: "HEALTHY",
    desc: "Grilled herb chicken, fluffy quinoa, sliced avocado, cherry tomatoes, and mixed greens.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600"
  },
  {
    id: 16,
    name: "Mediterranean Falafel Bowl",
    category: "Healthy",
    price: 890,
    rating: 4.6,
    time: "15-20 min",
    badge: "VEGAN",
    desc: "Crispy herb falafel with creamy hummus, cucumber salad, kalamata olives, and warm quinoa.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600"
  },
  {
    id: 17,
    name: "Grilled Salmon Poke Bowl",
    category: "Healthy",
    price: 1450,
    rating: 4.9,
    time: "20-25 min",
    badge: "HIGH PROTEIN",
    desc: "Omega-rich grilled salmon over brown rice with edamame, avocado, mango, and sesame dressing.",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600"
  },
  {
    id: 18,
    name: "Avocado Caesar Salad Bowl",
    category: "Healthy",
    price: 780,
    rating: 4.7,
    time: "10-15 min",
    badge: "LOW CAL",
    desc: "Crisp romaine lettuce, grilled chicken breast, fresh avocado, parmesan shavings, and light Caesar dressing.",
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600"
  },

  // --- DESSERTS & DRINKS (4 items) ---
  {
    id: 19,
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 550,
    rating: 4.9,
    time: "15-20 min",
    badge: "BESTSELLER",
    desc: "Warm rich dark chocolate cake with a gooey molten chocolate center, dusted with powdered sugar.",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600"
  },
  {
    id: 20,
    name: "New York Cheesecake",
    category: "Desserts",
    price: 650,
    rating: 4.9,
    time: "10-15 min",
    badge: "SWEET",
    desc: "Creamy classic baked cheesecake on a buttery biscuit crust topped with fresh berry drizzle.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600"
  },
  {
    id: 21,
    name: "Fresh Mint Margarita",
    category: "Desserts",
    price: 350,
    rating: 4.7,
    time: "5-10 min",
    badge: "CHILLED",
    desc: "Chilled refreshing blend of fresh mint leaves, squeezed lime, black salt, and sparkling soda.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600"
  },
  {
    id: 22,
    name: "Iced Caramel Macchiato",
    category: "Desserts",
    price: 480,
    rating: 4.8,
    time: "5-10 min",
    badge: "ICED COFFEE",
    desc: "Chilled rich espresso layered with cold milk, vanilla syrup, and golden caramel drizzle.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  }
];

// =========================================
// RENDER, FILTER, SORT, SEARCH & CART LOGIC
// =========================================

let currentCategory = "All";
let currentSort = "popular";
let searchQuery = "";

const menuGrid = document.getElementById("foodGrid") || document.querySelector(".food-grid");
const itemCountEl = document.getElementById("itemCountText");
const categoryTitleEl = document.getElementById("menuHeading");
const categoryPills = document.querySelectorAll(".cat-pill");
const sortSelect = document.getElementById("sortSelect");
const menuSearchInput = document.getElementById("searchInput");

function renderMenu() {
  if (!menuGrid) return;

  let filtered = menuItems.filter(item => {
    const matchCat = currentCategory === "All" || item.category === currentCategory;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.desc.toLowerCase().includes(searchQuery) ||
      item.category.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (currentSort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  else if (currentSort === "price-low") filtered.sort((a, b) => a.price - b.price);
  else if (currentSort === "price-high") filtered.sort((a, b) => b.price - a.price);

  if (itemCountEl) itemCountEl.textContent = `Showing ${filtered.length} items`;

  if (filtered.length === 0) {
    menuGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#aaa; padding:40px 0;">No dishes matched your search.</p>`;
    return;
  }

  menuGrid.innerHTML = filtered.map(item => `
    <div class="food-card menu-card">
      <div class="card-img">
        <span class="badge">${item.badge}</span>
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="category-tag">${item.category}</span>
          <span class="rating">★ ${item.rating} • ${item.time}</span>
        </div>
        <h3 class="item-name">${item.name}</h3>
        <p class="item-desc">${item.desc}</p>
        <div class="card-footer">
          <span class="price">Rs. ${item.price.toLocaleString()}</span>
          <button class="add-btn" onclick="addToCart(${item.id})">+ Add</button>
        </div>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item) return;

  let cart = JSON.parse(localStorage.getItem("flavourHubCart")) || [];
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  localStorage.setItem("flavourHubCart", JSON.stringify(cart));
  updateCartBadge();

  const toast = document.getElementById("toast");
  if (toast) {
    toast.textContent = `${item.name} added to cart!`;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
  }
}

function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("flavourHubCart")) || [];
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById("navCartCount") || document.querySelector(".badge");
  if (badge) badge.textContent = totalQty;
}

// Category Pill Events
categoryPills.forEach(pill => {
  pill.addEventListener("click", () => {
    categoryPills.forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    currentCategory = pill.dataset.category || "All";
    if (categoryTitleEl) {
      categoryTitleEl.textContent = currentCategory === "All" ? "All Menu Items" : `${currentCategory} Menu`;
    }
    renderMenu();
  });
});

// Sort Select Event
if (sortSelect) {
  sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderMenu();
  });
}

// Search Event (Renamed to menuSearchInput to avoid conflict with search.js)
if (menuSearchInput) {
  menuSearchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderMenu();
  });
}

// Initialize on load
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  updateCartBadge();
});
