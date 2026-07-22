// ================================
// FreshMart - App Logic
// Cart engine + page renderers
// Requires products-data.js to be loaded first
// ================================

const DELIVERY_FEE = 40;
const FREE_DELIVERY_ABOVE = 500;

/* ---------------------------------
   Cart storage helpers
--------------------------------- */
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(id, qty = 1) {
    const cart = getCart();
    const line = cart.find(item => item.id === id);
    if (line) {
        line.qty += qty;
    } else {
        cart.push({ id, qty });
    }
    saveCart(cart);
    return cart;
}

function removeFromCart(id) {
    const cart = getCart().filter(item => item.id !== id);
    saveCart(cart);
    return cart;
}

function setQty(id, qty) {
    let cart = getCart();
    if (qty <= 0) {
        cart = cart.filter(item => item.id !== id);
    } else {
        const line = cart.find(item => item.id === id);
        if (line) line.qty = qty;
    }
    saveCart(cart);
    return cart;
}

function cartLines() {
    return getCart()
        .map(item => {
            const product = getProductById(item.id);
            if (!product) return null;
            return { ...product, qty: item.qty, lineTotal: product.price * item.qty };
        })
        .filter(Boolean);
}

function cartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function cartSubtotal() {
    return cartLines().reduce((sum, line) => sum + line.lineTotal, 0);
}

function deliveryFee(subtotal) {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
}

function formatPrice(n) {
    return "₹" + n.toLocaleString("en-IN");
}

/* ---------------------------------
   Cart badge (all pages)
--------------------------------- */
function updateCartBadge() {
    document.querySelectorAll(".cart-badge").forEach(badge => {
        const count = cartCount();
        badge.textContent = count;
        badge.style.display = count > 0 ? "flex" : "none";
    });
}

/* ---------------------------------
   Toast notification
--------------------------------- */
function showToast(message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.className = "toast";
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------------------------------
   Product card builder (shared)
--------------------------------- */
function productCardHTML(product) {
    const badge = product.badge ? `<span class="badge">${product.badge}</span>` : "";
    return `
    <div class="product-card" data-id="${product.id}">
        ${badge}
        <a class="product-link" href="product.html?id=${product.id}">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
        </a>
        <p>${formatPrice(product.price)} <span class="unit">/ ${product.unit}</span></p>
        <button class="add-btn" data-id="${product.id}">Add To Cart</button>
    </div>`;
}

function wireAddToCartButtons(scope = document) {
    scope.querySelectorAll(".add-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const id = btn.dataset.id;
            const product = getProductById(id);
            addToCart(id, 1);
            showToast(product.name + " added to cart");
            refreshMiniCartIfPresent();
        });
    });
}

function refreshMiniCartIfPresent() {
    if (document.body.dataset.page === "cart") renderCartPage();
    if (document.body.dataset.page === "checkout") renderCheckoutSummary();
}

/* ---------------------------------
   Header interactions (all pages)
--------------------------------- */
function initHeader() {
    updateCartBadge();

    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("header nav");
    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            nav.classList.toggle("open");
            menuToggle.classList.toggle("active");
        });
    }

    const searchToggle = document.querySelector(".fa-magnifying-glass");
    const searchBox = document.querySelector(".search-box");
    if (searchToggle && searchBox) {
        searchToggle.addEventListener("click", () => {
            searchBox.classList.toggle("active");
            if (searchBox.classList.contains("active")) {
                searchBox.querySelector("input").focus();
            }
        });
    }

    // Smooth scroll for in-page anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId.length > 1) {
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: "smooth" });
                    nav && nav.classList.remove("open");
                }
            }
        });
    });
}

/* ---------------------------------
   HOME PAGE
--------------------------------- */
function initHomePage() {
    const grid = document.querySelector(".product-container");
    if (grid) {
        const featured = PRODUCTS.slice(0, 8);
        grid.innerHTML = featured.map(productCardHTML).join("");
        wireAddToCartButtons(grid);
    }

    const searchInput = document.querySelector(".search-box input");
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const value = this.value.trim().toLowerCase();
            if (!value) {
                window.location.href = "category.html?cat=all";
                return;
            }
        });
        searchInput.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                const value = this.value.trim();
                window.location.href = "category.html?search=" + encodeURIComponent(value);
            }
        });
        const searchBtn = document.querySelector(".search-box button");
        if (searchBtn) {
            searchBtn.addEventListener("click", () => {
                const value = searchInput.value.trim();
                window.location.href = "category.html?search=" + encodeURIComponent(value);
            });
        }
    }

    const heroBtn = document.querySelector(".hero button");
    if (heroBtn) {
        heroBtn.addEventListener("click", () => {
            document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
        });
    }

    const offerBtn = document.querySelector(".offer-box button");
    if (offerBtn) {
        offerBtn.addEventListener("click", () => {
            window.location.href = "category.html?cat=fruits";
        });
    }
}

/* ---------------------------------
   CATEGORY / PRODUCTS PAGE
--------------------------------- */
function initCategoryPage() {
    const params = new URLSearchParams(window.location.search);
    let cat = params.get("cat") || "all";
    const search = (params.get("search") || "").toLowerCase();

    const tabsEl = document.querySelector(".category-tabs");
    const titleEl = document.querySelector(".category-title");
    const gridEl = document.querySelector(".product-container");
    const countEl = document.querySelector(".result-count");
    const searchInput = document.querySelector(".search-box input");

    if (search && searchInput) searchInput.value = search;

    // Build tabs
    const cats = ["all", ...Object.keys(CATEGORY_LABELS)];
    if (tabsEl) {
        tabsEl.innerHTML = cats.map(c => {
            const label = c === "all" ? "All Products" : CATEGORY_LABELS[c];
            const active = (c === cat && !search) ? "active" : "";
            return `<a href="category.html?cat=${c}" class="tab ${active}">${label}</a>`;
        }).join("");
    }

    function render() {
        let list = PRODUCTS;
        let heading = "All Products";

        if (search) {
            list = PRODUCTS.filter(p => p.name.toLowerCase().includes(search));
            heading = `Search results for "${search}"`;
        } else if (cat && cat !== "all") {
            list = PRODUCTS.filter(p => p.category === cat);
            heading = CATEGORY_LABELS[cat] || "Products";
        }

        if (titleEl) titleEl.textContent = heading;
        if (countEl) countEl.textContent = `${list.length} item${list.length !== 1 ? "s" : ""}`;

        if (gridEl) {
            if (list.length === 0) {
                gridEl.innerHTML = `<p class="empty-msg">No products found. Try a different search or category.</p>`;
            } else {
                gridEl.innerHTML = list.map(productCardHTML).join("");
                wireAddToCartButtons(gridEl);
            }
        }
    }

    render();

    if (searchInput) {
        searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                window.location.href = "category.html?search=" + encodeURIComponent(searchInput.value.trim());
            }
        });
        const searchBtn = document.querySelector(".search-box button");
        if (searchBtn) {
            searchBtn.addEventListener("click", () => {
                window.location.href = "category.html?search=" + encodeURIComponent(searchInput.value.trim());
            });
        }
    }
}

/* ---------------------------------
   SINGLE PRODUCT PAGE
--------------------------------- */
function initProductPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const product = getProductById(id);
    const container = document.querySelector(".product-detail");

    if (!product || !container) {
        if (container) container.innerHTML = `<p class="empty-msg">Product not found. <a href="category.html?cat=all">Browse all products</a></p>`;
        return;
    }

    document.title = product.name + " - FreshMart";

    container.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.img}" alt="${product.name}">
        </div>
        <div class="product-detail-info">
            <p class="breadcrumb"><a href="category.html?cat=${product.category}">${CATEGORY_LABELS[product.category]}</a> / ${product.name}</p>
            <h1>${product.name}</h1>
            <p class="pd-price">${formatPrice(product.price)} <span class="unit">/ ${product.unit}</span></p>
            <p class="pd-desc">Farm-fresh ${product.name.toLowerCase()}, sourced daily and delivered straight to your door. Handpicked for quality and freshness.</p>
            <div class="qty-stepper">
                <button class="qty-minus">−</button>
                <span class="qty-value">1</span>
                <button class="qty-plus">+</button>
            </div>
            <button class="add-btn pd-add-btn" data-id="${product.id}">Add To Cart</button>
        </div>
    `;

    let qty = 1;
    const qtyValue = container.querySelector(".qty-value");
    container.querySelector(".qty-minus").addEventListener("click", () => {
        qty = Math.max(1, qty - 1);
        qtyValue.textContent = qty;
    });
    container.querySelector(".qty-plus").addEventListener("click", () => {
        qty += 1;
        qtyValue.textContent = qty;
    });
    container.querySelector(".pd-add-btn").addEventListener("click", () => {
        addToCart(product.id, qty);
        showToast(`${product.name} (x${qty}) added to cart`);
    });

    // Related products
    const relatedEl = document.querySelector(".related-container");
    if (relatedEl) {
        const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
        relatedEl.innerHTML = related.map(productCardHTML).join("");
        wireAddToCartButtons(relatedEl);
    }
}

/* ---------------------------------
   CART PAGE
--------------------------------- */
function renderCartPage() {
    const listEl = document.querySelector(".cart-list");
    const summaryEl = document.querySelector(".cart-summary");
    const emptyEl = document.querySelector(".cart-empty");
    if (!listEl) return;

    const lines = cartLines();

    if (lines.length === 0) {
        listEl.innerHTML = "";
        if (summaryEl) summaryEl.style.display = "none";
        if (emptyEl) emptyEl.style.display = "block";
        return;
    }

    if (emptyEl) emptyEl.style.display = "none";
    if (summaryEl) summaryEl.style.display = "block";

    listEl.innerHTML = lines.map(line => `
        <div class="cart-row" data-id="${line.id}">
            <img src="${line.img}" alt="${line.name}">
            <div class="cart-row-info">
                <h3>${line.name}</h3>
                <p class="unit-price">${formatPrice(line.price)} / ${line.unit}</p>
            </div>
            <div class="qty-stepper small">
                <button class="qty-minus" data-id="${line.id}">−</button>
                <span class="qty-value">${line.qty}</span>
                <button class="qty-plus" data-id="${line.id}">+</button>
            </div>
            <p class="line-total">${formatPrice(line.lineTotal)}</p>
            <button class="remove-btn" data-id="${line.id}" aria-label="Remove"><i class="fa-solid fa-trash"></i></button>
        </div>
    `).join("");

    const subtotal = cartSubtotal();
    const delivery = deliveryFee(subtotal);
    const total = subtotal + delivery;

    if (summaryEl) {
        summaryEl.querySelector(".subtotal-value").textContent = formatPrice(subtotal);
        summaryEl.querySelector(".delivery-value").textContent = delivery === 0 ? "FREE" : formatPrice(delivery);
        summaryEl.querySelector(".total-value").textContent = formatPrice(total);
        const note = summaryEl.querySelector(".delivery-note");
        if (note) {
            if (delivery === 0) {
                note.textContent = "You've unlocked free delivery!";
            } else {
                note.textContent = `Add ${formatPrice(FREE_DELIVERY_ABOVE - subtotal)} more for free delivery`;
            }
        }
    }

    listEl.querySelectorAll(".qty-plus").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const line = cartLines().find(l => l.id === id);
            setQty(id, line.qty + 1);
            renderCartPage();
        });
    });
    listEl.querySelectorAll(".qty-minus").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const line = cartLines().find(l => l.id === id);
            setQty(id, line.qty - 1);
            renderCartPage();
        });
    });
    listEl.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            removeFromCart(btn.dataset.id);
            showToast("Item removed from cart");
            renderCartPage();
        });
    });
}

function initCartPage() {
    renderCartPage();
}

/* ---------------------------------
   CHECKOUT PAGE
--------------------------------- */
function renderCheckoutSummary() {
    const summaryEl = document.querySelector(".checkout-summary");
    if (!summaryEl) return;

    const lines = cartLines();
    const itemsEl = summaryEl.querySelector(".checkout-items");
    const subtotal = cartSubtotal();
    const delivery = deliveryFee(subtotal);
    const total = subtotal + delivery;

    if (lines.length === 0) {
        window.location.href = "cart.html";
        return;
    }

    if (itemsEl) {
        itemsEl.innerHTML = lines.map(line => `
            <div class="checkout-item">
                <img src="${line.img}" alt="${line.name}">
                <div class="checkout-item-info">
                    <p class="ci-name">${line.name} <span class="ci-qty">x${line.qty}</span></p>
                    <p class="ci-price">${formatPrice(line.lineTotal)}</p>
                </div>
            </div>
        `).join("");
    }

    summaryEl.querySelector(".subtotal-value").textContent = formatPrice(subtotal);
    summaryEl.querySelector(".delivery-value").textContent = delivery === 0 ? "FREE" : formatPrice(delivery);
    summaryEl.querySelector(".total-value").textContent = formatPrice(total);
}

function initCheckoutPage() {
    renderCheckoutSummary();

    const form = document.querySelector(".checkout-form");
    const formSection = document.querySelector(".checkout-main");
    const successSection = document.querySelector(".order-success");

    if (!form) return;

    const paymentRadios = form.querySelectorAll('input[name="payment"]');
    const cardFields = form.querySelector(".card-fields");
    paymentRadios.forEach(radio => {
        radio.addEventListener("change", () => {
            if (cardFields) {
                cardFields.style.display = radio.value === "card" && radio.checked ? "grid" : "none";
            }
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        if (cartLines().length === 0) {
            window.location.href = "cart.html";
            return;
        }

        const orderId = "FM" + Math.floor(100000 + Math.random() * 900000);
        const subtotal = cartSubtotal();
        const delivery = deliveryFee(subtotal);
        const total = subtotal + delivery;
        const name = form.querySelector("#fullname").value;

        localStorage.setItem("cart", "[]");
        updateCartBadge();

        if (formSection) formSection.style.display = "none";
        if (successSection) {
            successSection.style.display = "block";
            successSection.querySelector(".order-id").textContent = orderId;
            successSection.querySelector(".order-name").textContent = name;
            successSection.querySelector(".order-total").textContent = formatPrice(total);
            successSection.scrollIntoView({ behavior: "smooth" });
        }
    });
}

/* ---------------------------------
   Bootstrap
--------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
    initHeader();

    const page = document.body.dataset.page;
    if (page === "home") initHomePage();
    if (page === "category") initCategoryPage();
    if (page === "product") initProductPage();
    if (page === "cart") initCartPage();
    if (page === "checkout") initCheckoutPage();
});
