/*
 * VALOIR - Premium Luxury Fashion Brand Website
 * Common UI interactions (main.js)
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Page Loader
    const loader = document.getElementById('page-loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('fade-out');
        }, 500); // 500ms delay to feel smooth
    }

    // 2. Sticky Header & Scroll Progress
    const header = document.querySelector('header');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('btn-back-to-top');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticky Header shrink
        if (scrollTop > 50) {
            header.classList.add('header-scroll');
        } else {
            header.classList.remove('header-scroll');
        }

        // Scroll Progress
        if (scrollProgress && docHeight > 0) {
            const scrollPercent = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = scrollPercent + '%';
        }

        // Back to Top Button
        if (backToTopBtn) {
            if (scrollTop > 600) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }

        // Reveal Scroll Elements
        revealOnScroll();
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 3. Mobile Hamburger Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        // Mobile Mega-menu toggles
        const mobileLinks = document.querySelectorAll('.nav-item > .nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 992) {
                    const parent = link.parentElement;
                    if (parent.querySelector('.mega-menu')) {
                        e.preventDefault();
                        parent.classList.toggle('active-mobile-submenu');
                    }
                }
            });
        });
    }

    // 4. Global Search Overlay Popup
    const searchOpenBtn = document.getElementById('btn-search-open');
    const searchPopup = document.getElementById('search-popup');
    const searchCloseBtn = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input-field');
    const searchForm = document.getElementById('search-form');

    if (searchOpenBtn && searchPopup && searchCloseBtn) {
        searchOpenBtn.addEventListener('click', () => {
            searchPopup.classList.add('active');
            document.body.classList.add('no-scroll');
            setTimeout(() => searchInput.focus(), 300);
        });

        const closeSearch = () => {
            searchPopup.classList.remove('active');
            document.body.classList.remove('no-scroll');
            searchInput.value = '';
        };

        searchCloseBtn.addEventListener('click', closeSearch);
        
        searchPopup.addEventListener('click', (e) => {
            if (e.target === searchPopup) closeSearch();
        });

        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const query = searchInput.value.trim();
                if (query) {
                    window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
                }
            });
        }
    }

    // 5. Scroll Reveal Engine
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            const triggerPoint = window.innerHeight - 100;
            if (elTop < triggerPoint) {
                el.classList.add('reveal-active');
            }
        });
    };
    revealOnScroll(); // Initial run

    // 6. Floating Customer Support Chat Box
    const chatToggle = document.getElementById('btn-chat-toggle');
    const chatWindow = document.getElementById('chat-popup-window');
    const chatClose = document.getElementById('chat-close');
    const chatInput = document.getElementById('chat-input-field');
    const chatSend = document.getElementById('chat-send-btn');
    const chatBody = document.getElementById('chat-body-area');

    if (chatToggle && chatWindow && chatClose) {
        chatToggle.addEventListener('click', () => {
            chatWindow.classList.toggle('active');
        });

        chatClose.addEventListener('click', () => {
            chatWindow.classList.remove('active');
        });

        const handleSendMsg = () => {
            const text = chatInput.value.trim();
            if (!text) return;

            // User Message
            const userMsg = document.createElement('div');
            userMsg.className = 'chat-msg sent';
            userMsg.textContent = text;
            chatBody.appendChild(userMsg);
            chatInput.value = '';
            chatBody.scrollTop = chatBody.scrollHeight;

            // Simulated Agent Response
            setTimeout(() => {
                const agentMsg = document.createElement('div');
                agentMsg.className = 'chat-msg received';
                const botResponses = [
                    "Hello! Thanks for reaching out. How can I assist you with VALOIR collections today?",
                    "That's a great choice. All of our pieces feature organic fabrics and premium Italian tailoring.",
                    "Shipping is complimentary worldwide for orders over $250. Standard delivery is 3-5 days.",
                    "If you are inquiring about a return, we offer a 30-day premium concierge pick-up service."
                ];
                agentMsg.textContent = botResponses[Math.floor(Math.random() * botResponses.length)];
                chatBody.appendChild(agentMsg);
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 1000);
        };

        if (chatSend && chatInput) {
            chatSend.addEventListener('click', handleSendMsg);
            chatInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') handleSendMsg();
            });
        }
    }

    // 7. Global Newsletter Form Validation
    const newsletterForm = document.getElementById('newsletter-form-instance');
    const newsletterMsg = document.getElementById('newsletter-msg');
    
    if (newsletterForm && newsletterMsg) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('.newsletter-input');
            const email = input.value.trim();
            
            // Email regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                newsletterMsg.textContent = "Please enter a valid luxury-exclusive email address.";
                newsletterMsg.className = "newsletter-message error";
                return;
            }
            
            newsletterMsg.textContent = "Subscription successful. Welcome to the world of VALOIR.";
            newsletterMsg.className = "newsletter-message success";
            input.value = '';
            
            setTimeout(() => {
                newsletterMsg.textContent = '';
            }, 5000);
        });
    }

    // 8. Navigation active links highlighting
    const currentUrl = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentUrl) {
            link.closest('.nav-item').classList.add('active');
        }
    });
});

/* ========================================================
   GLOBAL DIALOGS: QUICK VIEW MODAL CONTROLLER
   ======================================================== */
const quickViewOverlay = document.getElementById('quickview-overlay');

function triggerQuickView(productId) {
    if (!quickViewOverlay) return;
    
    // Retrieve product
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    // Colors
    let colorsHTML = '';
    product.colors.forEach((c, idx) => {
        colorsHTML += `<div class="color-circle ${idx === 0 ? 'active' : ''}" style="background-color: ${c.hex}" data-color-name="${c.name}" onclick="selectQuickviewColor(this)"></div>`;
    });
    
    // Sizes
    let sizesHTML = '';
    product.sizes.forEach((s, idx) => {
        sizesHTML += `<div class="size-box ${idx === 0 ? 'active' : ''}" data-size-val="${s}" onclick="selectQuickviewSize(this)"></div>`;
    });
    
    const detailsContainer = quickViewOverlay.querySelector('.quickview-modal');
    detailsContainer.innerHTML = `
        <button class="quickview-close" onclick="closeQuickView()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
        <div class="quickview-gallery">
            <img src="${product.images[0]}" alt="${product.name}" id="qv-main-img">
        </div>
        <div class="quickview-details">
            <span class="product-category" style="margin-bottom: 0.5rem;">${product.category}</span>
            <h2 class="quickview-title">${product.name}</h2>
            <div class="quickview-price">$${product.price.toFixed(2)}</div>
            <p class="quickview-desc">${product.description}</p>
            
            <div class="quickview-options-row">
                <span class="option-label">Color: <span id="qv-selected-color-label" style="font-weight: 300; text-transform: none; color: var(--text-muted);">${product.colors[0].name}</span></span>
                <div class="color-circles">
                    ${colorsHTML}
                </div>
            </div>
            
            <div class="quickview-options-row">
                <span class="option-label">Size</span>
                <div class="size-boxes">
                    ${sizesHTML}
                </div>
            </div>
            
            <div class="quickview-actions">
                <div class="qty-selector">
                    <button class="qty-btn" onclick="adjustQuickviewQty(-1)">-</button>
                    <span class="qty-val" id="qv-qty-val">1</span>
                    <button class="qty-btn" onclick="adjustQuickviewQty(1)">+</button>
                </div>
                <button class="btn-luxury" onclick="addQuickviewToCart('${product.id}')">Add To Cart</button>
                <button class="quickview-wishlist-btn" onclick="toggleWishlist('${product.id}')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                </button>
            </div>
        </div>
    `;
    
    quickViewOverlay.classList.add('active');
    document.body.classList.add('no-scroll');
}

function closeQuickView() {
    if (!quickViewOverlay) return;
    quickViewOverlay.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

function selectQuickviewColor(element) {
    const parent = element.parentElement;
    parent.querySelectorAll('.color-circle').forEach(c => c.classList.remove('active'));
    element.classList.add('active');
    const colorLabel = document.getElementById('qv-selected-color-label');
    if (colorLabel) {
        colorLabel.textContent = element.getAttribute('data-color-name');
    }
}

function selectQuickviewSize(element) {
    const parent = element.parentElement;
    parent.querySelectorAll('.size-box').forEach(s => s.classList.remove('active'));
    element.classList.add('active');
}

function adjustQuickviewQty(diff) {
    const qtyVal = document.getElementById('qv-qty-val');
    if (!qtyVal) return;
    let val = parseInt(qtyVal.textContent) + diff;
    if (val < 1) val = 1;
    qtyVal.textContent = val;
}

function addQuickviewToCart(productId) {
    const qtyVal = document.getElementById('qv-qty-val');
    const activeColor = quickViewOverlay.querySelector('.color-circle.active');
    const activeSize = quickViewOverlay.querySelector('.size-box.active');
    
    const qty = qtyVal ? parseInt(qtyVal.textContent) : 1;
    const color = activeColor ? activeColor.getAttribute('data-color-name') : 'Default';
    const size = activeSize ? activeSize.getAttribute('data-size-val') : 'M';
    
    if (window.addToCart) {
        window.addToCart(productId, qty, size, color);
        closeQuickView();
        if (window.openCartDrawer) window.openCartDrawer();
    } else {
        console.error("cart.js is not loaded.");
    }
}

function quickAddCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const defaultColor = product.colors[0]?.name || 'Default';
    const defaultSize = product.sizes[0] || 'M';
    
    if (window.addToCart) {
        window.addToCart(productId, 1, defaultSize, defaultColor);
        if (window.openCartDrawer) window.openCartDrawer();
    } else {
        console.error("cart.js is not loaded.");
    }
}
