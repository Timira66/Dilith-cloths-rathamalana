document.addEventListener('DOMContentLoaded', () => {
    const productsGrid = document.querySelector('.products-grid');
    const cartIcon = document.querySelector('.cart-icon');
    const cartOverlay = document.querySelector('.cart-overlay');
    const cartDrawer = document.querySelector('.cart-drawer');
    const closeCartBtn = document.querySelector('.close-cart');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotalElement = document.querySelector('.cart-total span:last-child');
    const cartCountElement = document.querySelector('.cart-count');

    let cart = JSON.parse(localStorage.getItem('dilith-cart')) || [];

    // Render Products
    function renderProducts() {
        if (!productsGrid) return;
        productsGrid.innerHTML = products.map(product => `
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='images/placeholder.svg'">
                </div>
                <div class="product-info">
                    <div>
                        <div class="product-category">${product.category}</div>
                        <h3 class="product-title">${product.name}</h3>
                        <p style="font-size: 0.9rem; color: #666; margin-bottom: 10px;">${product.description}</p>
                    </div>
                    <div class="product-bottom">
                        <span class="product-price">LKR ${product.price.toLocaleString()}</span>
                        <button class="add-to-cart-btn" onclick="addToCart('${product.id}')">Add to Cart</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Add to Cart
    window.addToCart = (productId) => {
        const product = products.find(p => p.id === productId);
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCart();
        showToast(`${product.name} added to cart!`);
        openCart(); // Open cart to show user
    };

    // Remove from Cart
    window.removeFromCart = (productId) => {
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    };

    // Update Quantity
    window.updateQuantity = (productId, change) => {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                removeFromCart(productId);
            } else {
                updateCart();
            }
        }
    };

    // Update Cart UI & Storage
    function updateCart() {
        localStorage.setItem('dilith-cart', JSON.stringify(cart));

        // Update Count
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCountElement) cartCountElement.textContent = totalCount;

        // Update Total Price
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartTotalElement) cartTotalElement.textContent = `LKR ${total.toLocaleString()}`;

        // Render Cart Items
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = cart.length ? cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='images/placeholder.svg'">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <div class="cart-item-price">LKR ${item.price.toLocaleString()}</div>
                        <div class="cart-item-controls">
                            <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                            <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
                        </div>
                    </div>
                </div>
            `).join('') : '<p style="text-align:center; color: #999; margin-top: 50px;">Your cart is empty.</p>';
        }
    }

    // Drawer Logic
    function openCart() {
        document.body.classList.add('cart-open');
    }

    function closeCart() {
        document.body.classList.remove('cart-open');
    }

    if (cartIcon) cartIcon.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // Toast Notification
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast show';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Initialize
    renderProducts();
    updateCart();
});
