// ===== JAHWAY GROUP: Order List =====
const ORDER_KEY = 'jahwayOrder';

// Read the saved order (a list of { id, qty })
function getOrder() {
  try {
    const saved = localStorage.getItem(ORDER_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}

// Save the order
function saveOrder(order) {
  try {
    localStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch (error) {
    // Storage may be blocked. The site still works, but the order is not saved.
  }
  updateOrderCount();
}

// Add a product (or add more of the same product)
function addToOrder(id, qty) {
  const order = getOrder();
  const existing = order.find(function (item) {
    return item.id === id;
  });

  if (existing) {
    existing.qty = Math.min(99, existing.qty + qty);
  } else {
    order.push({ id: id, qty: qty });
  }

  saveOrder(order);
  showToast('Added to your order list');
}

// Change the quantity of one item
function setOrderQty(id, qty) {
  const order = getOrder();
  const item = order.find(function (i) {
    return i.id === id;
  });
  if (item) {
    item.qty = Math.max(1, Math.min(99, qty));
    saveOrder(order);
  }
}

// Remove one item
function removeFromOrder(id) {
  const order = getOrder().filter(function (item) {
    return item.id !== id;
  });
  saveOrder(order);
}

// Empty the whole order
function clearOrder() {
  saveOrder([]);
}

// Update the number on the cart icon (total quantity)
function updateOrderCount() {
  const countEl = document.getElementById('orderCount');
  if (!countEl) return;
  const total = getOrder().reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
  countEl.textContent = total;
  countEl.style.display = total > 0 ? 'block' : 'none';
}

// Small message at the bottom of the screen
let toastTimer;
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove('is-visible');
  }, 2000);
}

// Listen for clicks on every "Add to Order" button
document.addEventListener('click', function (event) {
  // Product cards (shop page): buttons with data-id
  const cardButton = event.target.closest('.product-card button[data-id]');
  if (cardButton) {
    addToOrder(cardButton.dataset.id, 1);
    return;
  }

  // Product detail page: the big Add to Order button
  const detailButton = event.target.closest('#addToOrderBtn');
  if (detailButton) {
    const id = new URLSearchParams(window.location.search).get('id');
    const qtyInput = document.getElementById('quantityInput');
    const qty = qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1;
    if (id) {
      addToOrder(id, Math.max(1, Math.min(99, qty)));
    }
  }
});

// Show the correct number when any page opens
updateOrderCount();