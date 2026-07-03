/*
 * VALOIR - Premium Luxury Fashion Brand Website
 * Shopping Cart Management System (cart.js)
 */

// Save functions globally
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQty = updateCartQty;
window.openCartDrawer = openCartDrawer;
window.closeCartDrawer = closeCartDrawer;

let activeCoupon = null; // Store active coupon object

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Cart Overlay close buttons
    const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartCloseBtn = document.getElementById('cart-drawer-close');
    const cartOpenBtn = document.getElementById('btn-cart-open');

    if (cartCloseBtn && cartDrawerOverlay && cartDrawer) {
        cartCloseBtn.addEventListener('click', closeCartDrawer);
        cartDrawerOverlay.addEventListener('click', closeCartDrawer);
    }
    
    if (cartOpenBtn) {
        cartOpenBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openCartDrawer();
        });
    }

    // Refresh display
    updateCartBadges();
    renderCartDrawer();
    
    // Check if we are on the main cart page
    if (document.getElementById('cart-page-items')) {
        renderCartPage();
        initCartPageCoupon();
    }
});

function getCart() {
    return JSON.parse(localStorage.getItem('valoir_cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('valoir_cart', JSON.stringify(cart));
    updateCartBadges();
    renderCartDrawer();
    
    if (document.getElementById('cart-page-items')) {
        renderCartPage();
    }
}

function updateCartBadges() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(b => {
        b.textContent = totalItems;
        b.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

function openCartDrawer() {
    const overlay = document.getElementById('cart-drawer-overlay');
    const drawer = document.getElementById('cart-drawer');
    if (overlay && drawer) {
        overlay.classList.add('active');
        drawer.classList.add('active');
        document.body.classList.add('no-scroll');
    }
}

function closeCartDrawer() {
    const overlay = document.getElementById('cart-drawer-overlay');
    const drawer = document.getElementById('cart-drawer');
    if (overlay && drawer) {
        overlay.classList.remove('active');
        drawer.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
}

function addToCart(productId, qty, size, color) {
    const cart = getCart();
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    // Find matching item in cart
    const existingIndex = cart.findIndex(item => 
        item.id === productId && 
        item.size === size && 
        item.color === color
    );
    
    if (existingIndex > -1) {
        cart[existingIndex].quantity += qty;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.images[0],
            color: color,
            size: size,
            quantity: qty
        });
    }
    
    saveCart(cart);
}

function removeFromCart(index) {
    const cart = getCart();
    if (index > -1 && index < cart.length) {
        cart.splice(index, 1);
        saveCart(cart);
    }
}

function updateCartQty(index, newQty) {
    const cart = getCart();
    if (index > -1 && index < cart.length) {
        cart[index].quantity = parseInt(newQty);
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        saveCart(cart);
    }
}

function getCartSubtotal() {
    const cart = getCart();
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function renderCartDrawer() {
    const container = document.getElementById('cart-drawer-items-list');
    const subtotalLabel = document.getElementById('cart-drawer-subtotal-val');
    
    if (!container) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 4rem 0;" class="reveal reveal-active">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="width: 48px; height: 48px; margin-bottom: 1.5rem; color: var(--text-light);">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <p>Your shopping drawer is empty.</p>
                <a href="shop.html" class="btn-luxury-outline" style="margin-top: 2rem; display: inline-block; padding: 0.8rem 1.8rem;">Browse Shop</a>
            </div>
        `;
        if (subtotalLabel) subtotalLabel.textContent = "$0.00";
        return;
    }
    
    let html = '';
    cart.forEach((item, index) => {
        html += `
            <div class="cart-item-row">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-meta">Size: ${item.size} | Color: ${item.color}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateCartQty(${index}, ${item.quantity - 1})">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQty(${index}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <div class="cart-item-price-remove">
                    <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                    <button class="cart-item-remove-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    const subtotal = getCartSubtotal();
    if (subtotalLabel) {
        subtotalLabel.textContent = `$${subtotal.toFixed(2)}`;
    }
}

/* ========================================================
   MAIN CART PAGE CONTROLLERS (cart.html)
   ======================================================== */
function renderCartPage() {
    const listContainer = document.getElementById('cart-page-items');
    const pricingSummary = document.getElementById('cart-page-summary');
    
    if (!listContainer) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        listContainer.innerHTML = `
            <div style="text-align: center; padding: 8rem 0;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="width: 64px; height: 64px; margin-bottom: 2rem; color: var(--text-light);">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">Your Cart is Empty</h2>
                <p style="margin-bottom: 2.5rem;">Explore our seasonal lookbooks and curated pieces to add items.</p>
                <a href="shop.html" class="btn-luxury">Shop All Collections</a>
            </div>
        `;
        if (pricingSummary) pricingSummary.style.display = 'none';
        return;
    }
    
    // Show summary panel
    if (pricingSummary) pricingSummary.style.display = 'block';
    
    // Build cart items rows
    let listHTML = `
        <table class="cart-table">
            <thead>
                <tr>
                    <th colspan="2" style="text-align: left;">Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th style="text-align: right;">Total</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    cart.forEach((item, index) => {
        listHTML += `
            <tr class="cart-table-row">
                <td style="width: 100px;">
                    <img src="${item.image}" alt="${item.name}" class="cart-table-img">
                </td>
                <td>
                    <h4 class="cart-table-title"><a href="product.html?id=${item.id}">${item.name}</a></h4>
                    <div class="cart-table-meta">Size: ${item.size} | Color: ${item.color}</div>
                    <button class="cart-table-remove" onclick="removeFromCart(${index})">Remove</button>
                </td>
                <td class="cart-table-cell">$${item.price.toFixed(2)}</td>
                <td class="cart-table-cell">
                    <div class="cart-item-qty" style="margin: 0 auto;">
                        <button class="qty-btn" onclick="updateCartQty(${index}, ${item.quantity - 1})">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQty(${index}, ${item.quantity + 1})">+</button>
                    </div>
                </td>
                <td class="cart-table-cell font-medium" style="text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
        `;
    });
    
    listHTML += `
            </tbody>
        </table>
    `;
    
    listContainer.innerHTML = listHTML;
    
    // Render Pricing summaries
    calculateCartPageTotals();
}

function calculateCartPageTotals() {
    const subtotalEl = document.getElementById('cart-summary-subtotal');
    const discountRow = document.getElementById('cart-summary-discount-row');
    const discountEl = document.getElementById('cart-summary-discount');
    const shippingEl = document.getElementById('cart-summary-shipping');
    const taxEl = document.getElementById('cart-summary-tax');
    const totalEl = document.getElementById('cart-summary-total');
    
    if (!subtotalEl) return;
    
    const subtotal = getCartSubtotal();
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    
    // Discount coupon check
    let discount = 0;
    if (activeCoupon) {
        discount = subtotal * activeCoupon.rate;
        if (discountRow && discountEl) {
            discountEl.textContent = `-$${discount.toFixed(2)}`;
            discountRow.style.display = 'flex';
        }
    } else {
        if (discountRow) discountRow.style.display = 'none';
    }
    
    // Shipping logic: free above $250
    const shipping = subtotal >= 250 || subtotal === 0 ? 0.00 : 25.00;
    if (shippingEl) {
        shippingEl.textContent = shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`;
    }
    
    // Tax computation: 8.5%
    const taxes = (subtotal - discount) * 0.085;
    if (taxEl) {
        taxEl.textContent = `$${taxes.toFixed(2)}`;
    }
    
    // Grand Total
    const finalTotal = subtotal - discount + shipping + taxes;
    if (totalEl) {
        totalEl.textContent = `$${finalTotal.toFixed(2)}`;
    }
}

function initCartPageCoupon() {
    const form = document.getElementById('cart-coupon-form');
    const msg = document.getElementById('cart-coupon-message');
    
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('.coupon-input');
        const code = input.value.trim().toUpperCase();
        
        if (!code) return;
        
        if (code === 'VALOIR20') {
            activeCoupon = { code: 'VALOIR20', rate: 0.20 };
            msg.textContent = "Coupon VALOIR20 (20% Off) applied.";
            msg.className = "coupon-msg success";
            calculateCartPageTotals();
        } else {
            msg.textContent = "Invalid coupon code.";
            msg.className = "coupon-msg error";
        }
        
        input.value = '';
        setTimeout(() => {
            msg.textContent = '';
        }, 5000);
    });
}
