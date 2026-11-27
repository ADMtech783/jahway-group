// ===== JAHWAY GROUP: Homepage =====
const featuredGrid = document.getElementById('featuredGrid');

// Take up to 8 products marked featured: true in products.js
const featured = PRODUCTS.filter(function (product) {
  return product.featured;
}).slice(0, 8);

if (featured.length === 0) {
  // No featured products: hide the whole section
  featuredGrid.closest('section').hidden = true;
} else {
  featuredGrid.innerHTML = featured.map(function (product) {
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
  }).join('');
}