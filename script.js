// ===== Smooth Scroll for Navbar Links =====
document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 70,
        behavior: "smooth"
      });
    }
  });
});

// ===== Search Functionality =====
const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector(".search-form input");
const searchBtn = document.querySelector(".search-form button");

searchForm.addEventListener("submit", e => {
  e.preventDefault();
  const query = searchInput.value.trim();
  if (query) {
    alert(`Searching for: ${query}`);
    // You can replace alert with actual search logic
  } else {
    alert("Please enter something to search.");
  }
});

// ===== Cart Functionality =====
const cartBtn = document.querySelector(".fa-shopping-cart");
cartBtn.addEventListener("click", () => {
  alert("Your cart is empty! Add items to see them here.");
});

// ===== Mobile Menu Toggle =====
const menuBtn = document.querySelector("#menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

// ===== Explore Menu Button =====
const exploreBtn = document.querySelector(".btn");
exploreBtn.addEventListener("click", e => {
  e.preventDefault();
  const menuSection = document.getElementById("menu");
  if (menuSection) {
    window.scrollTo({
      top: menuSection.offsetTop - 70,
      behavior: "smooth"
    });
  }
});
