// --- Product & Category Data ---
const PRODUCTS = [
  {
    id: 1,
    name: "Aurore Rose",
    price: 80,
    category: "Floral",
    image: "assets/perfume1.png",
    desc: "Dawn breaks with delicate rose petals kissed by morning dew and soft amber.",
  },
  {
    id: 2,
    name: "Brise de Mer",
    price: 70,
    category: "Floral",
    image: "assets/perfume2.png",
    desc: "A refreshing breeze carrying notes of sea salt, delicate white tea, and lotus flower.",
  },
  {
    id: 3,
    name: "Champagne Lumière",
    price: 70,
    category: "Fresh",
    image: "assets/perfume3.png",
    desc: "Sparkling citrus and champagne create an effervescent celebration of luxury.",
  },
  {
    id: 4,
    name: "Étoile Nocturne",
    price: 85,
    category: "Floral",
    image: "assets/perfume4.png",
    desc: "A mesmerizing dance of night-blooming jasmine and patchouli, illuminated by a hint of dark berries.",
  },
  {
    id: 5,
    name: "Héritage Noir",
    price: 110,
    category: "Woody",
    image: "assets/perfume5.png",
    desc: "Blending aged oakwood, smoked vetiver, and a touch of precious black truffle.",
  },
  {
    id: 6,
    name: "Jardin Secret",
    price: 40,
    category: "Floral",
    image: "assets/perfume6.png",
    desc: "A secret garden of white florals, jasmine, and gardenia with green notes.",
  },
  {
    id: 7,
    name: "Noir de Nuit",
    price: 75,
    category: "Fresh",
    image: "assets/perfume7.png",
    desc: "Dark and mysterious with notes of oud, leather, and spices.",
  },
  {
    id: 8,
    name: "Or Rêvé",
    price: 95,
    category: "Floral",
    image: "assets/perfume8.png",
    desc: "A golden dream woven with rare saffron, Moroccan rose, and resinous amber.",
  },
  {
    id: 9,
    name: "Rose Éternelle",
    price: 55,
    category: "Floral",
    image: "assets/perfume9.png",
    desc: "A timeless blend of Bulgarian rose and amber.",
  },
  {
    id: 10,
    name: "Santal Doux",
    price: 70,
    category: "Woody",
    image: "assets/perfume10.png",
    desc: "Creamy sandalwood and warm amber, softened by vanilla and musk.",
  },
  {
    id: 11,
    name: "Soie Cachée",
    price: 75,
    category: "Floral",
    image: "assets/perfume11.png",
    desc: "White peony, cashmere musk, and sparkling bergamot.",
  },
  {
    id: 12,
    name: "Velours Noir",
    price: 95,
    category: "Woody",
    image: "assets/perfume12.png",
    desc: "Velvety smooth blend of dark chocolate, vanilla, and praline notes.",
  },
  {
    id: 13,
    name: "Aura Cristalline",
    price: 30,
    category: "Fresh",
    image: "assets/perfume13.png",
    desc: "Liquid crystal infused with frozen mint and delicate white tea.",
  },
  {
    id: 14,
    name: "Racines Nobles",
    price: 105,
    category: "Woody",
    image: "assets/perfume14.png",
    desc: "Rich cedarwood, dark patchouli, and smoky amber.",
  },
  {
    id: 15,
    name: "Ombre Boisée",
    price: 70,
    category: "Woody",
    image: "assets/perfume15.png",
    desc: "Charred sandalwood, vetiver, and smoked vanilla.",
  },
];

const CATEGORIES = ["All", "Floral", "Woody", "Fresh"];
function searchProducts() {
  const query = document.getElementById("search").value.toLowerCase();
  const results = PRODUCTS.filter((product) =>
    product.title.toLowerCase().includes(query)
  );

  if (results.length > 0) {
    alert("Found products:\n" + results.map((p) => p.title).join("\n"));
  } else {
    alert("No products found");
  }
}

document.getElementById("search").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    searchProducts();
  }
});

document.getElementById("search-btn").addEventListener("click", searchProducts);

document.addEventListener("DOMContentLoaded", () => {
  const badge = document.querySelector(".cart-badge");

  // --- Cart handling ---
  const cartContainer = document.getElementById("cartContainer");
  const cartSummary = document.getElementById("cartSummary");

  function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    badge.textContent = cart.length;
    renderCart(cart);
  }

  function renderCart(cart) {
    if (!cartContainer) return;

    if (cart.length === 0) {
      cartContainer.innerHTML = `<p>Your cart is empty.</p>`;
      if (cartSummary) cartSummary.innerHTML = "";
      return;
    }

    let html = "";
    let total = 0;

    cart.forEach((item, index) => {
      const subtotal = item.price * item.quantity;
      total += subtotal;

      html += `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}" />
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-index="${index}" data-action="minus">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" data-index="${index}" data-action="plus">+</button>
        </div>
        <div class="cart-item-subtotal">$${subtotal.toFixed(2)}</div>
      </div>
    `;
    });

    cartContainer.innerHTML = html;

    if (cartSummary) {
      cartSummary.innerHTML = `
      <div class="cart-total">
        Total: $${total.toFixed(2)}
      </div>
      <div class="checkout-btn-container">
        <a href="payment.html" class="btn btn-primary checkout-btn">Proceed to Checkout</a>
      </div>
    `;
    }

    document.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = btn.getAttribute("data-index");
        const action = btn.getAttribute("data-action");

        if (!cart[index]) return;

        if (action === "plus") cart[index].quantity++;
        if (action === "minus" && cart[index].quantity > 1)
          cart[index].quantity--;

        localStorage.setItem("cart", JSON.stringify(cart));
        loadCart();
      });
    });
  }

  loadCart();

  // --- Featured Products---
  const featuredGrid = document.getElementById("featuredGrid");
  if (featuredGrid) {
    const featured = PRODUCTS.slice(0, 3);
    featuredGrid.innerHTML = featured
      .map(
        (p) => `
    <div class="card">
      <img src="${p.image}" alt="${p.name}" />
      <div class="card-body">
        <h3>${p.name}</h3>
        <p>$${p.price.toFixed(2)}</p>
        <div style="display:flex; gap:8px; margin-top:8px">
          <button class="btn add-featured" data-id="${
            p.id
          }">Add to Cart</button>
          <a href="product.html?id=${p.id}" class="btn btn-ghost">View</a>
        </div>
      </div>
    </div>
  `
      )

      .join("");

    document.querySelectorAll(".add-featured").forEach((btn) => {
      btn.addEventListener("click", () => {
        addToCart(parseInt(btn.dataset.id));
      });
    });
  }

  // --- Products Page ---
  const productsGrid = document.getElementById("productsGrid");
  const categorySelect = document.getElementById("categorySelect");
  const priceMaxInput = document.getElementById("priceMax");
  const applyFilters = document.getElementById("applyFilters");

  if (categorySelect) {
    categorySelect.innerHTML = CATEGORIES.map(
      (c) => `<option value="${c}">${c}</option>`
    ).join("");
  }

  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get("cat") || "All";
  if (categorySelect) categorySelect.value = initialCategory;

  function renderProducts(filterCat = "All", maxPrice = Infinity) {
    if (!productsGrid) return;
    let filtered = PRODUCTS.filter(
      (p) =>
        (filterCat === "All" || p.category === filterCat) && p.price <= maxPrice
    );

    productsGrid.innerHTML = filtered
      .map(
        (p) => `
    <div class="card">
      <img src="${p.image}" alt="${p.name}" />
      <div class="card-body">
        <h3>${p.name}</h3>
        <p>$${p.price.toFixed(2)}</p>
        <button class="btn add-product" data-id="${p.id}">Add to Cart</button>
         <a href="product.html?id=${p.id}" class="btn btn-ghost">View</a>
      </div>
    </div>
  `
      )
      .join("");

    document.querySelectorAll(".add-product").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(parseInt(btn.dataset.id)));
    });
  }

  renderProducts(initialCategory);

  if (applyFilters) {
    applyFilters.addEventListener("click", () => {
      const cat = categorySelect.value;
      const maxPrice = priceMaxInput.value
        ? parseFloat(priceMaxInput.value)
        : Infinity;
      renderProducts(cat, maxPrice);
    });
  }

  // --- Product Detail Page ---
  const productDetail = document.getElementById("productDetail");
  if (productDetail) {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get("id"));
    const product = PRODUCTS.find((p) => p.id === id);

    if (product) {
      productDetail.innerHTML = `
      <div class="product-layout">
        <div class="left-column">
          <img src="${product.image}" alt="${
        product.name
      }" class="product-img"/>
        </div>
        <div class="right-column">
          <h2>${product.name}</h2>
          <p>${product.desc}</p>
          <p class="price">$${product.price.toFixed(2)}</p>
          <button class="btn" id="addToCartBtn">Add to Cart</button>

          <!-- Review Form dynamically generated -->
          <section class="reviews-section" id="reviewsSection"></section>
        </div>
      </div>
    `;

      document
        .getElementById("addToCartBtn")
        .addEventListener("click", () => addToCart(product.id));

      const reviewsSection = document.getElementById("reviewsSection");
      reviewsSection.innerHTML = `
      <h3>Leave a Review</h3>
      <form id="reviewForm">
        <input type="hidden" id="productId" value="${id}" />
        <input type="hidden" id="createdAt" value="${new Date().toISOString()}" />

        <label for="name">Name</label>
        <input type="text" id="name" required />

        <label for="comment">Comment</label>
        <textarea id="comment" rows="4" required></textarea>

        <label for="rating">Rating</label>
        <select id="rating" required>
          <option value="">Select Rating</option>
          <option value="1">1 ⭐</option>
          <option value="2">2 ⭐⭐</option>
          <option value="3">3 ⭐⭐⭐</option>
          <option value="4">4 ⭐⭐⭐⭐</option>
          <option value="5">5 ⭐⭐⭐⭐⭐</option>
        </select>

        <button type="submit" class="btn">Submit Review</button>
      </form>
      <div id="reviewMessage"></div>
    `;

      const reviewForm = document.getElementById("reviewForm");
      reviewForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const comment = document.getElementById("comment").value.trim();
        const rating = document.getElementById("rating").value;
        const productId = document.getElementById("productId").value;
        const createdAt = new Date().toISOString();

        const sheetDBUrl = "https://sheetdb.io/api/v1/bvorwaft3t5qw";

        try {
          const response = await fetch(sheetDBUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              data: { name, productId, comment, rating, createdAt },
            }),
          });

          if (response.ok) {
            document.getElementById("reviewMessage").innerText =
              "Review submitted successfully!";
            reviewForm.reset();
            document.getElementById("productId").value = productId;
          } else {
            document.getElementById("reviewMessage").innerText =
              "Failed to submit review.";
          }
        } catch (err) {
          document.getElementById("reviewMessage").innerText =
            "Error submitting review.";
          console.error(err);
        }
      });
    }
  }

  // --- Cart utility ---
  function addToCart(id) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    alert(`${product.name} added to cart!`);
  }

  // --- Payment Page ---
  const paymentForm = document.getElementById("paymentForm");

  if (paymentForm) {
    paymentForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const shipName = document.getElementById("ship_name").value.trim();
      const shipAddress = document.getElementById("ship_address").value.trim();
      const shipCity = document.getElementById("ship_city").value.trim();

      const cardName = document.getElementById("card_name").value.trim();
      const cardNumber = document.getElementById("card_number").value.trim();
      const cardExp = document.getElementById("card_exp").value.trim();
      const cardCVV = document.getElementById("card_cvv").value.trim();

      if (
        !shipName ||
        !shipAddress ||
        !shipCity ||
        !cardName ||
        !cardNumber ||
        !cardExp ||
        !cardCVV
      ) {
        alert("Please fill in all required fields.");
        return;
      }

      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
      }

      const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      const orderConfirmation = {
        id: "ORD" + Date.now(),
        items: cart,
        total,
        shipping: {
          name: shipName,
          address: shipAddress,
          city: shipCity,
        },
      };

      localStorage.setItem(
        "orderConfirmation",
        JSON.stringify(orderConfirmation)
      );

      localStorage.removeItem("cart");

      window.location.href = "confirmation.html";
    });
  }

  // --- Confirmation Page ---
  const confirmationBox = document.getElementById("confirmation");
  if (confirmationBox) {
    const order = JSON.parse(localStorage.getItem("orderConfirmation"));
    if (!order) {
      confirmationBox.innerHTML = `<p>No order found.</p>`;
    } else {
      confirmationBox.innerHTML = `
        <h2>Order Confirmed!</h2>
        <p>Thank you for your purchase.</p>
        <div style="margin-top:12px; padding:12px; border:1px solid #ddd; border-radius:6px">
          <div><strong>Order ID:</strong> ${order.id}</div>
          <div><strong>Total Paid:</strong> $${order.total.toFixed(2)}</div>
          <div style="margin-top:8px"><strong>Items:</strong></div>
          <ul>
            ${order.items
              .map((i) => `<li>${i.name} x ${i.quantity}</li>`)
              .join("")}
          </ul>
        </div>
      `;
      localStorage.removeItem("cart");
    }
  }
});
