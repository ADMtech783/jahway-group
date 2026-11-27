// ===== JAHWAY GROUP: Contact Page =====
const contactForm = document.getElementById('contactForm');
const contactName = document.getElementById('contactName');
const contactPhone = document.getElementById('contactPhone');
const contactMessage = document.getElementById('contactMessage');
const contactError = document.getElementById('contactError');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  // Check the required fields
  const nameEmpty = contactName.value.trim() === '';
  const messageEmpty = contactMessage.value.trim() === '';
  contactName.classList.toggle('is-invalid', nameEmpty);
  contactMessage.classList.toggle('is-invalid', messageEmpty);

  if (nameEmpty || messageEmpty) {
    contactError.textContent = 'Please enter your name and your message.';
    contactError.hidden = false;
    (nameEmpty ? contactName : contactMessage).focus();
    return;
  }
  contactError.hidden = true;

  // Build the WhatsApp message
  let message = 'Hello JAHWAY GROUP,\n\n';
  message += contactMessage.value.trim() + '\n\n';
  message += 'Name: ' + contactName.value.trim() + '\n';
  if (contactPhone.value.trim()) {
    message += 'Phone: ' + contactPhone.value.trim() + '\n';
  }
  message += '\nSent from the JAHWAY GROUP website.';

  window.open(whatsappLink(message), '_blank', 'noopener');
});

// Remove the red border when the customer starts typing
contactForm.addEventListener('input', function (event) {
  event.target.classList.remove('is-invalid');
});