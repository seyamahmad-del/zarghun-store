
import { products } from './products.js';

// Get the selected category from the URL
const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get('category');

const collectionTitle = document.querySelector('#collection-title');
const collectionDescription = document.querySelector('#collection-description');
const productGrid = document.querySelector('#collection-product-grid');
const productCount = document.querySelector('#product-count');
const searchInput = document.querySelector('#collection-search');
const sortSelect = document.querySelector('#collection-sort');
// Product details popup elements
const productDialog = document.querySelector('#product-dialog');
const dialogClose = document.querySelector('#dialog-close');
const productDetailContent = document.querySelector('#product-detail-content');

const WHATSAPP_NUMBER = '923485000877';

const collectionInfo = {
  'Peshawari Chappals': 'Explore our traditional Peshawari chappals.',
  'Traditional Shawls': 'Discover our traditional shawl collection.',
  'Premium Shoes': 'Explore our premium traditional footwear.',
  'Traditional Mufflers': 'Discover our classic traditional mufflers.'
};

// Display collection heading
if (collectionInfo[selectedCategory]) {
  collectionTitle.textContent = selectedCategory;
  collectionDescription.textContent = collectionInfo[selectedCategory];
} else {
  collectionTitle.textContent = 'Collection Not Found';
  collectionDescription.textContent = 'Please return home and select a collection.';
}

// Create WhatsApp enquiry link
function createWhatsAppLink(product) {
  const message = `Hello Zarghun!

I am interested in:
Product: ${product.name}
Price: PKR ${product.price}

Please share more details.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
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

      ${
        product.stockStatus === 'Out of Stock'
          ? `<button class="whatsapp-order-btn out-of-stock-btn" disabled>
               Currently Unavailable
             </button>`
          : `<a href="#" class="whatsapp-order-btn" id="detail-whatsapp"
               target="_blank" rel="noopener noreferrer">
               Enquire on WhatsApp ↗
             </a>`
      }
    </div>
  `;

  if (product.stockStatus !== 'Out of Stock') {
    const sizeSelect = document.querySelector('#product-size');
    const colorSelect = document.querySelector('#product-color');
    const whatsappButton = document.querySelector('#detail-whatsapp');

    function updateWhatsAppLink() {
      const message = `Hello Zarghun!

Product: ${product.name}
Price: PKR ${product.price}
Size: ${sizeSelect.value}
Color: ${colorSelect.value}

Please confirm availability.`;

      whatsappButton.href =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    }

    sizeSelect.addEventListener('change', updateWhatsAppLink);
    colorSelect.addEventListener('change', updateWhatsAppLink);
    updateWhatsAppLink();
  }

  productDialog.showModal();
}

// Display products
function displayCollection(searchTerm = '') {
  let filteredProducts = products.filter(product =>
    product.category === selectedCategory &&
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort products
  if (sortSelect.value === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortSelect.value === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sortSelect.value === 'name') {
    filteredProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }
  productCount.textContent =
  `Showing ${filteredProducts.length} ${filteredProducts.length === 1 ? 'product' : 'products'}`;

  // Display product cards
  productGrid.innerHTML = filteredProducts.length
    ? filteredProducts.map(product => `
        <article class="product-card">
          <div class="product-image">
            <img
              src="${product.image}"
              alt="${product.name}"
              loading="lazy"
            >
          </div>

          <div class="product-info">
            <span class="stock-badge ${product.stockStatus.toLowerCase().replaceAll(' ', '-')}">
              ${product.stockStatus}
            </span>

            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p class="product-price">PKR ${product.price}</p>

            <button class="view-details-btn" data-product-id="${product.id}">
              View Details
            </button>

            ${
              product.stockStatus === 'Out of Stock'
                ? `<button class="whatsapp-order-btn out-of-stock-btn" disabled>
                     Currently Unavailable
                   </button>`
                : `<a class="whatsapp-order-btn"
                     href="${createWhatsAppLink(product)}"
                     target="_blank"
                     rel="noopener noreferrer">
                     Enquire on WhatsApp ↗
                   </a>`
            }
          </div>
        </article>
      `).join('')
    : '<p class="no-products">No products found in this collection.</p>';
}

// Search products
searchInput.addEventListener('input', () => {
  displayCollection(searchInput.value);
});

// Sort products
sortSelect.addEventListener('change', () => {
  displayCollection(searchInput.value);
});

// View product details
productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.view-details-btn');

  if (!button) return;

  const productId = Number(button.dataset.productId);
  const product = products.find(item => item.id === productId);

  if (product) {
    openProductDetails(product);
  }
});

// Close product details popup
dialogClose.addEventListener('click', () => {
  productDialog.close();
});

// Close popup when clicking outside
productDialog.addEventListener('click', (event) => {
  if (event.target === productDialog) {
    productDialog.close();
  }
});

// Initial display
displayCollection();
// DARK / LIGHT MODE
const themeToggle = document.querySelector('#theme-toggle');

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