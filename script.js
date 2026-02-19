// Product Data
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        category: "Electronics",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        description: "High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.",
        rating: 4.8,
        stock: 25
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "Electronics",
        price: 399.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        description: "Advanced smartwatch with health tracking, GPS, and seamless connectivity. Stay connected and healthy.",
        rating: 4.6,
        stock: 30
    },
    {
        id: 3,
        name: "Designer Leather Bag",
        category: "Fashion",
        price: 189.99,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop",
        description: "Elegant leather bag with spacious compartments. Perfect blend of style and functionality.",
        rating: 4.9,
        stock: 15
    },
    {
        id: 4,
        name: "Running Shoes Elite",
        category: "Sports",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        description: "Professional running shoes with advanced cushioning and support. Engineered for peak performance.",
        rating: 4.7,
        stock: 40
    },
    {
        id: 5,
        name: "Minimalist Desk Lamp",
        category: "Home",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
        description: "Modern LED desk lamp with adjustable brightness and color temperature. Perfect for any workspace.",
        rating: 4.5,
        stock: 50
    },
    {
        id: 6,
        name: "Organic Skincare Set",
        category: "Beauty",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop",
        description: "Complete organic skincare routine with natural ingredients. Nourish and rejuvenate your skin.",
        rating: 4.8,
        stock: 20
    },
    {
        id: 7,
        name: "Professional Camera",
        category: "Electronics",
        price: 1299.99,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop",
        description: "High-resolution mirrorless camera with advanced features. Capture stunning photos and videos.",
        rating: 4.9,
        stock: 10
    },
    {
        id: 8,
        name: "Yoga Mat Premium",
        category: "Sports",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
        description: "Extra-thick yoga mat with superior grip and cushioning. Ideal for all yoga practices.",
        rating: 4.6,
        stock: 35
    },
    {
        id: 9,
        name: "Ceramic Coffee Mug Set",
        category: "Home",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&h=500&fit=crop",
        description: "Handcrafted ceramic mugs with elegant design. Perfect for your morning coffee ritual.",
        rating: 4.4,
        stock: 60
    },
    {
        id: 10,
        name: "Luxury Sunglasses",
        category: "Fashion",
        price: 249.99,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
        description: "Designer sunglasses with UV protection and polarized lenses. Style meets functionality.",
        rating: 4.7,
        stock: 25
    },
    {
        id: 11,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
        description: "Portable waterproof speaker with 360° sound. Take your music anywhere.",
        rating: 4.5,
        stock: 45
    },
    {
        id: 12,
        name: "Fitness Tracker Band",
        category: "Sports",
        price: 69.99,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&h=500&fit=crop",
        description: "Advanced fitness tracker with heart rate monitoring and sleep tracking. Achieve your fitness goals.",
        rating: 4.3,
        stock: 55
    }
];

// State Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'all';
let currentSort = 'default';
let searchQuery = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initEventListeners();
    
    if (document.getElementById('productsGrid')) {
        renderCategories();
        renderProducts();
        updateCartBadge();
    }
    
    if (document.getElementById('cartItems')) {
        renderCart();
        updateCartBadge();
    }
});

// Theme Management
function initTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-icon');
    if (icon) icon.textContent = theme === 'light' ? '🌙' : '☀️';
}

// Event Listeners
function initEventListeners() {
    const themeToggle = document.getElementById('themeToggle');
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    const modalClose = document.getElementById('modalClose');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const continueShoppingBtn = document.getElementById('continueShoppingBtn');
    
    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
    if (searchInput) searchInput.addEventListener('input', handleSearch);
    if (sortSelect) sortSelect.addEventListener('change', handleSort);
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (checkoutBtn) checkoutBtn.addEventListener('click', handleCheckout);
    if (continueShoppingBtn) continueShoppingBtn.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
    
    document.querySelector('.modal-overlay')?.addEventListener('click', closeModal);
}

// Render Categories
function renderCategories() {
    const categories = ['all', ...new Set(products.map(p => p.category))];
    const container = document.getElementById('categoryFilters');
    
    container.innerHTML = categories.map(cat => `
        <button class="category-btn ${cat === currentCategory ? 'active' : ''}" 
                data-category="${cat}">
            ${cat === 'all' ? 'All Products' : cat}
        </button>
    `).join('');
    
    container.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => handleCategoryFilter(btn.dataset.category));
    });
}

// Filter Products
function handleCategoryFilter(category) {
    currentCategory = category;
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    renderProducts();
}

function handleSearch(e) {
    searchQuery = e.target.value.toLowerCase();
    renderProducts();
}

function handleSort(e) {
    currentSort = e.target.value;
    renderProducts();
}

function getFilteredProducts() {
    let filtered = products.filter(p => {
        const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });
    
    switch (currentSort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    return filtered;
}

// Render Products
function renderProducts() {
    const filtered = getFilteredProducts();
    const grid = document.getElementById('productsGrid');
    const title = document.getElementById('productsTitle');
    const count = document.getElementById('productsCount');
    
    title.textContent = currentCategory === 'all' ? 'All Products' : currentCategory;
    count.textContent = `${filtered.length} products`;
    
    grid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">${generateStars(product.rating)} ${product.rating}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="btn-secondary" onclick="showQuickView(${product.id})">Quick View</button>
                </div>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(empty);
}

// Quick View Modal
function showQuickView(id) {
    const product = products.find(p => p.id === id);
    const modal = document.getElementById('quickViewModal');
    const body = document.getElementById('modalBody');
    
    body.innerHTML = `
        <div class="modal-product">
            <img src="${product.image}" alt="${product.name}">
            <div class="modal-product-info">
                <span class="product-category">${product.category}</span>
                <h2>${product.name}</h2>
                <div class="product-rating">${generateStars(product.rating)} ${product.rating}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <p>${product.description}</p>
                <p style="color: var(--text-secondary);">Stock: ${product.stock} available</p>
                <button class="btn-primary" onclick="addToCart(${product.id}); closeModal();">Add to Cart</button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}

// Cart Management
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
            showToast(`Updated ${product.name} quantity`);
        } else {
            showToast(`Maximum stock reached for ${product.name}`, 'warning');
            return;
        }
    } else {
        cart.push({ ...product, quantity: 1 });
        showToast(`${product.name} added to cart`);
    }
    
    saveCart();
    updateCartBadge();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartBadge();
    renderCart();
    showToast('Item removed from cart');
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    const product = products.find(p => p.id === id);
    
    if (item) {
        const newQuantity = item.quantity + change;
        if (newQuantity > 0 && newQuantity <= product.stock) {
            item.quantity = newQuantity;
            saveCart();
            renderCart();
        } else if (newQuantity > product.stock) {
            showToast('Maximum stock reached', 'warning');
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
    }
}

// Render Cart
function renderCart() {
    const container = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const summary = document.getElementById('orderSummary');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        summary.style.display = 'none';
        return;
    }
    
    emptyCart.style.display = 'none';
    summary.style.display = 'block';
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <div class="product-price">$${item.price.toFixed(2)}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="btn-remove" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');
    
    updateOrderSummary();
}

function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Checkout
function handleCheckout() {
    if (cart.length === 0) return;
    
    const modal = document.getElementById('successModal');
    modal.classList.add('active');
    
    cart = [];
    saveCart();
    updateCartBadge();
    
    setTimeout(() => {
        renderCart();
    }, 500);
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.style.background = type === 'warning' ? 'var(--warning)' : 'var(--success)';
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
