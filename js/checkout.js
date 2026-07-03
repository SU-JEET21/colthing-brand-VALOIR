/*
 * VALOIR - Premium Luxury Fashion Brand Website
 * Checkout Page Logic & Billing Validations (checkout.js)
 */

document.addEventListener('DOMContentLoaded', () => {
    renderCheckoutSummary();
    initCheckoutForm();
});

function renderCheckoutSummary() {
    const listContainer = document.getElementById('checkout-items-summary');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const shippingEl = document.getElementById('checkout-shipping');
    const taxEl = document.getElementById('checkout-tax');
    const totalEl = document.getElementById('checkout-total');
    
    if (!listContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('valoir_cart')) || [];
    
    if (cart.length === 0) {
        listContainer.innerHTML = `<p style="padding: 1rem 0; text-align: center;">No items to display. <a href="shop.html" style="text-decoration: underline;">Shop now</a></p>`;
        return;
    }
    
    let html = '';
    cart.forEach(item => {
        html += `
            <div class="checkout-item-line" style="display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid var(--border);">
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 65px; object-fit: cover;">
                    <div>
                        <h5 style="font-size: 0.85rem; font-family: 'Inter', sans-serif; font-weight: 500;">${item.name}</h5>
                        <div style="font-size: 0.7rem; color: var(--text-muted);">Size: ${item.size} | Qty: ${item.quantity}</div>
                    </div>
                </div>
                <span style="font-size: 0.85rem; font-weight: 500;">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    });
    
    listContainer.innerHTML = html;
    
    // Subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    
    // Shipping
    const shipping = subtotal >= 250 ? 0.00 : 25.00;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`;
    
    // Tax (8.5%)
    const tax = subtotal * 0.085;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    
    // Total
    const total = subtotal + shipping + tax;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

function initCheckoutForm() {
    const form = document.getElementById('checkout-billing-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Custom validations
        let isValid = true;
        
        // 1. Check text inputs
        const requiredInputs = form.querySelectorAll('[required]');
        requiredInputs.forEach(input => {
            const val = input.value.trim();
            const parent = input.closest('.form-group');
            let errorEl = parent.querySelector('.error-msg');
            
            if (!errorEl) {
                errorEl = document.createElement('span');
                errorEl.className = 'error-msg';
                errorEl.style.cssText = 'color: var(--error); font-size: 0.75rem; display: block; margin-top: 0.4rem;';
                parent.appendChild(errorEl);
            }
            
            if (!val) {
                errorEl.textContent = 'This field is required.';
                input.style.borderColor = 'var(--error)';
                isValid = false;
            } else {
                errorEl.textContent = '';
                input.style.borderColor = '';
            }
        });
        
        // 2. Email Validation
        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput && emailInput.value.trim()) {
            const email = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const parent = emailInput.closest('.form-group');
            const errorEl = parent.querySelector('.error-msg');
            
            if (!emailRegex.test(email)) {
                errorEl.textContent = 'Please enter a valid email address.';
                emailInput.style.borderColor = 'var(--error)';
                isValid = false;
            }
        }
        
        // 3. Card Number Validation (mocking 16 digit check)
        const cardInput = document.getElementById('checkout-card-num');
        if (cardInput && cardInput.value.trim()) {
            const val = cardInput.value.replace(/\s+/g, '');
            const parent = cardInput.closest('.form-group');
            const errorEl = parent.querySelector('.error-msg');
            if (val.length < 16 || isNaN(val)) {
                errorEl.textContent = 'Please enter a valid 16-digit credit card number.';
                cardInput.style.borderColor = 'var(--error)';
                isValid = false;
            }
        }
        
        // 4. CVV Validation
        const cvvInput = document.getElementById('checkout-cvv');
        if (cvvInput && cvvInput.value.trim()) {
            const val = cvvInput.value.trim();
            const parent = cvvInput.closest('.form-group');
            const errorEl = parent.querySelector('.error-msg');
            if (val.length < 3 || val.length > 4 || isNaN(val)) {
                errorEl.textContent = 'CVV must be 3 or 4 digits.';
                cvvInput.style.borderColor = 'var(--error)';
                isValid = false;
            }
        }
        
        // If form checks pass
        if (isValid) {
            triggerSuccessModal();
        }
    });
}

function triggerSuccessModal() {
    // Show premium confirmation dialogue
    const successOverlay = document.getElementById('success-overlay');
    if (!successOverlay) return;
    
    // Clear shopping cart
    localStorage.removeItem('valoir_cart');
    if (window.updateCartBadges) window.updateCartBadges();
    
    successOverlay.style.display = 'flex';
    successOverlay.style.animation = 'fadeIn 0.5s forwards';
}
