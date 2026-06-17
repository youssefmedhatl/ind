// script.js

// Complete Menu Data
const menuData = {
  "Make-it-a-meal": [
    { name: "Chicken Curry Meal", description: "Enjoy a complete meal with tender Chicken Curry, two soft Porotas and a refreshing Pepsi.", price: "EGP 255.00", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: [] }
  ],
  "HEALTHY BOWL": [
    { name: "CHICKEN SALAD", description: "Grilled chicken, lettuce, cucumbers, tomatoes, onions, lemon juice, and olive oil.", price: "EGP 120.00", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] },
    { name: "VEG SALAD", description: "Cucumbers, tomatoes, carrots, bell peppers, onions, lemon juice, and salt.", price: "EGP 70.00", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }
  ],
  "DOSA & PUTTU WORLD": [
    { name: "MASALA DOSA", description: "Rice crepe, fermented batter, potato filling, onions, mustard seeds, and turmeric.", price: "EGP 175.00", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: ["vegetarian"] },
    { name: "THATTU DOSA", description: "Small fermented rice crepes, urad dal, salt, and water cooked on griddle.", price: "EGP 150.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] },
    { name: "GHEE ROAST", description: "Crispy rice crepe, fermented batter, and a generous amount of clarified butter.", price: "EGP 170.00", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: [] },
    { name: "ONION DOSA", description: "Rice crepe, fermented batter, finely chopped onions, green chilies, and cumin seeds.", price: "EGP 160.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] },
    { name: "CHICKEN DOSA", description: "Rice crepe, fermented batter, spiced chicken filling, onions, and ginger.", price: "EGP 200.00", image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80", tags: ["spicy"], dietary: [] },
    { name: "EGG DOSA", description: "Rice crepe, fermented batter, whisked egg, salt, and black pepper.", price: "EGP 160.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] }
  ],
  "RICE UP": [
    { name: "CHICKEN BIRYANI", description: "Basmati rice, chicken, onions, tomatoes, ginger, garlic, and aromatic spices.", price: "EGP 225.00", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", tags: ["popular", "spicy"], dietary: [] },
    { name: "BEEF BIRYANI", description: "Basmati rice, beef pieces, onions, garlic, ginger, and traditional biryani spices.", price: "EGP 290.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: ["spicy"], dietary: [] },
    { name: "EGG BIRYANI", description: "Basmati rice, hard-boiled eggs, onions, tomatoes, spices, and fresh herbs.", price: "EGP 200.00", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] }
  ],
  "FLATBREAD HUB": [
    { name: "POROTA", description: "Layered flatbread made from white flour, oil, water, and salt.", price: "EGP 30.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] },
    { name: "CHAPATHI", description: "Thin unleavened flatbread made from whole wheat flour and water.", price: "EGP 30.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }
  ],
  "EGG CORNER": [
    { name: "BULL'S EYE", description: "Single egg fried on one side with runny yolk and salt.", price: "EGP 65.00", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] },
    { name: "DOUBLE OMLETTE", description: "Two whisked eggs, onions, green chilies, salt, and black pepper.", price: "EGP 65.00", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] }
  ],
  "LOTS OFF CHICKEN": [
    { name: "CHICKEN CURRY", description: "Chicken pieces, onions, tomatoes, ginger, garlic, and blended curry spices.", price: "EGP 175.00", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: [] },
    { name: "PEPPER CHICKEN", description: "Chicken pieces, black pepper, onions, garlic, ginger, and curry leaves.", price: "EGP 200.00", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80", tags: ["spicy"], dietary: [] }
  ],
  "THE GREEN ERA": [
    { name: "SAMBAR", description: "Lentils, mixed vegetables, tamarind, turmeric, and traditional sambar spice mix.", price: "EGP 115.00", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] },
    { name: "DAAL FRY", description: "Yellow lentils, onions, tomatoes, garlic, cumin seeds, and fresh coriander.", price: "EGP 110.00", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }
  ],
  "APPETIZER HUB": [
    { name: "CHICKEN SPRING ROLL", description: "Crispy rolls filled with shredded chicken, cabbage, carrots, and soy sauce.", price: "EGP 25.00", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", tags: [], dietary: [] }
  ],
  "MILK SHAKES": [
    { name: "MIXBERRY MILK SHAKE", description: "Mixed berries, cold milk, sugar, and berry ice cream.", price: "EGP 135.00", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: ["vegetarian"] }
  ],
  "CARBONATED": [
    { name: "REDBULL", description: "Carbonated energy drink with caffeine, taurine, and B-group vitamins.", price: "EGP 95.00", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] },
    { name: "PEPSI", description: "Carbonated soft drink with sugar, caramel color, and caffeine.", price: "EGP 30.00", image: "https://images.unsplash.com/photo-1629203851020-9049df16518a?auto=format&fit=crop&w=600&q=80", tags: [], dietary: ["vegetarian"] }
  ],
  "DESSERT": [
    { name: "GULAB JAMUN", description: "Fried milk solids balls soaked in rose-flavored sugar syrup.", price: "EGP 100.00", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", tags: ["popular"], dietary: ["vegetarian"] }
  ]
};

// State Management
const state = {
    currentCategory: "Make-it-a-meal",
    cart: JSON.parse(localStorage.getItem('era_cart')) || [],
    favorites: JSON.parse(localStorage.getItem('era_favorites')) || [],
    theme: localStorage.getItem('era_theme') || 'light',
    viewMode: 'grid',
    activeFilter: 'all',
    searchQuery: ''
};

// DOM Elements
const elements = {
    themeToggle: document.getElementById('themeToggle'),
    cartToggle: document.getElementById('cartToggle'),
    cartSidebar: document.getElementById('cartSidebar'),
    cartOverlay: document.getElementById('cartOverlay'),
    cartClose: document.getElementById('cartClose'),
    cartItems: document.getElementById('cartItems'),
    cartBadge: document.getElementById('cartBadge'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    searchToggle: document.getElementById('searchToggle'),
    searchBar: document.getElementById('searchBar'),
    searchClose: document.getElementById('searchClose'),
    searchInput: document.getElementById('searchInput'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle'),
    mobileMenu: document.getElementById('mobileMenu'),
    mobileMenuClose: document.getElementById('mobileMenuClose'),
    mobileCategories: document.getElementById('mobileCategories'),
    categoryNav: document.getElementById('categoryNav'),
    categoryTitle: document.getElementById('categoryTitle'),
    itemCount: document.getElementById('itemCount'),
    menuGrid: document.getElementById('menuGrid'),
    noResults: document.getElementById('noResults'),
    filterChips: document.getElementById('filterChips'),
    viewBtns: document.querySelectorAll('.view-btn'),
    scrollLeft: document.getElementById('scrollLeft'),
    scrollRight: document.getElementById('scrollRight'),
    backToTop: document.getElementById('backToTop'),
    heroCta: document.getElementById('heroCta'),
    heroParticles: document.getElementById('heroParticles'),
    imageModal: document.getElementById('imageModal'),
    modalImage: document.getElementById('modalImage'),
    modalClose: document.getElementById('modalClose'),
    toastContainer: document.getElementById('toastContainer'),
    mainNav: document.getElementById('mainNav')
};

// Initialize App
function init() {
    applyTheme();
    createHeroParticles();
    renderCategories();
    renderMobileCategories();
    renderMenu();
    updateCartUI();
    setupEventListeners();
    setupScrollEffects();
}

// Theme Management
function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeIcon();
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('era_theme', state.theme);
    applyTheme();
    showToast(`Switched to ${state.theme} mode`, 'info');
}

function updateThemeIcon() {
    const icon = elements.themeToggle.querySelector('i');
    icon.className = state.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Hero Particles
function createHeroParticles() {
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 20}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;
        elements.heroParticles.appendChild(particle);
    }
}

// Category Rendering
function renderCategories() {
    const categories = Object.keys(menuData);
    elements.categoryNav.innerHTML = categories.map(cat => `
        <button class="category-btn ${cat === state.currentCategory ? 'active' : ''}" 
                data-category="${escapeHtml(cat)}">
            ${escapeHtml(cat)}
            <span class="category-count">${menuData[cat].length}</span>
        </button>
    `).join('');
    
    // Add click handlers
    elements.categoryNav.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');
            switchCategory(category);
        });
    });
}

function renderMobileCategories() {
    const categories = Object.keys(menuData);
    elements.mobileCategories.innerHTML = categories.map(cat => `
        <button class="mobile-category-btn ${cat === state.currentCategory ? 'active' : ''}" 
                data-category="${escapeHtml(cat)}">
            ${escapeHtml(cat)}
            <span>(${menuData[cat].length})</span>
        </button>
    `).join('');
    
    elements.mobileCategories.querySelectorAll('.mobile-category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');
            switchCategory(category);
            elements.mobileMenu.classList.remove('open');
        });
    });
}

function switchCategory(category) {
    if (category === state.currentCategory) return;
    
    state.currentCategory = category;
    state.searchQuery = '';
    elements.searchInput.value = '';
    
    // Update UI
    renderCategories();
    renderMobileCategories();
    renderMenu();
    
    // Scroll to menu
    elements.categoryNav.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    showToast(`Switched to ${category}`, 'info');
}

// Menu Rendering
function renderMenu() {
    let items = menuData[state.currentCategory] || [];
    
    // Apply search filter
    if (state.searchQuery) {
        const allItems = Object.values(menuData).flat();
        items = allItems.filter(item => 
            item.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(state.searchQuery.toLowerCase())
        );
    }
    
    // Apply category filter
    if (state.activeFilter !== 'all') {
        items = items.filter(item => {
            if (state.activeFilter === 'vegetarian') return item.dietary?.includes('vegetarian');
            if (state.activeFilter === 'spicy') return item.tags?.includes('spicy');
            if (state.activeFilter === 'popular') return item.tags?.includes('popular');
            return true;
        });
    }
    
    // Update header
    elements.categoryTitle.textContent = state.searchQuery ? 'Search Results' : state.currentCategory;
    elements.itemCount.textContent = `${items.length} item${items.length !== 1 ? 's' : ''}`;
    
    // Show/hide no results
    if (items.length === 0) {
        elements.menuGrid.style.display = 'none';
        elements.noResults.style.display = 'block';
        return;
    }
    
    elements.menuGrid.style.display = state.viewMode === 'list' ? 'flex' : 'grid';
    elements.noResults.style.display = 'none';
    
    // Render items with stagger animation
    elements.menuGrid.innerHTML = items.map((item, index) => createMenuCard(item, index)).join('');
    
    // Add event listeners to cards
    elements.menuGrid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.menu-card');
            const itemData = JSON.parse(card.getAttribute('data-item'));
            addToCart(itemData);
        });
    });
    
    elements.menuGrid.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.menu-card');
            const itemName = card.getAttribute('data-name');
            toggleFavorite(itemName, btn);
        });
    });
    
    elements.menuGrid.querySelectorAll('.view-image-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const imageUrl = btn.getAttribute('data-image');
            openImageModal(imageUrl);
        });
    });
}

function createMenuCard(item, index) {
    const isFavorite = state.favorites.includes(item.name);
    const delay = index * 0.05;
    
    const badges = [];
    if (item.dietary?.includes('vegetarian')) badges.push('<span class="card-badge vegetarian">Veg</span>');
    if (item.tags?.includes('spicy')) badges.push('<span class="card-badge spicy">Spicy</span>');
    if (item.tags?.includes('popular')) badges.push('<span class="card-badge popular">Popular</span>');
    
    return `
        <article class="menu-card" 
                 style="animation-delay: ${delay}s"
                 data-item="${escapeHtml(JSON.stringify(item))}"
                 data-name="${escapeHtml(item.name)}">
            <div class="card-image-wrapper">
                ${badges.length ? `<div class="card-badges">${badges.join('')}</div>` : ''}
                <img src="${item.image}" alt="${escapeHtml(item.name)}" class="card-image" loading="lazy">
                <div class="card-image-overlay">
                    <button class="view-image-btn" data-image="${item.image}">
                        <i class="fas fa-expand"></i> View
                    </button>
                </div>
            </div>
            <div class="card-content">
                <div class="card-header">
                    <h3 class="item-name">${escapeHtml(item.name)}</h3>
                    <span class="item-price">${escapeHtml(item.price)}</span>
                </div>
                <p class="item-description">${escapeHtml(item.description)}</p>
                <div class="card-footer">
                    <button class="add-to-cart-btn">
                        <i class="fas fa-plus"></i> Add to Order
                    </button>
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" aria-label="Add to favorites">
                        <i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            </div>
        </article>
    `;
}

// Cart Management
function addToCart(item) {
    const existingItem = state.cart.find(i => i.name === item.name);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        state.cart.push({ ...item, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    showToast(`${item.name} added to cart`, 'success');
    
    // Animate cart badge
    elements.cartBadge.style.transform = 'scale(1.3)';
    setTimeout(() => {
        elements.cartBadge.style.transform = 'scale(1)';
    }, 200);
}

function removeFromCart(itemName) {
    state.cart = state.cart.filter(i => i.name !== itemName);
    saveCart();
    updateCartUI();
}

function updateQuantity(itemName, delta) {
    const item = state.cart.find(i => i.name === itemName);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(itemName);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('era_cart', JSON.stringify(state.cart));
}

function updateCartUI() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.cart.reduce((sum, item) => {
        const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
        return sum + (price * item.quantity);
    }, 0);
    
    elements.cartBadge.textContent = totalItems;
    elements.cartTotal.textContent = `EGP ${totalPrice.toFixed(2)}`;
    
    if (state.cart.length === 0) {
        elements.cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-utensils"></i>
                <p>Your cart is empty</p>
                <span>Add items to get started</span>
            </div>
        `;
    } else {
        elements.cartItems.innerHTML = state.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${escapeHtml(item.name)}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${escapeHtml(item.name)}</div>
                    <div class="cart-item-price">${item.price}</div>
                    <div class="cart-item-actions">
                        <button class="cart-qty-btn" onclick="window.updateCartQuantity('${escapeHtml(item.name)}', -1)">-</button>
                        <span class="cart-qty">${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="window.updateCartQuantity('${escapeHtml(item.name)}', 1)">+</button>
                        <button class="cart-remove" onclick="window.removeCartItem('${escapeHtml(item.name)}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Expose cart functions globally for inline onclick handlers
window.updateCartQuantity = (name, delta) => updateQuantity(name, delta);
window.removeCartItem = (name) => removeFromCart(name);

// Favorites
function toggleFavorite(itemName, btn) {
    const index = state.favorites.indexOf(itemName);
    
    if (index > -1) {
        state.favorites.splice(index, 1);
        btn.classList.remove('active');
        btn.querySelector('i').classList.replace('fas', 'far');
        showToast('Removed from favorites', 'info');
    } else {
        state.favorites.push(itemName);
        btn.classList.add('active');
        btn.querySelector('i').classList.replace('far', 'fas');
        showToast('Added to favorites', 'success');
    }
    
    localStorage.setItem('era_favorites', JSON.stringify(state.favorites));
}

// Image Modal
function openImageModal(imageUrl) {
    elements.modalImage.src = imageUrl;
    elements.imageModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    elements.imageModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Toast Notifications
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        info: 'info-circle'
    };
    
    toast.innerHTML = `
        <i class="fas fa-${icons[type]}"></i>
        <span>${escapeHtml(message)}</span>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Search
function handleSearch(e) {
    state.searchQuery = e.target.value.trim();
    renderMenu();
}

// Filter Chips
function handleFilter(e) {
    if (!e.target.classList.contains('chip')) return;
    
    elements.filterChips.querySelectorAll('.chip').forEach(chip => {
        chip.classList.remove('active');
    });
    e.target.classList.add('active');
    
    state.activeFilter = e.target.getAttribute('data-filter');
    renderMenu();
}

// View Mode Toggle
function toggleViewMode(e) {
    const btn = e.target.closest('.view-btn');
    if (!btn) return;
    
    elements.viewBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    state.viewMode = btn.getAttribute('data-view');
    elements.menuGrid.classList.toggle('list-view', state.viewMode === 'list');
}

// Scroll Effects
function setupScrollEffects() {
    // Nav scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            elements.mainNav.classList.add('scrolled');
            elements.backToTop.classList.add('visible');
        } else {
            elements.mainNav.classList.remove('scrolled');
            elements.backToTop.classList.remove('visible');
        }
    });
    
    // Back to top
    elements.backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Hero CTA scroll
    elements.heroCta.addEventListener('click', () => {
        elements.categoryWrapper.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Category scroll buttons
    elements.scrollLeft.addEventListener('click', () => {
        elements.categoryNav.scrollBy({ left: -300, behavior: 'smooth' });
    });
    
    elements.scrollRight.addEventListener('click', () => {
        elements.categoryNav.scrollBy({ left: 300, behavior: 'smooth' });
    });
}

// Event Listeners
function setupEventListeners() {
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Cart
    elements.cartToggle.addEventListener('click', () => {
        elements.cartSidebar.classList.add('open');
        elements.cartOverlay.classList.add('open');
    });
    
    elements.cartClose.addEventListener('click', closeCart);
    elements.cartOverlay.addEventListener('click', closeCart);
    
    function closeCart() {
        elements.cartSidebar.classList.remove('open');
        elements.cartOverlay.classList.remove('open');
    }
    
    elements.checkoutBtn.addEventListener('click', () => {
        if (state.cart.length === 0) {
            showToast('Your cart is empty', 'error');
            return;
        }
        showToast('Checkout feature coming soon!', 'info');
    });
    
    // Search
    elements.searchToggle.addEventListener('click', () => {
        elements.searchBar.classList.add('open');
        elements.searchInput.focus();
    });
    
    elements.searchClose.addEventListener('click', () => {
        elements.searchBar.classList.remove('open');
        state.searchQuery = '';
        elements.searchInput.value = '';
        renderMenu();
    });
    
    elements.searchInput.addEventListener('input', handleSearch);
    
    // Mobile menu
    elements.mobileMenuToggle.addEventListener('click', () => {
        elements.mobileMenu.classList.add('open');
    });
    
    elements.mobileMenuClose.addEventListener('click', () => {
        elements.mobileMenu.classList.remove('open');
    });
    
    // Filter chips
    elements.filterChips.addEventListener('click', handleFilter);
    
    // View toggle
    document.querySelector('.view-toggle').addEventListener('click', toggleViewMode);
    
    // Image modal
    elements.modalClose.addEventListener('click', closeImageModal);
    elements.imageModal.addEventListener('click', (e) => {
        if (e.target === elements.imageModal) closeImageModal();
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeImageModal();
            closeCart();
            elements.searchBar.classList.remove('open');
            elements.mobileMenu.classList.remove('open');
        }
        if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
            e.preventDefault();
            elements.searchBar.classList.add('open');
            elements.searchInput.focus();
        }
    });
}

// Utility
function escapeHtml(text) {
    if (typeof text !== 'string') return text;
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize
document.addEventListener('DOMContentLoaded', init);