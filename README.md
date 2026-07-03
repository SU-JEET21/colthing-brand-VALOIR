# VALOIR - Premium Luxury Fashion Brand Website

VALOIR is a premium, slow-fashion luxury brand website featuring minimal structural silhouettes, neutral color coordinates, and European tailoring workshop representations.

This codebase is production-ready, fully responsive across all device sizes (1920px desktop down to small phones), and functions entirely client-side using `localStorage` for database persistence.

---

## Project Structure

```
clothing-brand/
│
├── index.html         # Luxury home page with slider, collections, and newsletters
├── about.html         # Editorial brand values, interactive timeline, and stats counters
├── shop.html          # Dynamic filtering (categories, subcategories, price, colors, sort)
├── product.html       # Zoom-in gallery, picker selectors, specifications, and related items
├── collection.html    # Season concepts and lookbooks showcase
├── cart.html          # Dedicated shopping cart with coupons and shipping calculations
├── wishlist.html      # Saved user selections with move to cart controls
├── checkout.html      # Secure billing, shipping, credit card checks, and order confirmation
├── contact.html       # FAQs Accordions, contact form validations, and showroom maps
│
├── css/
│   ├── style.css      # Core design tokens, global resets, headers, footers, and cards
│   ├── responsive.css # Comprehensive media queries for tablet and mobile viewports
│   └── animations.css # Smooth scroll reveals, transitions, drawer sliders, and loading spinners
│
└── js/
    ├── products.js    # Curated product catalog dataset and retrieval filters
    ├── main.js        # Global sticky headers, Hamburger menu togglers, search popup, chat concierges
    ├── cart.js        # LocalStorage-based cart drawer and cart page interactions
    ├── wishlist.js    # LocalStorage-based wishlist count badges and toggles
    └── checkout.js    # Billing validations and thank-you confirmation overlay triggers
```

---

## Technical Features

1. **Working Cart & Wishlist System**:
   - Persisted states across page reloads via `localStorage`.
   - Side drawer cart panel accessible from all pages.
   - Dedicated cart editing table, applying `VALOIR20` coupon codes for immediate 20% discounts and computing shipping cost reductions above $250.
2. **Dynamic Shop Filters & Search**:
   - Instantly filters listings by category, collections subcategory, keyword text searches, min-max price ranges, and color codes.
   - Re-sorts selections by price or star ratings on-demand.
3. **Interactive Timeline & Counters**:
   - Timelines on `about.html` toggle year descriptions dynamically.
   - Numbers count upwards when scrolled into view.
4. **Interactive Support Chat**:
   - Floating chat window simulation provides real-time automated help advice on orders and fabrics.
5. **Interactive Gallery Zoom**:
   - Zoom-in lens on `product.html` follows pointer positions over product photographs for high-detail closeups.

---

## Local Development & Setup

No installation or dev servers are required. Simply:
1. Open the project root folder.
2. Double-click `index.html` to run in any browser.

Alternatively, you can serve the directory using a simple server:
```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx http-server .
```
Open `http://localhost:8000` to preview.

---

## Accessibility & SEO compliance

- Includes meta descriptions, Open Graph parameters, semantic tags (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`), structured heading flows (`<h1>` to `<h4>`), explicit alt labels on elements, and button keyboard navigation focus support.
