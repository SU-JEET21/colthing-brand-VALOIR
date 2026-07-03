/*
 * VALOIR - Premium Luxury Fashion Brand Website
 * Wishlist System Management (wishlist.js)
 */

window.toggleWishlist = toggleWishlist;
window.moveWishlistToCart = moveWishlistToCart;
window.removeFromWishlist = removeFromWishlist;

document.addEventListener('DOMContentLoaded', () => {
    updateWishlistBadges();
    
    // Check if we are on the dedicated wishlist page
    if (document.getElementById('wishlist-page-grid')) {
        renderWishlistPage();
    }
    
    // Toggle active state visual on page render for matching products
    highlightWishlistedCards();
});

function getWishlist() {
    return JSON.parse(localStorage.getItem('valoir_wishlist')) || [];
}

function saveWishlist(list) {
    localStorage.setItem('valoir_wishlist', JSON.stringify(list));
    updateWishlistBadges();
    highlightWishlistedCards();
    
    if (document.getElementById('wishlist-page-grid')) {
        renderWishlistPage();
    }
}

function updateWishlistBadges() {
    const list = getWishlist();
    const badges = document.querySelectorAll('.wishlist-badge');
    badges.forEach(b => {
        b.textContent = list.length;
        b.style.display = list.length > 0 ? 'flex' : 'none';
    });
}

function isInWishlist(productId) {
    const list = getWishlist();
    return list.includes(productId);
}

function toggleWishlist(productId) {
    let list = getWishlist();
    const index = list.indexOf(productId);
    const product = PRODUCTS.find(p => p.id === productId);
    
    if (!product) return;
    
    if (index > -1) {
        list.splice(index, 1);
        showWishlistToast(`Removed "${product.name}" from Wishlist.`);
    } else {
        list.push(productId);
        showWishlistToast(`Added "${product.name}" to Wishlist.`);
    }
    
    saveWishlist(list);
}

function removeFromWishlist(productId) {
    let list = getWishlist();
    const index = list.indexOf(productId);
    if (index > -1) {
        list.splice(index, 1);
        saveWishlist(list);
    }
}

function highlightWishlistedCards() {
    const list = getWishlist();
    const cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        const pId = card.getAttribute('data-product-id');
        const wishlistBtn = card.querySelector('.product-action-icon-btn');
        if (wishlistBtn && pId) {
            const svg = wishlistBtn.querySelector('svg');
            if (list.includes(pId)) {
                svg.style.fill = 'var(--gold)';
                svg.style.stroke = 'var(--gold)';
            } else {
                svg.style.fill = 'none';
                svg.style.stroke = 'currentColor';
            }
        }
    });
}

function moveWishlistToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    // Add default sizes
    const defaultColor = product.colors[0]?.name || 'Default';
    const defaultSize = product.sizes[0] || 'M';
    
    if (window.addToCart) {
        window.addToCart(productId, 1, defaultSize, defaultColor);
        removeFromWishlist(productId);
        showWishlistToast(`Moved "${product.name}" to shopping cart.`);
        if (window.openCartDrawer) {
            window.openCartDrawer();
        }
    }
}

function renderWishlistPage() {
    const gridContainer = document.getElementById('wishlist-page-grid');
    if (!gridContainer) return;
    
    const listIds = getWishlist();
    
    if (listIds.length === 0) {
        gridContainer.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 8rem 0;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="width: 64px; height: 64px; margin-bottom: 2rem; color: var(--text-light);">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">Your Wishlist is Empty</h2>
                <p style="margin-bottom: 2.5rem;">Save your favorite luxury statement designs for later purchases.</p>
                <a href="shop.html" class="btn-luxury">Discover Products</a>
            </div>
        `;
        return;
    }
    
    let html = '';
    listIds.forEach(id => {
        const product = PRODUCTS.find(p => p.id === id);
        if (product) {
            const isSale = product.badgeType === 'sale';
            const priceHTML = isSale || product.oldPrice 
                ? `<div class="product-price-row">
                     <span class="product-price new">$${product.price.toFixed(2)}</span>
                     <span class="product-price old">$${product.oldPrice.toFixed(2)}</span>
                   </div>`
                : `<div class="product-price-row"><span class="product-price">$${product.price.toFixed(2)}</span></div>`;
            
            html += `
                <div class="product-card reveal reveal-active" data-product-id="${product.id}">
                    <div class="product-image-container">
                        <button class="product-badge sale" onclick="removeFromWishlist('${product.id}')" style="background-color: var(--primary); cursor: pointer; border: none;" title="Delete">Remove</button>
                        <a href="product.html?id=${product.id}">
                            <img src="${product.images[0]}" alt="${product.name}" class="product-image" loading="lazy">
                        </a>
                        <div class="product-actions">
                            <button class="product-action-btn" onclick="moveWishlistToCart('${product.id}')">Move To Cart</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <h4 class="product-title"><a href="product.html?id=${product.id}">${product.name}</a></h4>
                        ${priceHTML}
                    </div>
                </div>
            `;
        }
    });
    
    gridContainer.innerHTML = html;
}

// Custom Premium Toast Notification Maker
function showWishlistToast(message) {
    // Check if toast element exists
    let toast = document.getElementById('valoir-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'valoir-toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 2rem;
            left: 2rem;
            background-color: var(--primary);
            color: var(--white);
            padding: 1rem 2rem;
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.15em;
            box-shadow: var(--shadow-premium);
            z-index: 9999;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        `;
        document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
    }, 3000);
}
