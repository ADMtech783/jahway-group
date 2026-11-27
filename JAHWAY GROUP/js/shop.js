// ===== JAHWAY GROUP: Shop Page =====
const productGrid = document.getElementById('productGrid');
const emptyState = document.getElementById('emptyState');
const resultsCount = document.getElementById('resultsCount');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const filterChips = document.getElementById('filterChips');

// Current choices of the customer
let activeCategory = 'all';
let searchText = '';
let sortBy = 'newest';

// Build the HTML of one product card
function createProductCard(product) {
  const image = product.images.length > 0
    ? '<img src="' + product.images[0] + '" alt="' + product.name + '" loading="lazy">'
    : '<i class="fa-regular fa-image"></i>';

  return `
    <article class="product-card">
      <a href="product.html?id=${product.id}" class="product-card__image-link">
        <div class="product-card__image">${image}</div>
      </a>
      <div class="product-card__body">
        <span class="product-card__tag">${CATEGORIES[product.category]}</span>
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="product-card__price">${formatPrice(product.price)}</p>
        <button class="btn btn--gold btn--block" data-id="${product.id}">Add to Order</button>
      </div>
    </article>
  `;
}

// Filter, search and sort, then show the products
function renderProducts() {
  let list = PRODUCTS.slice();

  // 1. Category filter
  if (activeCategory !== 'all') {
    list = list.filter(function (p) {
      return p.category === activeCategory;
    });
  }

  // 2. Search (name, description and sub-category)
  if (searchText !== '') {
    list = list.filter(function (p) {
      const text = (p.name + ' ' + p.description + ' ' + p.subcategory).toLowerCase();
      return text.includes(searchText);
    });
  }

  // 3. Sort
  if (sortBy === 'name') {
    list.sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  } else {
    list.reverse(); // newest = the last product added in products.js
  }

  // 4. Show the result
  if (list.length === 0) {
    productGrid.innerHTML = '';
    emptyState.hidden = false;
    resultsCount.textContent = '';
  } else {
    productGrid.innerHTML = list.map(createProductCard).join('');
    emptyState.hidden = true;
    resultsCount.textContent = list.length + (list.length === 1 ? ' product' : ' products');
  }
}

// Set the active filter button
function setActiveChip(category) {
  filterChips.querySelectorAll('.chip').forEach(function (chip) {
    chip.classList.toggle('is-active', chip.dataset.category === category);
  });
}

// Events
searchInput.addEventListener('input', function () {
  searchText = searchInput.value.trim().toLowerCase();
  renderProducts();
});

sortSelect.addEventListener('change', function () {
  sortBy = sortSelect.value;
  renderProducts();
});

filterChips.addEventListener('click', function (event) {
  const chip = event.target.closest('.chip');
  if (!chip) return;
  activeCategory = chip.dataset.category;
  setActiveChip(activeCategory);
  renderProducts();
});

// Read the category from the link (shop.html?category=...)
const params = new URLSearchParams(window.location.search);
const categoryFromLink = params.get('category');
if (categoryFromLink && CATEGORIES[categoryFromLink]) {
  activeCategory = categoryFromLink;
  setActiveChip(activeCategory);
}
// Read the search text from the link (shop.html?search=...)
const searchFromLink = params.get('search');
if (searchFromLink) {
  searchText = searchFromLink.trim().toLowerCase();
  searchInput.value = searchFromLink.trim();
}

// First display
renderProducts();