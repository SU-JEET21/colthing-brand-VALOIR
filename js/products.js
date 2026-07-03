/*
 * VALOIR - Premium Luxury Fashion Brand Website
 * E-commerce Products Database (products.js)
 */

const PRODUCTS = [
    {
        id: "p1",
        name: "Linen Trench Coat",
        price: 285.00,
        oldPrice: 350.00,
        category: "Women",
        subCategory: "Streetwear",
        rating: 4.8,
        reviewsCount: 24,
        badge: "Sale",
        badgeType: "sale",
        images: [
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600",
            "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=600"
        ],
        colors: [
            { name: "Oatmeal Beige", hex: "#dfd5c6" },
            { name: "Sage Green", hex: "#b5bfa1" },
            { name: "Charcoal Black", hex: "#1c1c1c" }
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        description: "An elegant, lightweight outerwear piece tailored from premium European flax linen. Designed for structural fluidity, featuring clean notched lapels, storm flaps, and a removable waist tie.",
        specifications: [
            "100% Organic European Flax Linen",
            "Double-breasted button closures",
            "Side slip pockets, internal passport pocket",
            "Dry clean only",
            "Made ethically in Portugal"
        ]
    },
    {
        id: "p2",
        name: "Satin Silk Slip Dress",
        price: 195.00,
        oldPrice: null,
        category: "Women",
        subCategory: "Premium Collection",
        rating: 4.9,
        reviewsCount: 38,
        badge: "Trending",
        badgeType: "trending",
        images: [
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600",
            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600"
        ],
        colors: [
            { name: "Champagne", hex: "#eedcb3" },
            { name: "Midnight Black", hex: "#111111" },
            { name: "Rust", hex: "#a44d2d" }
        ],
        sizes: ["XS", "S", "M", "L"],
        description: "Cut on the bias to hug the silhouette elegantly. Crafted from heavy-weight sandwashed mulberry silk satin. Complete with delicate adjustable shoulder straps and a subtle cowl neckline.",
        specifications: [
            "100% 19mm Mulberry Silk Satin",
            "Bias cut for drape and comfort",
            "Adjustable criss-cross spaghetti straps",
            "Hand wash cold or dry clean",
            "Designed in Milan"
        ]
    },
    {
        id: "p3",
        name: "Oversized Tailored Blazer",
        price: 320.00,
        oldPrice: null,
        category: "Men",
        subCategory: "Premium Collection",
        rating: 4.7,
        reviewsCount: 19,
        badge: "New",
        badgeType: "new",
        images: [
            "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600",
            "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?q=80&w=600"
        ],
        colors: [
            { name: "Sand", hex: "#e5dccb" },
            { name: "Slate Grey", hex: "#7a828a" },
            { name: "Noir", hex: "#111111" }
        ],
        sizes: ["S", "M", "L", "XL"],
        description: "An unstructured tailoring masterpiece, blending lightweight Italian wool and linen. Padded shoulders provide modern framework posture while maintaining drape comfort.",
        specifications: [
            "60% Virgin Wool, 40% Linen",
            "Half-canvas interior construction",
            "Double back vents",
            "Horn buttons",
            "Made in Italy"
        ]
    },
    {
        id: "p4",
        name: "Ribbed Wool Knit Sweater",
        price: 145.00,
        oldPrice: 180.00,
        category: "Women",
        subCategory: "Season Collections",
        rating: 4.6,
        reviewsCount: 42,
        badge: "Sale",
        badgeType: "sale",
        images: [
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600",
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=600"
        ],
        colors: [
            { name: "Off White", hex: "#f5f5f5" },
            { name: "Taupe", hex: "#a89b8c" },
            { name: "Olive", hex: "#4b5320" }
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        description: "Spun from premium, ethically sourced extrafine merino wool. Ribbed texture offers warmth and modular stretch, making it the perfect layering piece for transitional weather.",
        specifications: [
            "100% Extrafine Merino Wool",
            "Heavyweight ribbed knit collar",
            "Relaxed drop-shoulder seam",
            "Pilling resistant",
            "Made in Scotland"
        ]
    },
    {
        id: "p5",
        name: "Minimalist Italian Sneakers",
        price: 240.00,
        oldPrice: null,
        category: "Footwear",
        subCategory: "Premium Collection",
        rating: 4.9,
        reviewsCount: 56,
        badge: "Best Seller",
        badgeType: "best",
        images: [
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600",
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600"
        ],
        colors: [
            { name: "Pure White", hex: "#ffffff" },
            { name: "Tan", hex: "#9a6c40" },
            { name: "Onyx Black", hex: "#111111" }
        ],
        sizes: ["40", "41", "42", "43", "44", "45"],
        description: "Handcrafted low-top sneakers in full-grain Italian Nappa leather. Set on Margom durable rubber soles and lined with calfskin leather for ultimate breathability and longevity.",
        specifications: [
            "Full-grain Nappa Leather upper",
            "Calfskin leather inner lining",
            "Stitched Margom rubber cupsole",
            "Waxed organic cotton laces",
            "Handcrafted in Civitanova, Italy"
        ]
    },
    {
        id: "p6",
        name: "Minimal Linen Button-Down",
        price: 110.00,
        oldPrice: null,
        category: "Men",
        subCategory: "Streetwear",
        rating: 4.5,
        reviewsCount: 31,
        badge: "",
        badgeType: "",
        images: [
            "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=600",
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600"
        ],
        colors: [
            { name: "Sky Blue", hex: "#a4c1db" },
            { name: "Classic White", hex: "#ffffff" },
            { name: "Muted Navy", hex: "#1d2a44" }
        ],
        sizes: ["S", "M", "L", "XL", "XXL"],
        description: "A breezy staple button-down featuring French seam finishes and genuine mother-of-pearl buttons. Crafted in structured flax, washed for maximum skin comfort.",
        specifications: [
            "100% Linen",
            "Curved hemline, left chest pocket",
            "Mother-of-pearl buttons",
            "Cold machine wash",
            "Ethically crafted in Spain"
        ]
    },
    {
        id: "p7",
        name: "Heritage Leather Crossbody Bag",
        price: 395.00,
        oldPrice: null,
        category: "Accessories",
        subCategory: "Premium Collection",
        rating: 4.9,
        reviewsCount: 15,
        badge: "New",
        badgeType: "new",
        images: [
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600",
            "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600"
        ],
        colors: [
            { name: "Cognac Brown", hex: "#8c4f2b" },
            { name: "Midnight Black", hex: "#1a1a1a" }
        ],
        sizes: ["OS"],
        description: "A structured, micro-pebble leather handbag designed with geometric symmetry. Features polished gold-plated hardware, a secure top zipper, and modular adjustable strap.",
        specifications: [
            "100% Full-grain Calf Leather",
            "Suede-lined main compartment",
            "24k gold-plated solid brass hardware",
            "YKK zip closure",
            "Made in Florence, Italy"
        ]
    },
    {
        id: "p8",
        name: "Italian Leather Chelsea Boots",
        price: 345.00,
        oldPrice: null,
        category: "Footwear",
        subCategory: "Season Collections",
        rating: 4.8,
        reviewsCount: 22,
        badge: "",
        badgeType: "",
        images: [
            "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=600",
            "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=600"
        ],
        colors: [
            { name: "Espresso Suede", hex: "#4e3b31" },
            { name: "Noir Smooth", hex: "#111111" }
        ],
        sizes: ["40", "41", "42", "43", "44"],
        description: "A sleek modern take on the heritage Chelsea boots. Features elasticated side gussets, woven pull tabs, and robust Blake stitching. Perfect for formal styling or high-end street fits.",
        specifications: [
            "Premium Suede / Calfskin upper",
            "Breathable cowhide lining",
            "Blake-stitched leather sole with rubber grip insert",
            "Dual density foam orthotic insoles",
            "Made in Portugal"
        ]
    }
];

// Helper functions for accessing database
function getProductById(id) {
    return PRODUCTS.find(p => p.id === id);
}

function getRelatedProducts(category, currentId, count = 4) {
    return PRODUCTS.filter(p => p.category === category && p.id !== currentId).slice(0, count);
}

function filterProducts(category, subCategory, searchStr, minPrice, maxPrice, sortingVal) {
    let filtered = [...PRODUCTS];
    
    if (category && category.toLowerCase() !== 'all') {
        filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    
    if (subCategory && subCategory.toLowerCase() !== 'all') {
        filtered = filtered.filter(p => p.subCategory.toLowerCase() === subCategory.toLowerCase());
    }
    
    if (searchStr) {
        const query = searchStr.toLowerCase().trim();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
    }
    
    if (minPrice !== undefined) {
        filtered = filtered.filter(p => p.price >= minPrice);
    }
    
    if (maxPrice !== undefined) {
        filtered = filtered.filter(p => p.price <= maxPrice);
    }
    
    // Sorting
    if (sortingVal === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortingVal === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortingVal === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else {
        // default / featured
        // Keep order or sort randomly/by id
    }
    
    return filtered;
}

// Generate uniform product card HTML code
function generateProductCardHTML(product) {
    const isSale = product.badgeType === 'sale';
    const oldPriceHTML = isSale || product.oldPrice ? `<span class="product-price old">$${product.oldPrice.toFixed(2)}</span>` : '';
    const priceHTML = `<div class="product-price-row">
        <span class="product-price ${isSale ? 'new' : ''}">$${product.price.toFixed(2)}</span>
        ${oldPriceHTML}
    </div>`;
    
    const badgeHTML = product.badge ? `<div class="product-badge ${product.badgeType}">${product.badge}</div>` : '';
    
    return `
    <div class="product-card reveal" data-product-id="${product.id}">
        <div class="product-image-container">
            ${badgeHTML}
            <a href="product.html?id=${product.id}">
                <img src="${product.images[0]}" alt="${product.name}" class="product-image" loading="lazy">
                <img src="${product.images[1] || product.images[0]}" alt="${product.name} alternate" class="product-image-secondary" loading="lazy">
            </a>
            <div class="product-actions">
                <button class="product-action-btn" onclick="quickAddCart('${product.id}')">Add to Cart</button>
                <button class="product-action-icon-btn" onclick="toggleWishlist('${product.id}')" title="Add to Wishlist">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                </button>
                <button class="product-action-icon-btn" onclick="triggerQuickView('${product.id}')" title="Quick View">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                    </svg>
                </button>
            </div>
        </div>
        <div class="product-info">
            <span class="product-category">${product.category}</span>
            <h4 class="product-title"><a href="product.html?id=${product.id}">${product.name}</a></h4>
            ${priceHTML}
        </div>
    </div>`;
}
