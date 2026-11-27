// ===== JAHWAY GROUP: Order List Page =====
const orderLayout = document.getElementById('orderLayout');
const orderItems = document.getElementById('orderItems');
const orderEmpty = document.getElementById('orderEmpty');
const orderTotal = document.getElementById('orderTotal');
const customerName = document.getElementById('customerName');
const customerNote = document.getElementById('customerNote');
const sendOrderBtn = document.getElementById('sendOrderBtn');
const clearOrderBtn = document.getElementById('clearOrderBtn');

// Only keep items whose product still exists in products.js
function getValidOrder() {
  return getOrder().filter(function (item) {
    return PRODUCTS.some(function (p) {
      return p.id === item.id;
    });
  });
}

// Build one row
function createOrderRow(item) {
  const product = PRODUCTS.find(function (p) {
    return p.id === item.id;
  });

  const image = product.images.length > 0
    ? '<img src="' + product.images[0] + '" alt="' + product.name + '">'
    : '<i class="fa-regular fa-image"></i>';

  return `
    <div class="order-row" data-id="${product.id}">
      <a href="product.html?id=${product.id}" class="order-row__image">${image}</a>
      <div class="order-row__info">
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="order-row__meta">${CATEGORIES[product.category]} | ${formatPrice(product.price)}</p>
        <div class="quantity__controls">
          <button type="button" data-action="minus" aria-label="Decrease quantity">-</button>
          <input type="number" value="${item.qty}" min="1" max="99" data-action="input" aria-label="Quantity">
          <button type="button" data-action="plus" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button type="button" class="order-row__remove" data-action="remove" aria-label="Remove ${product.name}">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    </div>
  `;
}

// Update the WhatsApp link with the latest order, name and note
function updateSendLink() {
  const order = getValidOrder();
  const message = buildOrderMessage(order, customerName.value.trim(), customerNote.value.trim());
  sendOrderBtn.href = whatsappLink(message);
}

// Show the whole page
function renderOrderPage() {
  const order = getValidOrder();

  if (order.length === 0) {
    orderLayout.hidden = true;
    orderEmpty.hidden = false;
    return;
  }

  orderLayout.hidden = false;
  orderEmpty.hidden = true;
  orderItems.innerHTML = order.map(createOrderRow).join('');

  const totalQty = order.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
  orderTotal.textContent = order.length + (order.length === 1 ? ' product' : ' products') +
    ' | ' + totalQty + (totalQty === 1 ? ' item' : ' items') + ' in total';

  updateSendLink();
}

// Clicks inside the item list (minus, plus, remove)
orderItems.addEventListener('click', function (event) {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const row = button.closest('.order-row');
  const id = row.dataset.id;
  const current = getOrder().find(function (item) {
    return item.id === id;
  });
  if (!current) return;

  if (button.dataset.action === 'minus') {
    setOrderQty(id, current.qty - 1);
  } else if (button.dataset.action === 'plus') {
    setOrderQty(id, current.qty + 1);
  } else if (button.dataset.action === 'remove') {
    removeFromOrder(id);
  }
  renderOrderPage();
});

// Typing a quantity in the box
orderItems.addEventListener('change', function (event) {
  if (event.target.dataset.action !== 'input') return;
  const id = event.target.closest('.order-row').dataset.id;
  const qty = parseInt(event.target.value, 10);
  setOrderQty(id, isNaN(qty) ? 1 : qty);
  renderOrderPage();
});

// Name and note: update the link while typing
customerName.addEventListener('input', updateSendLink);
customerNote.addEventListener('input', updateSendLink);

// Clear the whole list
clearOrderBtn.addEventListener('click', function () {
  if (confirm('Remove all items from your order list?')) {
    clearOrder();
    renderOrderPage();
  }
});

renderOrderPage();