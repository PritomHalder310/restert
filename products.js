document.addEventListener("DOMContentLoaded", function () {

  const container = document.getElementById("product-container");
  const buttons = document.querySelectorAll(".filter-btn");
  const loader = document.getElementById("loader");

  const cartBtn = document.getElementById("cart-btn");
  const cartModal = document.getElementById("cart-modal");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const cartCount = document.getElementById("cart-count");

  let allProducts = [];
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  updateCartUI();

  // Open cart modal
  cartBtn.addEventListener("click", () => {
    cartModal.showModal();
  });

  // Fetch products
  loader.style.display = "flex";

  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
      allProducts = data;
      displayProducts(allProducts);
      loader.style.display = "none";
    })
    .catch(error => {
      loader.style.display = "none";
      container.innerHTML = "<p class='text-red-500'>Failed to load products</p>";
    });

  function displayProducts(products) {
    container.innerHTML = "";

    products.forEach(product => {

      const div = document.createElement("div");
      div.className = "bg-white rounded-xl p-4 shadow hover:shadow-lg transition";

      div.innerHTML = `
        <div class="h-60 flex items-center justify-center bg-gray-100 rounded-lg">
          <img src="${product.image}" class="h-52 object-contain">
        </div>

        <div class="mt-4">

          <div class="flex justify-between items-center text-sm mb-2">
            <span class="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs capitalize">
              ${product.category}
            </span>

            <span class="text-yellow-500 text-xs flex items-center gap-1">
              <i class="fa-solid fa-star"></i>
              ${product.rating.rate} (${product.rating.count})
            </span>
          </div>

          <h3 class="font-semibold text-gray-800 text-sm h-12 overflow-hidden">
            ${product.title}
          </h3>

          <p class="text-gray-700 font-bold mt-2">
            $${product.price}
          </p>

         <div class="flex gap-3 mt-4">

  <button class="details-btn flex-1 border border-gray-300 py-2 rounded-lg text-sm hover:bg-gray-100 transition">
    <i class="fa-regular fa-eye mr-1"></i> Details
  </button>

  <button class="add-btn flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm hover:bg-blue-700 transition">
    <i class="fa-solid fa-cart-plus mr-1"></i> Add
  </button>

</div>

        </div>
      `;

      // Add to cart
      div.querySelector(".add-btn").addEventListener("click", () => {
        addToCart(product);
      });

      div.querySelector(".details-btn").addEventListener("click", () => {
  alert(
    "Title: " + product.title +
    "\n\nPrice: $" + product.price +
    "\n\nCategory: " + product.category +
    "\n\nDescription: " + product.description
  );
});

      container.appendChild(div);
    });
  }

  function addToCart(product) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
  }

  function updateCartUI() {

    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {

      total += item.price;

      const div = document.createElement("div");
      div.className = "flex justify-between items-center border-b pb-2";

      div.innerHTML = `
        <div>
          <p class="text-sm font-semibold">${item.title}</p>
          <p class="text-xs text-gray-500">$${item.price}</p>
        </div>

        <button class="remove-btn text-red-500 text-sm">Remove</button>
      `;

      div.querySelector(".remove-btn").addEventListener("click", () => {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartUI();
      });

      cartItemsContainer.appendChild(div);
    });

    cartTotal.textContent = "$" + total.toFixed(2);
    cartCount.textContent = cart.length;
  }

  // Category Filter
  buttons.forEach(button => {

    button.addEventListener("click", () => {

      buttons.forEach(btn => {
        btn.classList.remove("bg-blue-600", "text-white");
        btn.classList.add("bg-gray-200");
      });

      button.classList.add("bg-blue-600", "text-white");
      button.classList.remove("bg-gray-200");

      const category = button.dataset.category;

      if (category === "all") {
        displayProducts(allProducts);
      } else {
        const filtered = allProducts.filter(product =>
          product.category === category
        );
        displayProducts(filtered);
      }

    });

  });

});

