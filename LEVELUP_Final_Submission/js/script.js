// LEVELUP Gaming Store
// Simple front-end JavaScript using DOM manipulation and localStorage.

const products = [
  {
    "id": "keyboard",
    "name": "NovaStrike Keyboard",
    "price": 64.99,
    "category": "Keyboards",
    "image": "keyboard.jpg",
    "description": "Mechanical gaming keyboard with a compact layout and bright backlighting."
  },
  {
    "id": "mouse",
    "name": "PulseCore Mouse",
    "price": 39.99,
    "category": "Mice",
    "image": "mouse.jpg",
    "description": "Wireless gaming mouse with adjustable sensitivity and a lightweight design."
  },
  {
    "id": "headset",
    "name": "EchoArc Headset",
    "price": 54.99,
    "category": "Audio",
    "image": "headset.jpg",
    "description": "Over-ear gaming headset with a microphone for online play and voice chat."
  },
  {
    "id": "controller",
    "name": "TitanGrid Controller",
    "price": 49.99,
    "category": "Controllers",
    "image": "controller.jpg",
    "description": "Wireless-style game controller with textured grips and familiar button layout."
  },
  {
    "id": "mousemat",
    "name": "PixelForge XL Mouse Mat",
    "price": 19.99,
    "category": "Accessories",
    "image": "mousemat.jpg",
    "description": "Large desk mat area for smoother mouse movement and a tidier setup."
  },
  {
    "id": "hub",
    "name": "VantaDock USB-C Hub",
    "price": 34.99,
    "category": "Accessories",
    "image": "usb-hub.jpg",
    "description": "USB-C hub for connecting extra devices such as keyboards, storage and audio."
  },
  {
    "id": "stand",
    "name": "RiftStand Headset Stand",
    "price": 24.99,
    "category": "Accessories",
    "image": "headset-stand.jpg",
    "description": "Desk stand for keeping a headset organised and easy to reach."
  },
  {
    "id": "ssd",
    "name": "CoreVault Portable SSD",
    "price": 69.99,
    "category": "Storage",
    "image": "portable-ssd.jpg",
    "description": "Portable SSD for storing games, captures and project files."
  },
  {
    "id": "keycaps",
    "name": "PrismKey Keycap Set",
    "price": 29.99,
    "category": "Keyboards",
    "image": "keycaps.jpg",
    "description": "Replacement keycaps for customising a mechanical keyboard."
  },
  {
    "id": "microphone",
    "name": "StreamBeam USB Microphone",
    "price": 59.99,
    "category": "Streaming",
    "image": "microphone.jpg",
    "description": "USB microphone for streaming, calls and clearer in-game communication."
  },
  {
    "id": "cooler",
    "name": "AeroBase Cooling Pad",
    "price": 32.99,
    "category": "Accessories",
    "image": "cooling-pad.jpg",
    "description": "Slim laptop cooling pad to support airflow during longer sessions."
  },
  {
    "id": "light",
    "name": "NeonRail Desk Light",
    "price": 27.99,
    "category": "Lighting",
    "image": "desk-light.jpg",
    "description": "Monitor light bar for improving desk lighting during study or gaming."
  }
];

const cartKey = "levelupCart";

// Read the cart from localStorage.
function getCart() {
  const savedCart = localStorage.getItem(cartKey);

  if (savedCart) {
    return JSON.parse(savedCart);
  }

  return [];
}

// Save the cart and update the number shown in the navigation.
function saveCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartNumber();
}

function money(price) {
  return "£" + price.toFixed(2);
}

function updateCartNumber() {
  const cart = getCart();
  let totalItems = 0;

  cart.forEach(function(item) {
    totalItems += item.quantity;
  });

  document.querySelectorAll(".cart-number").forEach(function(element) {
    element.textContent = totalItems;
  });
}

function addToCart(productId) {
  const cart = getCart();
  const existingItem = cart.find(function(item) {
    return item.id === productId;
  });

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: productId,
      quantity: 1
    });
  }

  saveCart(cart);
  alert("Item added to cart");
}

function removeFromCart(productId) {
  const cart = getCart().filter(function(item) {
    return item.id !== productId;
  });

  saveCart(cart);
  displayCart();
}

function changeQuantity(productId, change) {
  const cart = getCart();
  const item = cart.find(function(cartItem) {
    return cartItem.id === productId;
  });

  if (!item) {
    return;
  }

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart(cart);
  displayCart();
}

function createProductCard(product) {
  return `
    <article class="product-card">
      <img src="media/images/${product.image}" alt="${product.name}">
      <div class="product-card-body">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <p>${money(product.price)}</p>

        <button class="details-button" type="button" data-details="${product.id}">
          View details
        </button>

        <div class="product-extra" id="details-${product.id}" hidden>
          <p>${product.description}</p>
        </div>

        <div class="product-bottom">
          <strong>${money(product.price)}</strong>
          <button class="button" type="button" data-add="${product.id}">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `;
}

function displayProducts() {
  const productGrid = document.getElementById("product-grid");

  if (!productGrid) {
    return;
  }

  const searchBox = document.getElementById("search");
  const categoryBox = document.getElementById("category");

  const searchText = searchBox.value.toLowerCase();
  const selectedCategory = categoryBox.value;

  const filteredProducts = products.filter(function(product) {
    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  productGrid.innerHTML = filteredProducts
    .map(createProductCard)
    .join("");

  const resultText = document.getElementById("result-count");
  resultText.textContent = filteredProducts.length + " products";
}

function displayFeaturedProducts() {
  const featuredGrid = document.getElementById("featured-products");

  if (!featuredGrid) {
    return;
  }

  featuredGrid.innerHTML = products
    .slice(0, 4)
    .map(createProductCard)
    .join("");
}

function displayCart() {
  const cartContainer = document.getElementById("cart-items");

  if (!cartContainer) {
    return;
  }

  const cart = getCart();
  const totalElement = document.getElementById("cart-total");

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-message">
        <h2>Your cart is empty</h2>
        <p>Add a product from the products page.</p>
        <a class="button" href="products.html">View products</a>
      </div>
    `;

    totalElement.textContent = "£0.00";
    return;
  }

  let totalPrice = 0;
  let cartHTML = "";

  cart.forEach(function(cartItem) {
    const product = products.find(function(product) {
      return product.id === cartItem.id;
    });

    if (!product) {
      return;
    }

    const itemTotal = product.price * cartItem.quantity;
    totalPrice += itemTotal;

    cartHTML += `
      <article class="cart-item">
        <img src="media/images/${product.image}" alt="${product.name}">
        <div>
          <h2>${product.name}</h2>
          <p>${money(product.price)} each</p>
          <button class="remove-button" type="button" data-remove="${product.id}">
            Remove
          </button>
        </div>

        <div>
          <div class="quantity">
  <button
    type="button"
    data-minus="${product.id}"
    aria-label="Decrease ${product.name} quantity"
  >
    −
  </button>

  <span>${cartItem.quantity}</span>

  <button
    type="button"
    data-plus="${product.id}"
    aria-label="Increase ${product.name} quantity"
  >
    +
  </button>
</div>
          <p><strong>${money(itemTotal)}</strong></p>
        </div>
      </article>
    `;
  });

  cartContainer.innerHTML = cartHTML;
  totalElement.textContent = money(totalPrice);
}

function setupContactForm() {
  const form = document.getElementById("contact-form");

  if (!form) {
    return;
  }

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("form-message");

    if (name.length < 2) {
      formMessage.textContent = "Please enter your name.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formMessage.textContent = "Please enter a valid email address.";
      return;
    }

    if (message.length < 10) {
      formMessage.textContent = "Please enter a longer message.";
      return;
    }

    formMessage.textContent = "Form checked successfully. This is a demonstration form.";
    form.reset();
  });
}

function setupMenu() {
  const menuButton = document.getElementById("menu-button");
  const navigation = document.getElementById("main-nav");

  if (!menuButton || !navigation) {
    return;
  }

  menuButton.addEventListener("click", function() {
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

function showCurrentPage() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("#main-nav a").forEach(function(link) {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });
}

// One click listener handles the product and cart buttons.
document.addEventListener("click", function(event) {
  if (event.target.dataset.add) {
    addToCart(event.target.dataset.add);
  }

  if (event.target.dataset.remove) {
    removeFromCart(event.target.dataset.remove);
  }

  if (event.target.dataset.plus) {
    changeQuantity(event.target.dataset.plus, 1);
  }

  if (event.target.dataset.minus) {
    changeQuantity(event.target.dataset.minus, -1);
  }

  if (event.target.dataset.details) {
    const details = document.getElementById(
      "details-" + event.target.dataset.details
    );

    if (details) {
      details.hidden = !details.hidden;
    }
  }
});

document.addEventListener("DOMContentLoaded", function() {
  updateCartNumber();
  displayFeaturedProducts();
  displayProducts();
  displayCart();
  setupContactForm();
  setupMenu();
  showCurrentPage();

  const searchBox = document.getElementById("search");
  const categoryBox = document.getElementById("category");

  if (searchBox) {
    searchBox.addEventListener("input", displayProducts);
  }

  if (categoryBox) {
    categoryBox.addEventListener("change", displayProducts);
  }
});
