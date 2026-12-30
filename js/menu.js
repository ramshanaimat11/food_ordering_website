// Menu Page JavaScript - Static Mode for Vercel (No PHP/MySQL Needed)

let menuItems = [
    {
        id: 1,
        name: "Double Smash Cheeseburger",
        category: "Burger",
        price: 850,
        rating: 4.9,
        prepTime: "15-20 min",
        badge: "Bestseller",
        description: "Two juicy smashed beef patties, melted cheddar cheese, caramelized onions, pickles, and signature sauce on a toasted brioche bun.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 2,
        name: "Crispy Zinger Crunch Burger",
        category: "Burger",
        price: 720,
        rating: 4.8,
        prepTime: "15 min",
        badge: "Spicy",
        description: "Golden crispy chicken fillet topped with lettuce, jalapeños, and smoky chipotle mayo.",
        image: "https://images.unsplash.com/photo-1615557960916-5f4791effe9d?w=600"
    },
    {
        id: 3,
        name: "Wood-Fired Pepperoni Pizza",
        category: "Pizza",
        price: 1650,
        rating: 4.9,
        prepTime: "20-25 min",
        badge: "Hot & Fresh",
        description: "Hand-tossed sourdough crust, rich tomato basil sauce, bubbling mozzarella, and crispy beef pepperoni.",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600"
    },
    {
        id: 4,
        name: "Margherita Classico Pizza",
        category: "Pizza",
        price: 1350,
        rating: 4.7,
        prepTime: "20 min",
        badge: "Vegetarian",
        description: "Classic Italian pizza with San Marzano tomatoes, fresh mozzarella pearls, basil leaves, and olive oil.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
    },
    {
        id: 5,
        name: "Salmon Sushi Platter (8 pcs)",
        category: "Asian",
        price: 1950,
        rating: 4.9,
        prepTime: "15 min",
        badge: "Chef Special",
        description: "Fresh Atlantic salmon nigiri and avocado maki rolls served with pickled ginger, wasabi, and soy sauce.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600"
    },
    {
        id: 6,
        name: "Spicy Ramen Noodles Bowl",
        category: "Asian",
        price: 1100,
        rating: 4.8,
        prepTime: "15-20 min",
        badge: "Popular",
        description: "Rich miso broth with springy ramen noodles, soft-boiled egg, sweet corn, scallions, and chili oil.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600"
    },
    {
        id: 7,
        name: "Grilled Chicken Quinoa Bowl",
        category: "Healthy",
        price: 980,
        rating: 4.7,
        prepTime: "12-15 min",
        badge: "High Protein",
        description: "Herb-grilled chicken breast, fluffy quinoa, avocado, cherry tomatoes, cucumber, and lemon tahini dressing.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600"
    },
    {
        id: 8,
        name: "Chocolate Lava Cake & Sundae",
        category: "Desserts",
        price: 650,
        rating: 4.9,
        prepTime: "10 min",
        badge: "Sweet Treat",
        description: "Warm gooey dark chocolate cake served with a scoop of vanilla bean ice cream and fudge drizzle.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
    }
];

let cart = JSON.parse(sessionStorage.getItem("foodCart")) || [];
let currentCategory = "All";
let currentSort = "popular";
let searchQuery = "";
let selectedDish = null;

document.addEventListener("DOMContentLoaded", () => {
    renderMenu();
    setupEventListeners();
    updateCartUI();
    renderRecentSearches();
});

function formatPrice(amount) {
    return "Rs. " + Math.round(Number(amount)).toLocaleString();
}

function renderMenu() {
    const foodGrid = document.getElementById("foodGrid");
    const itemCountText = document.getElementById("itemCountText");

    let filtered = menuItems.filter(item => {
        const matchesCat = currentCategory === "All" || item.category === currentCategory;
        const matchesSearch =
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

    if (currentSort === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (currentSort === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    itemCountText.textContent = `Showing ${filtered.length} item${filtered.length !== 1 ? "s" : ""}`;
    foodGrid.innerHTML = "";

    if (filtered.length === 0) {
        foodGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 30px;">No dishes matched your search.</p>`;
        return;
    }

    filtered.forEach(item => {
        const card = document.createElement("div");
        card.className = "food-card";
        card.innerHTML = `
            <div class="card-img-wrap">
                <span class="food-badge">${item.badge || "Fresh"}</span>
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="card-body">
                <div class="card-meta">
                    <span class="cat-label">${item.category}</span>
                    <span class="rating"><i class="fas fa-star"></i> ${item.rating} • ${item.prepTime}</span>
                </div>
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="card-footer">
                    <span class="price">${formatPrice(item.price)}</span>
                    <button class="add-btn" onclick="openCustomizeModal(${item.id})">
                        <i class="fas fa-plus"></i> Add
                    </button>
                </div>
            </div>
        `;
        foodGrid.appendChild(card);
    });
}

function setupEventListeners() {
    document.querySelectorAll(".cat-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.dataset.category;
            document.getElementById("menuHeading").textContent =
                currentCategory === "All" ? "All Menu Items" : `${currentCategory} Menu`;
            renderMenu();
        });
    });

    document.getElementById("sortSelect").addEventListener("change", (e) => {
        currentSort = e.target.value;
        renderMenu();
    });

    const searchInput = document.getElementById("searchInput");
    const clearSearch = document.getElementById("clearSearch");

    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim();
        clearSearch.style.display = searchQuery ? "block" : "none";
        renderMenu();
    });

    searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter" && searchQuery.length > 1) {
            saveRecentSearch(searchQuery);
        }
    });

    clearSearch.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        clearSearch.style.display = "none";
        renderMenu();
    });

    document.getElementById("closeModal").addEventListener("click", () => {
        document.getElementById("itemModal").classList.remove("active");
    });

    document.getElementById("modalAddBtn").addEventListener("click", addSelectedDishToCart);

    document.getElementById("openCartDrawer").addEventListener("click", () => {
        document.getElementById("cartDrawer").classList.add("open");
        document.getElementById("drawerOverlay").classList.add("open");
    });

    const closeDrawer = () => {
        document.getElementById("cartDrawer").classList.remove("open");
        document.getElementById("drawerOverlay").classList.remove("open");
    };

    document.getElementById("closeCartDrawer").addEventListener("click", closeDrawer);
    document.getElementById("drawerOverlay").addEventListener("click", closeDrawer);
}

function openCustomizeModal(id) {
    selectedDish = menuItems.find(item => item.id === id);
    if (!selectedDish) return;

    document.getElementById("modalImg").src = selectedDish.image;
    document.getElementById("modalTitle").textContent = selectedDish.name;
    document.getElementById("modalPrice").textContent = formatPrice(selectedDish.price);
    document.getElementById("modalDesc").textContent = selectedDish.description;
    document.getElementById("specialNote").value = "";
    document.querySelector('input[name="size"][value="0"]').checked = true;

    document.getElementById("itemModal").classList.add("active");
}

function addSelectedDishToCart() {
    if (!selectedDish) return;

    const extraCost = Number(document.querySelector('input[name="size"]:checked').value);
    const sizeLabel = extraCost > 0 ? "Large Meal" : "Regular";
    const note = document.getElementById("specialNote").value.trim();
    const finalPrice = selectedDish.price + extraCost;

    const existingIndex = cart.findIndex(
        c => c.id === selectedDish.id && c.size === sizeLabel && c.note === note
    );

    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: selectedDish.id,
            name: selectedDish.name,
            price: finalPrice,
            image: selectedDish.image,
            size: sizeLabel,
            note: note,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    document.getElementById("itemModal").classList.remove("active");
    showToast(`${selectedDish.name} added to cart!`);
}

function saveCart() {
    sessionStorage.setItem("foodCart", JSON.stringify(cart));
}

function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("navCartCount").textContent = totalQty;

    const drawerList = document.getElementById("drawerItemsList");
    drawerList.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {
        drawerList.innerHTML = `<p style="text-align:center; color:#777; margin-top:40px;">Your cart is empty.</p>`;
    } else {
        cart.forEach((item, index) => {
            subtotal += item.price * item.quantity;
            const row = document.createElement("div");
            row.className = "drawer-item";
            row.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="drawer-item-info">
                    <h4>${item.name}</h4>
                    <small>${item.size}${item.note ? " • " + item.note : ""}</small>
                    <div class="drawer-item-bottom">
                        <span>${formatPrice(item.price * item.quantity)}</span>
                        <div class="qty-controls">
                            <button onclick="changeDrawerQty(${index}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="changeDrawerQty(${index}, 1)">+</button>
                        </div>
                    </div>
                </div>
            `;
            drawerList.appendChild(row);
        });
    }

    const tax = Math.round(subtotal * 0.08);
    const total = subtotal + tax;

    document.getElementById("drawerSubtotal").textContent = formatPrice(subtotal);
    document.getElementById("drawerTax").textContent = formatPrice(tax);
    document.getElementById("drawerTotal").textContent = formatPrice(total);
}

function changeDrawerQty(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
}

function saveRecentSearch(term) {
    let recent = JSON.parse(sessionStorage.getItem("recentSearches")) || [];
    recent = [term, ...recent.filter(r => r.toLowerCase() !== term.toLowerCase())].slice(0, 5);
    sessionStorage.setItem("recentSearches", JSON.stringify(recent));
    renderRecentSearches();
}

function renderRecentSearches() {
    const bar = document.getElementById("recentSearchBar");
    const tags = document.getElementById("recentSearchTags");
    const recent = JSON.parse(sessionStorage.getItem("recentSearches")) || [];

    if (recent.length === 0) {
        bar.style.display = "none";
        return;
    }

    bar.style.display = "flex";
    tags.innerHTML = recent
        .map(term => `<button class="recent-tag" onclick="applyRecentSearch('${term}')">${term}</button>`)
        .join("");
}

function applyRecentSearch(term) {
    const searchInput = document.getElementById("searchInput");
    searchInput.value = term;
    searchQuery = term;
    document.getElementById("clearSearch").style.display = "block";
    renderMenu();
}

function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}
```[cite: 7]

### Ab bas yeh 2 steps karein:
1. **`js/menu.js`** ko save (`Ctrl + S`) karke GitHub par push kar dein:
   ```bash
   git add js/menu.js
   git commit -m "Use static menu items in menu.js for Vercel"
   git push