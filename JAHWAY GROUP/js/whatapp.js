// ===== JAHWAY GROUP: WhatsApp Helpers =====
const WHATSAPP_NUMBER = '233537411739';

// Make a WhatsApp link from a message
function whatsappLink(message) {
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
}

// Build the order message
function buildOrderMessage(order, customerName, customerNote) {
  let message = 'Hello JAHWAY GROUP, I would like to order:\n\n';

  order.forEach(function (item, index) {
    const product = PRODUCTS.find(function (p) {
      return p.id === item.id;
    });
    if (product) {
      message += (index + 1) + '. ' + product.name + ' x ' + item.qty + '\n';
    }
  });

  message += '\n';
  if (customerName) {
    message += 'Name: ' + customerName + '\n';
  }
  if (customerNote) {
    message += 'Note: ' + customerNote + '\n';
  }
  message += '\nSent from the JAHWAY GROUP website.';

  return message;
}