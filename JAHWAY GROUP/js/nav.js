// ===== JAHWAY GROUP: Navigation =====
const menuToggle = document.getElementById('menuToggle');
const navClose = document.getElementById('navClose');
const nav = document.getElementById('nav');

function openMenu() {
  nav.classList.add('is-open');
}

function closeMenu() {
  nav.classList.remove('is-open');
}

menuToggle.addEventListener('click', openMenu);
navClose.addEventListener('click', closeMenu);

// Close the menu when a link inside it is tapped
nav.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', closeMenu);
});
// ===== Header search bar =====
const searchToggle = document.getElementById('searchToggle');
const headerEl = document.querySelector('.header');

if (searchToggle && headerEl) {
  // Create the search bar
  const searchBar = document.createElement('form');
  searchBar.className = 'header-search';
  searchBar.setAttribute('role', 'search');
  searchBar.innerHTML =
    '<div class="container header-search__inner">' +
      '<input type="search" id="headerSearchInput" placeholder="Search products..." aria-label="Search products">' +
      '<button type="submit" class="btn btn--gold">Search</button>' +
    '</div>';
  headerEl.appendChild(searchBar);

  const headerSearchInput = document.getElementById('headerSearchInput');

  function toggleSearch() {
    const isOpen = searchBar.classList.toggle('is-open');
    if (isOpen) {
      headerSearchInput.focus();
    }
  }

  searchToggle.addEventListener('click', toggleSearch);

  // Go to the shop page with the search text
  searchBar.addEventListener('submit', function (event) {
    event.preventDefault();
    const text = headerSearchInput.value.trim();
    if (text === '') return;
    window.location.href = 'shop.html?search=' + encodeURIComponent(text);
  });

  // Close with the Escape key
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      searchBar.classList.remove('is-open');
    }
  });
}