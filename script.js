
// =====================================
// SHOPORA - PRODUCT DATA
// =====================================

const products = [
    // Electronics
    { id: 1, name: "Wireless Bluetooth Headphones", category: "Electronics", price: 799, rating: 4.5, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600" },
    { id: 2, name: "Smart Watch", category: "Electronics", price: 1299, rating: 4.4, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
    { id: 3, name: "Bluetooth Speaker", category: "Electronics", price: 699, rating: 4.3, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600" },
    { id: 4, name: "Wireless Mouse", category: "Electronics", price: 399, rating: 4.2, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600" },
    { id: 5, name: "Digital Camera", category: "Electronics", price: 4999, rating: 4.7, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600" },
    { id: 6, name: "Gaming Controller", category: "Electronics", price: 1199, rating: 4.5, image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=600" },

    // Fashion
    { id: 7, name: "Classic White Sneakers", category: "Fashion", price: 999, rating: 4.4, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
    { id: 8, name: "Casual Denim Jacket", category: "Fashion", price: 1499, rating: 4.3, image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600" },
    { id: 9, name: "Travel Backpack", category: "Fashion", price: 699, rating: 4.5, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" },
    { id: 10, name: "Classic Sunglasses", category: "Fashion", price: 499, rating: 4.1, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600" },
    { id: 11, name: "Premium Wrist Watch", category: "Fashion", price: 1199, rating: 4.6, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600" },

    // Home
    { id: 12, name: "Decorative Flower Vase", category: "Home", price: 399, rating: 4.2, image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600" },
    { id: 13, name: "Modern Table Lamp", category: "Home", price: 799, rating: 4.4, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600" },
    { id: 14, name: "Indoor Decorative Plant", category: "Home", price: 299, rating: 4.5, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600" },
    { id: 15, name: "Soft Cushion Set", category: "Home", price: 599, rating: 4.3, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600" },
    { id: 16, name: "Minimal Wall Clock", category: "Home", price: 499, rating: 4.1, image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600" },

    // Beauty
    { id: 17, name: "Daily Skincare Kit", category: "Beauty", price: 699, rating: 4.5, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600" },
    { id: 18, name: "Premium Perfume", category: "Beauty", price: 899, rating: 4.4, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600" },
    { id: 19, name: "Face Care Cream", category: "Beauty", price: 349, rating: 4.2, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 20, name: "Makeup Essentials Kit", category: "Beauty", price: 799, rating: 4.3, image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600" },

    // Sports
    { id: 21, name: "Fitness Dumbbells", category: "Sports", price: 599, rating: 4.5, image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600" },
    { id: 22, name: "Yoga Exercise Mat", category: "Sports", price: 499, rating: 4.4, image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600" },
    { id: 23, name: "Sports Water Bottle", category: "Sports", price: 249, rating: 4.2, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600" },
    { id: 24, name: "Football Training Ball", category: "Sports", price: 699, rating: 4.6, image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0b1a?w=600" },

    // Accessories
    { id: 25, name: "Stylish Leather Wallet", category: "Accessories", price: 399, rating: 4.3, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600" },
    { id: 26, name: "Premium Handbag", category: "Accessories", price: 999, rating: 4.5, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
    { id: 27, name: "Classic Silver Bracelet", category: "Accessories", price: 299, rating: 4.1, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600" },

    // Books
    { id: 28, name: "The Art of Productivity", category: "Books", price: 249, rating: 4.6, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600" },
    { id: 29, name: "Creative Thinking Book", category: "Books", price: 199, rating: 4.4, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600" },
    { id: 30, name: "Business Success Guide", category: "Books", price: 299, rating: 4.5, image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600" }
];

// =====================================
// SHOPORA - WEBSITE ELEMENTS
// =====================================

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const sortSelect = document.getElementById("sortSelect");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const resetFilters = document.getElementById("resetFilters");
const resultsCount = document.getElementById("resultsCount");
const emptyMessage = document.getElementById("emptyMessage");

const cartToggle = document.getElementById("cartToggle");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const wishlistNav = document.getElementById("wishlistNav");

let selectedCategory = "All";
let maxPrice = 5000;
let cart = [];
let wishlist = [];
let showingWishlist = false;

// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts(productList) {
    productGrid.innerHTML = "";

    resultsCount.textContent = `Showing ${productList.length} product(s)`;

    if (productList.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    productList.forEach(product => {
        const isWishlisted = wishlist.includes(product.id);

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}"
                     loading="lazy"
                     onerror="this.src='https://placehold.co/600x400?text=SHOPORA+Product'">
            </div>

            <button class="wishlist-btn ${isWishlisted ? "active" : ""}"
                    onclick="toggleWishlist(${product.id})"
                    aria-label="Add ${product.name} to wishlist">
                ${isWishlisted ? "♥" : "♡"}
            </button>

            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="product-rating">★ ${product.rating} / 5</p>

                <div class="product-bottom">
                    <span class="product-price">₹${product.price.toLocaleString("en-IN")}</span>
                    <button class="add-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// =====================================
// FILTER AND SEARCH
// =====================================

function filterProducts() {
    showingWishlist = false;

    let filteredProducts = products.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesPrice = product.price <= maxPrice;

        const searchText = searchInput.value.toLowerCase().trim();

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesPrice && matchesSearch;
    });

    // Sorting
    if (sortSelect.value === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortSelect.value === "rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    } else if (sortSelect.value === "name") {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(filteredProducts);
}

// Category filter
document.querySelectorAll('input[name="category"]').forEach(radio => {
    radio.addEventListener("change", function () {
        selectedCategory = this.value;
        filterProducts();
    });
});

// Search
searchInput.addEventListener("input", filterProducts);
searchBtn.addEventListener("click", filterProducts);

searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        filterProducts();
    }
});

// Price slider
priceRange.addEventListener("input", function () {
    maxPrice = Number(this.value);
    priceValue.textContent = maxPrice.toLocaleString("en-IN");
    filterProducts();
});

// Sort
sortSelect.addEventListener("change", filterProducts);

// Reset all filters
resetFilters.addEventListener("click", function () {
    selectedCategory = "All";
    maxPrice = 5000;

    searchInput.value = "";
    sortSelect.value = "default";
    priceRange.value = 5000;
    priceValue.textContent = "5000";

    document.querySelector('input[name="category"][value="All"]').checked = true;

    filterProducts();
});

// =====================================
// WISHLIST
// =====================================

function toggleWishlist(productId) {
    if (wishlist.includes(productId)) {
        wishlist = wishlist.filter(id => id !== productId);
    } else {
        wishlist.push(productId);
    }

    if (showingWishlist) {
        showWishlist();
    } else {
        filterProducts();
    }
}

function showWishlist() {
    showingWishlist = true;

    const wishlistProducts = products.filter(product =>
        wishlist.includes(product.id)
    );

    resultsCount.textContent = `Your Wishlist (${wishlistProducts.length} items)`;
    displayProducts(wishlistProducts);
}

wishlistNav.addEventListener("click", showWishlist);

// =====================================
// SHOPPING CART
// =====================================

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    updateCart();
    openCart();
}

function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    }

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return;

        total += product.price * item.quantity;
        totalQuantity += item.quantity;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}"
                 onerror="this.src='https://placehold.co/100x100?text=Product'">

            <div class="cart-item-info">
                <strong>${product.name}</strong>
                <small>₹${product.price.toLocaleString("en-IN")}</small>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${product.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${product.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${product.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;

        cartItems.appendChild(cartItem);
    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = "₹" + total.toLocaleString("en-IN");
}

function changeQuantity(productId, amount) {
    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Open and close cart
function openCart() {
    cartDrawer.classList.add("open");
    overlay.classList.add("show");
}

function closeCartDrawer() {
    cartDrawer.classList.remove("open");
    overlay.classList.remove("show");
}

cartToggle.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", closeCartDrawer);

// =====================================
// CHECKOUT DEMO
// =====================================

checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Your cart is empty. Add some products first!");
        return;
    }

    const session = JSON.parse(
        localStorage.getItem("shopora_demo_session") || "null"
    );

    if (!session) {
        alert("Please log in before continuing to checkout.");
        window.location.href = "auth/login.html";
        return;
    }

    alert("Thank you for shopping with SHOPORA! This is a demo checkout. No payment has been made.");

    cart = [];
    updateCart();
    closeCartDrawer();
});

// =====================================
// LOGIN / PROFILE NAVIGATION
// =====================================

function updateUserNavigation() {
    const session = JSON.parse(
        localStorage.getItem("shopora_demo_session") || "null"
    );

    const loginLink = document.getElementById("loginLink");
    const profileLink = document.getElementById("profileLink");

    if (session) {
        loginLink.style.display = "none";
        profileLink.style.display = "inline-block";
        profileLink.textContent = "Hi, " + (session.name || "Account");
    } else {
        loginLink.style.display = "inline-block";
        profileLink.style.display = "none";
    }
}

// =====================================
// START WEBSITE
// =====================================

updateUserNavigation();
updateCart();
filterProducts();

// =====================================
// PRODUCT DETAILS
// =====================================

const productModal = document.getElementById("productModal");
const closeProductModal = document.getElementById("closeProductModal");

let selectedProductId = null;

function openProductDetails(productId) {
    const product = products.find(p => p.id === productId);

    if (!product) return;

    selectedProductId = product.id;

    document.getElementById("detailImage").src = product.image;
    document.getElementById("detailName").textContent = product.name;
    document.getElementById("detailCategory").textContent = product.category;
    document.getElementById("detailRating").textContent =
        "★ " + product.rating + " / 5";
    document.getElementById("detailPrice").textContent =
        "₹" + product.price.toLocaleString("en-IN");

    document.getElementById("detailDescription").textContent =
        product.name + " is a great choice from our " +
        product.category + " collection. Explore this product at SHOPORA.";

    productModal.classList.add("show");
}

closeProductModal.addEventListener("click", function () {
    productModal.classList.remove("show");
});

productModal.addEventListener("click", function (event) {
    if (event.target === productModal) {
        productModal.classList.remove("show");
    }
});

document.getElementById("detailAddToCart").addEventListener("click", function () {
    if (selectedProductId !== null) {
        addToCart(selectedProductId);
        productModal.classList.remove("show");
    }
});

// Make product cards clickable
productGrid.addEventListener("click", function (event) {
    if (
        event.target.closest(".wishlist-btn") ||
        event.target.closest(".add-cart-btn")
    ) {
        return;
    }

    const card = event.target.closest(".product-card");

    if (!card) return;

    const image = card.querySelector(".product-image img");
    const product = products.find(p => p.name === image.alt);

    if (product) {
        openProductDetails(product.id);
    }
});

// Search button reliability
searchBtn.addEventListener("click", function () {
    filterProducts();
});

searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        filterProducts();
    }
});
