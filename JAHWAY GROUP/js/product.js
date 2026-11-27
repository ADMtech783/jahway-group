// ===== JAHWAY GROUP: Product Data =====
// Edit this file to add, change or remove products.
// Every value marked [PLACEHOLDER] must be replaced with real information from the owner.

const CATEGORIES = {
  'phone-accessories': 'Phone Accessories',
  'door-locks-security': 'Door Locks & Security'
};

const PRODUCTS = [
  {
    id: 'pa-001',
    name: '[PLACEHOLDER: Product name 1]',
    category: 'phone-accessories',
    subcategory: '[PLACEHOLDER: sub-category]',
    description: '[PLACEHOLDER: product description]',
    specifications: ['[PLACEHOLDER: specification]'],
    price: null,                  // use a number when confirmed, or null for "Ask for price"
       images: ['images/products/phone-accessories/phone-accessories-001.jpg'],
    availability: 'Ask for availability',
    featured: true
  },
  {
    id: 'pa-002',
    name: '[PLACEHOLDER: Product name 2]',
    category: 'phone-accessories',
    subcategory: '[PLACEHOLDER: sub-category]',
    description: '[PLACEHOLDER: product description]',
    specifications: ['[PLACEHOLDER: specification]'],
    price: null,
    images: [],
    availability: 'Ask for availability',
    featured: true
  },
  {
    id: 'dl-001',
    name: '[PLACEHOLDER: Product name 3]',
    category: 'door-locks-security',
    subcategory: '[PLACEHOLDER: sub-category]',
    description: '[PLACEHOLDER: product description]',
    specifications: ['[PLACEHOLDER: specification]'],
    price: null,
    images: [],
    availability: 'Ask for availability',
    featured: true
  },
  {
    id: 'dl-002',
    name: '[PLACEHOLDER: Product name 4]',
    category: 'door-locks-security',
    subcategory: '[PLACEHOLDER: sub-category]',
    description: '[PLACEHOLDER: product description]',
    specifications: ['[PLACEHOLDER: specification]'],
    price: null,
    images: [],
    availability: 'Ask for availability',
    featured: true
  }
];

// Helper: show a price, or "Ask for price" when no price is set
function formatPrice(price) {
  if (price === null || price === undefined) {
    return 'Ask for price';
  }
  return 'GH₵ ' + price.toLocaleString();
}