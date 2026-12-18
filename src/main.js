
import './style.css';
import { products as storeProducts } from './products.js';

const WHATSAPP_NUMBER = '923485000877';

// Main website layout
document.querySelector('#app').innerHTML = `
  <div class="announcement-bar">
    <p>
      <span>✦</span>
      COMPLIMENTARY STANDARD DELIVERY ACROSS PAKISTAN
      <span>✦</span>
    </p>
  </div>
  
  <header class="header">
    <a href="#home" class="brand">
   
  <img
    src="/images/zarghun-logo.webp"
    alt="Zarghun by Maikayeel"
    class="brand-logo"
  />
</a>


<button
  class="menu-toggle"
  id="menu-toggle"
  aria-label="Open navigation menu"
  aria-expanded="false"
  aria-controls="main-navigation"
>
  ☰
</button>

<nav class="navigation" id="main-navigation">
  <a href="#home">Home</a>
  <a href="#collections">Collections</a>
  <a href="#about">Our Story</a>
  <a href="#contact">Contact</a>
</nav>


    <a class="header-button" href="#collections">Explore Store ↗</a>
    <button class="cart-toggle" id="cart-toggle">
  🛒 Cart
  <span class="cart-count" id="cart-count">0</span>
</button>
    <button
  class="theme-toggle"
  id="theme-toggle"
  aria-label="Switch to light mode"
  title="Switch theme"
>
  ☀️
</button>
  </header>
  <!-- SHOPPING CART PANEL -->
<section class="cart-panel" id="cart-panel" hidden>
  <div class="cart-header">
    <h2>Your Shopping Cart</h2>
    <button id="close-cart" class="close-cart" aria-label="Close cart">
      &times;
    </button>
  </div>

  <div id="cart-items" class="cart-items">
    <p>Your cart is empty.</p>
  </div>

  <div class="cart-footer">
    <p>
      Total:
      <strong id="cart-total">PKR 0</strong>
    </p>

    <button id="checkout-whatsapp" class="whatsapp-order-btn" disabled>
      Order on WhatsApp ↗
    </button>
  </div>
</section>
 <section class="hero" id="home">
  <div class="hero-content">
    <p class="eyebrow">TRADITIONAL PAKISTANI FASHION</p>

    <h1>
      Tradition,<br>
      <span>Reimagined.</span>
    </h1>

    <p class="hero-description">
      Discover timeless Peshawari fashion,
      traditional craftsmanship and elegance
      with Zarghun by Maikayeel.
    </p>

    <div class="hero-actions">
      <a href="#collections" class="primary-button">
        Explore Collection ↗
      </a>

      <a href="#about" class="secondary-button">
        Discover Our Story
      </a>
    </div>

    <div class="hero-note">
      <span class="gold-dot"></span>
      DELIVERY AVAILABLE ACROSS PAKISTAN
    </div>
  </div>

  <div class="hero-image-wrapper">
    <img
      src="/images/zarghun-model.jpg"
      alt="Zarghun traditional fashion model"
      class="hero-model-image"
    />

    <div class="hero-image-caption">
      <span>THE ZARGHUN COLLECTION</span>
      <span>TRADITION · ELEGANCE</span>
    </div>
  </div>
</section>


<section class="trust-section" id="benefits">
  <div class="trust-heading">
    <p class="eyebrow">SHOP WITH CONFIDENCE</p>
    <h2>The Zarghun Promise</h2>
    <p>A traditional shopping experience, delivered to your doorstep.</p>
  </div>

  <div class="trust-grid">
    <div class="trust-card">
      <span class="trust-icon">🚚</span>
      <h3>Delivery Across Pakistan</h3>
      <p>We deliver your favourite products nationwide.</p>
    </div>

    <div class="trust-card">
      <span class="trust-icon">🎁</span>
      <h3>Free Standard Delivery</h3>
      <p>Enjoy free standard delivery across Pakistan.</p>
    </div>

    <div class="trust-card">
      <span class="trust-icon">💬</span>
      <h3>Easy WhatsApp Ordering</h3>
      <p>Contact us directly to place your order.</p>
    </div>

    <div class="trust-card">
      <span class="trust-icon">🤝</span>
      <h3>Customer Support</h3>
      <p>We're here to help with your product questions.</p>
    </div>
  </div>
</section>


    <section class="collections" id="collections">
      <div class="section-heading">
        <div>
          <p class="eyebrow">EXPLORE ZARGHUN</p>
          <h2>Our Collections</h2>
        </div>

        <p>Discover products inspired by our heritage.</p>
      </div>

<div class="shop-collections">
  <p class="eyebrow">EXPLORE ZARGHUN</p>
  <h2>Shop by Collection</h2>
  <p class="collection-intro">
    Discover traditional style for every occasion.
  </p>

  <div class="collection-cards">

    <a href="/collection.html?category=Peshawari%20Chappals" class="collection-card">
      <div class="collection-card-content">
        <h3>Peshawari Chappals</h3>
        <span>Explore Collection ↗</span>
      </div>
    </a>

    <a href="/collection.html?category=Traditional%20Shawls" class="collection-card">
      <div class="collection-card-content">
        <h3>Traditional Shawls</h3>
        <span>Explore Collection ↗</span>
      </div>
    </a>

    <a href="/collection.html?category=Premium%20Shoes" class="collection-card">
      <div class="collection-card-content">
        <h3>Premium Shoes</h3>
        <span>Explore Collection ↗</span>
      </div>
    </a>

    <a href="/collection.html?category=Traditional%20Mufflers" class="collection-card">
      <div class="collection-card-content">
        <h3>Traditional Mufflers</h3>
        <span>Explore Collection ↗</span>
      </div>
    </a>

    </div>  <!-- collection-cards -->
</div>    <!-- shop-collections -->



      <div class="catalogue-controls">
        <input
          type="search"
          id="product-search"
          placeholder="Search products..."
        />

        <div class="category-filters" id="category-filters">
          <button class="filter-btn active" data-category="All">All</button>
          <button class="filter-btn" data-category="Peshawari Chappals">Chappals</button>
          <button class="filter-btn" data-category="Traditional Shawls">Shawls</button>
          <button class="filter-btn" data-category="Premium Shoes">Shoes</button>
          <button class="filter-btn" data-category="Traditional Mufflers">Mufflers</button>
        </div>
      </div>

      <div class="product-grid"></div>
    </section>

    <section class="about" id="about">
      <p class="eyebrow">OUR IDENTITY</p>
      <h2>Rooted in Tradition.<br><span>Designed for Today.</span></h2>

      <p>
        Zarghun brings traditional Peshawari fashion
        closer to customers across Pakistan.
      </p>
    </section>

    <section class="contact" id="contact">
      <p class="eyebrow">LET'S CONNECT</p>
      <h2>Find Your Traditional Style.</h2>
      <p>Contact our team to explore products and place your order.</p>

      <a
        class="primary-button"
        href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Zarghun! I would like to explore your collection.')}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Order on WhatsApp ↗
      </a>
    </section>
  </main>

 
<footer class="footer" id="footer">

  <div class="footer-container">

    <!-- Brand information -->
    <div class="footer-brand">
      <a href="#home" class="brand">
        <img
          src="/images/zarghun-logo.webp"
          alt="Zarghun by Maikayeel"
          class="brand-logo"
        />
      </a>

      <p>
        Bringing traditional Peshawari fashion
        closer to customers across Pakistan.
      </p>

      <a
        href="https://www.tiktok.com/@zarghunbrand"
        target="_blank"
        rel="noopener noreferrer"
        class="social-link"
      >
        TikTok ↗
      </a>
    </div>

    <!-- Quick navigation -->
    <div class="footer-links">
      <h3>Quick Links</h3>
      <a href="#home">Home</a>
      <a href="#collections">Collections</a>
      <a href="#about">Our Story</a>
      <a href="#contact">Contact Us</a>
    </div>

    <!-- Customer support -->
    <div class="footer-support">
      <h3>Customer Support</h3>

      <p>Need help with your order?</p>

      <a
        href="https://wa.me/${WHATSAPP_NUMBER}"
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp Support ↗
      </a>

      <p>Delivery available across Pakistan.</p>
    </div>

  </div>

  <div class="footer-bottom">
    <p>
      © ${new Date().getFullYear()} Zarghun by Maikayeel.
      All rights reserved.
    </p>
    <p>Tradition · Craft · Elegance</p>
  </div>

</footer>


  <!-- Product details dialog -->
  <dialog class="product-dialog" id="product-dialog">
    <button class="dialog-close" id="dialog-close" aria-label="Close">
      &times;
    </button>

    <div id="product-detail-content"></div>
  </dialog>
`;

let selectedCategory = 'All';

// Select website elements
const productGrid = document.querySelector('.product-grid');
const searchInput = document.querySelector('#product-search');
const filterButtons = document.querySelectorAll('.filter-btn');

const productDialog = document.querySelector('#product-dialog');
const productDetailContent = document.querySelector('#product-detail-content');
const closeDialog = document.querySelector('#dialog-close');

// Generate WhatsApp enquiry link
function createWhatsAppLink(product) {
  const message = `
Hello Zarghun!

I am interested in this product:

Product: ${product.name}
Price: PKR ${product.price}
Category: ${product.category}

Please share more details about availability, sizes and colors.

Thank you!
  `.trim();

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Display product cards
function displayProducts() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredProducts = storeProducts.filter(product => {
    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = filteredProducts.length
    ? filteredProducts.map(product => `
        <article class="product-card">
          <div class="product-image">
            <img
              src="${product.image}"
              alt="${product.name}"
              loading="lazy"
            />
          </div>

          
<div class="product-info">
  <span class="stock-badge ${product.stockStatus.toLowerCase().replaceAll(' ', '-')}">
    ${product.stockStatus}
  </span>

  <h3>${product.name}</h3>

            <p>${product.description}</p>
            <p class="product-price">PKR ${product.price}</p>
            <button
  class="add-to-cart-btn"
  data-product-id="${product.id}"
  ${product.stockStatus === 'Out of Stock' ? 'disabled' : ''}
>
  + Add to Cart
</button>

           
${product.stockStatus === 'Out of Stock'
  ? `
    <button class="whatsapp-order-btn out-of-stock-btn" disabled>
      Currently Unavailable
    </button>
  `
  : `
    <a
      class="whatsapp-order-btn"
      href="${createWhatsAppLink(product)}"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire about ${product.name} on WhatsApp"
    >
      <span>Enquire on WhatsApp</span>
      <span>↗</span>
    </a>
  `
}


            <button
              class="view-details-btn"
              data-product-id="${product.id}"
            >
              View Product Details
            </button>
          </div>
        </article>
      `).join('')
    : '<p class="no-products">No products found.</p>';
}

// Search products
searchInput.addEventListener('input', displayProducts);

// Filter products by category
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    selectedCategory = button.dataset.category;

    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    displayProducts();
  });
});

// Open product details
function openProductDetails(product) {
  productDetailContent.innerHTML = `
    <div class="product-detail-content">

      <img
        class="product-detail-image"
        src="${product.image}"
        alt="${product.name}"
      />

      <h2>${product.name}</h2>

      <p class="product-price">PKR ${product.price}</p>

      <p>${product.description}</p>

      <label for="product-size">Select Size</label>

      <select id="product-size">
        ${product.sizes.map(size => `
          <option value="${size}">${size}</option>
        `).join('')}
      </select>

      <label for="product-color">Select Color</label>

      <select id="product-color">
        ${product.colors.map(color => `
          <option value="${color}">${color}</option>
        `).join('')}
      </select>

     
${product.stockStatus === 'Out of Stock'
  ? `
    <button class="whatsapp-order-btn out-of-stock-btn" disabled>
      Currently Unavailable
    </button>
  `
  : `
  <button
  type="button"
  class="add-to-cart-btn"
  id="detail-add-to-cart"
>
  + Add to Cart
</button>

<a
  href="#"
  class="whatsapp-order-btn"
  id="detail-whatsapp"
  target="_blank"
  rel="noopener noreferrer"
>
  <span>Enquire on WhatsApp</span>
   <span>↗</span>
</a>
  `
}


    </div>
  `;


if (product.stockStatus !== 'Out of Stock') {
  const sizeSelect = document.querySelector('#product-size');
  const colorSelect = document.querySelector('#product-color');
  const whatsappButton = document.querySelector('#detail-whatsapp');
  const addToCartButton = document.querySelector('#detail-add-to-cart');

addToCartButton.addEventListener('click', () => {
  const selectedSize = sizeSelect.value;
  const selectedColor = colorSelect.value;

  const existingItem = cart.find(item =>
    item.productId === product.id &&
    item.size === selectedSize &&
    item.color === selectedColor
  );

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      productId: product.id,
      size: selectedSize,
      color: selectedColor,
      quantity: 1
    });
  }

  renderCart();

  productDialog.close();

  cartPanel.hidden = false;
});

  function updateWhatsAppLink() {
    const message = `
Hello Zarghun!

I am interested in:

Product: ${product.name}
Price: PKR ${product.price}
Size: ${sizeSelect.value}
Color: ${colorSelect.value}

Please confirm availability.

Thank you!
    `.trim();

    whatsappButton.href =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  sizeSelect.addEventListener('change', updateWhatsAppLink);
 colorSelect.addEventListener('change', updateWhatsAppLink);

  updateWhatsAppLink();
}

productDialog.showModal();

}


// Handle View Product Details button clicks

productGrid.addEventListener('click', event => {
  const button = event.target.closest('.view-details-btn');

  if (!button) return;

  const product = storeProducts.find(
    item => item.id === Number(button.dataset.productId)
  );

  if (product) {
    openProductDetails(product);
  }
});

// Close product details
closeDialog.addEventListener('click', () => {
  productDialog.close();
});

// Close dialog when clicking outside it
productDialog.addEventListener('click', event => {
  if (event.target === productDialog) {
    productDialog.close();
  }
});

// Mobile navigation functionality
const menuToggle = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#main-navigation');

menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('menu-open');

  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Close navigation menu' : 'Open navigation menu'
  );

  menuToggle.textContent = isOpen ? '✕' : '☰';
});

// Close menu after selecting a navigation link
navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('menu-open');
    menuToggle.textContent = '☰';
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  });
});


// Initial product rendering
displayProducts();
// DARK / LIGHT MODE
const themeToggle = document.querySelector('#theme-toggle');
// SHOPPING CART ELEMENTS
const cartToggle = document.querySelector('#cart-toggle');
const cartCount = document.querySelector('#cart-count');
const cartPanel = document.querySelector('#cart-panel');
const closeCart = document.querySelector('#close-cart');
const cartItems = document.querySelector('#cart-items');
const cartTotal = document.querySelector('#cart-total');
const checkoutWhatsApp = document.querySelector('#checkout-whatsapp');

// Load saved cart
let cart = JSON.parse(localStorage.getItem('zarghun-cart')) || [];

// DISPLAY SHOPPING CART
function renderCart() {
  cartItems.innerHTML = '';

  if (cart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty.</p>';
  }

  let total = 0;
  let itemCount = 0;

  cart.forEach(item => {
    const product = storeProducts.find(
      product => product.id === item.productId
    );

    if (!product) return;

    const itemTotal = product.price * item.quantity;

    total += itemTotal;
    itemCount += item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <h3>${product.name}</h3>
        <p>Size: ${item.size || 'Not selected'}</p>
        <p>Color: ${item.color || 'Not selected'}</p>
        <p>PKR ${product.price} × ${item.quantity}</p>
        <strong>PKR ${itemTotal}</strong>

        <div class="cart-quantity">
          <button data-action="decrease" data-id="${product.id}">−</button>
          <span>${item.quantity}</span>
          <button data-action="increase" data-id="${product.id}">+</button>
          <button data-action="remove" data-id="${product.id}">
            Remove
          </button>
        </div>
      </div>
    `;
  });

  cartCount.textContent = itemCount;
  cartTotal.textContent = `PKR ${total}`;

  localStorage.setItem('zarghun-cart', JSON.stringify(cart));

  checkoutWhatsApp.disabled = cart.length === 0;
}

// ADD PRODUCTS TO CART
productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.add-to-cart-btn');

  if (!button) return;

  const productId = Number(button.dataset.productId);

  const existingItem = cart.find(
    item => item.productId === productId
  );

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      productId: productId,
      quantity: 1
    });
  }

  renderCart();

  button.textContent = '✓ Added to Cart';

  setTimeout(() => {
    button.textContent = '+ Add to Cart';
  }, 1200);
});

// CART QUANTITY CONTROLS
cartItems.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');

  if (!button) return;

  const productId = Number(button.dataset.id);
  const action = button.dataset.action;

  const item = cart.find(item => item.productId === productId);

  if (!item) return;

  if (action === 'increase') {
    item.quantity++;
  }

  if (action === 'decrease') {
    item.quantity--;

    if (item.quantity <= 0) {
      cart = cart.filter(item => item.productId !== productId);
    }
  }

  if (action === 'remove') {
    cart = cart.filter(item => item.productId !== productId);
  }

  renderCart();
});

// OPEN CART
cartToggle.addEventListener('click', () => {
  cartPanel.hidden = false;
});

// CLOSE CART
closeCart.addEventListener('click', () => {
  cartPanel.hidden = true;
});

// CLOSE CART WHEN CLICKING OUTSIDE
document.addEventListener('click', (event) => {
  if (
    !cartPanel.contains(event.target) &&
    !cartToggle.contains(event.target) &&
    !cartPanel.hidden
  ) {
    cartPanel.hidden = true;
  }
});

// INITIALIZE CART
renderCart();
// WHATSAPP CHECKOUT
checkoutWhatsApp.addEventListener('click', () => {
  if (cart.length === 0) return;

  let message = `Hello Zarghun!

I would like to place an order:

`;

  let total = 0;

  cart.forEach(item => {
    const product = storeProducts.find(
      product => product.id === item.productId
    );

    if (!product) return;

    const itemTotal = product.price * item.quantity;
    total += itemTotal;

   message += `${product.name}
Size: ${item.size || 'Not selected'}
Color: ${item.color || 'Not selected'}
Quantity: ${item.quantity}
Price: PKR ${itemTotal}

`;
  });

  message += `Total: PKR ${total}

Please confirm my order.`;

  const whatsappURL =
    `https://wa.me/923485000877?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, '_blank');
});

// Load saved theme
const savedTheme = localStorage.getItem('zarghun-theme');

if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
}

themeToggle.textContent =
  document.body.classList.contains('light-mode') ? '🌙' : '☀️';

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');

  const isLightMode = document.body.classList.contains('light-mode');

  localStorage.setItem('zarghun-theme', isLightMode ? 'light' : 'dark');

  themeToggle.textContent = isLightMode ? '🌙' : '☀️';

  themeToggle.setAttribute(
    'aria-label',
    isLightMode ? 'Switch to dark mode' : 'Switch to light mode'
  );
});
