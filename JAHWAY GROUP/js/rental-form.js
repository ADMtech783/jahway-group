// ===== JAHWAY GROUP: Rental Page =====
const rentalGrid = document.getElementById('rentalGrid');
const rentalForm = document.getElementById('rentalForm');
const equipmentSelect = document.getElementById('rentalEquipment');
const methodSelect = document.getElementById('rentalMethod');
const locationGroup = document.getElementById('locationGroup');
const locationInput = document.getElementById('rentalLocation');
const dateInput = document.getElementById('rentalDate');
const formError = document.getElementById('formError');

// 1. Show the equipment cards
rentalGrid.innerHTML = RENTALS.map(function (item) {
  const image = item.image
    ? '<img src="' + item.image + '" alt="' + item.name + '" loading="lazy">'
    : '<i class="fa-solid ' + item.icon + '"></i>';

  return `
    <article class="rental-card">
      <div class="rental-card__image">${image}</div>
      <div class="rental-card__body">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <a href="#rental-form" class="btn btn--gold btn--block" data-equipment="${item.id}">Request Rental</a>
      </div>
    </article>
  `;
}).join('');

// 2. Fill the equipment dropdown
equipmentSelect.innerHTML = RENTALS.map(function (item) {
  return '<option value="' + item.id + '">' + item.name + '</option>';
}).join('');

// 3. Pre-select the machine when "Request Rental" is tapped
rentalGrid.addEventListener('click', function (event) {
  const button = event.target.closest('[data-equipment]');
  if (!button) return;
  equipmentSelect.value = button.dataset.equipment;
});

// Also support links like rentals.html?equipment=drilling-machine
const params = new URLSearchParams(window.location.search);
const equipmentFromLink = params.get('equipment');
if (equipmentFromLink) {
  equipmentSelect.value = equipmentFromLink;
}

// 4. Show the delivery location only for "Delivery"
function toggleLocation() {
  const isDelivery = methodSelect.value === 'Delivery';
  locationGroup.hidden = !isDelivery;
  if (!isDelivery) {
    locationInput.value = '';
    locationInput.classList.remove('is-invalid');
  }
}
methodSelect.addEventListener('change', toggleLocation);
toggleLocation();

// The start date cannot be in the past
function todayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return now.getFullYear() + '-' + month + '-' + day;
}
dateInput.min = todayString();

// Show a date in a clear format, e.g. 26 November 2026
function formatDate(value) {
  const date = new Date(value + 'T00:00:00');
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

// 5. Check the form
function validateForm() {
  const required = [
    document.getElementById('rentalName'),
    document.getElementById('rentalPhone'),
    dateInput,
    document.getElementById('rentalDays')
  ];
  if (!locationGroup.hidden) {
    required.push(locationInput);
  }

  let firstInvalid = null;
  required.forEach(function (field) {
    const empty = field.value.trim() === '';
    field.classList.toggle('is-invalid', empty);
    if (empty && !firstInvalid) firstInvalid = field;
  });

  const days = parseInt(document.getElementById('rentalDays').value, 10);
  if (!firstInvalid && (isNaN(days) || days < 1)) {
    firstInvalid = document.getElementById('rentalDays');
    firstInvalid.classList.add('is-invalid');
  }

  if (!firstInvalid && dateInput.value < todayString()) {
    firstInvalid = dateInput;
    dateInput.classList.add('is-invalid');
  }

  if (firstInvalid) {
    formError.textContent = 'Please fill in all the required fields correctly.';
    formError.hidden = false;
    firstInvalid.focus();
    return false;
  }

  formError.hidden = true;
  return true;
}

// 6. Build the WhatsApp message and open WhatsApp
rentalForm.addEventListener('submit', function (event) {
  event.preventDefault();
  if (!validateForm()) return;

  const equipment = RENTALS.find(function (item) {
    return item.id === equipmentSelect.value;
  });

  const days = parseInt(document.getElementById('rentalDays').value, 10);
  let method = methodSelect.value;
  if (method === 'Delivery') {
    method += ', ' + locationInput.value.trim();
  }
  const note = document.getElementById('rentalNote').value.trim();

  let message = 'Hello JAHWAY GROUP, I would like to rent equipment:\n\n';
  message += 'Equipment: ' + equipment.name + '\n';
  message += 'Name: ' + document.getElementById('rentalName').value.trim() + '\n';
  message += 'Phone: ' + document.getElementById('rentalPhone').value.trim() + '\n';
  message += 'Start date: ' + formatDate(dateInput.value) + '\n';
  message += 'Duration: ' + days + (days === 1 ? ' day' : ' days') + '\n';
  message += 'Pickup/Delivery: ' + method + '\n';
  if (note) {
    message += 'Note: ' + note + '\n';
  }
  message += '\nSent from the JAHWAY GROUP website.';

  window.open(whatsappLink(message), '_blank', 'noopener');
});

// Remove the red border when the customer starts typing
rentalForm.addEventListener('input', function (event) {
  event.target.classList.remove('is-invalid');
});