const products = [
  {
    id: 1,
    name: 'Canvas Utility Jacket',
    price: 98,
    category: 'Outerwear',
    color: 'Sand',
    description: 'A lightweight layered jacket with durable cotton canvas and an oversized silhouette.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    name: 'Relaxed Denim Shirt',
    price: 76,
    category: 'Shirts',
    color: 'Indigo',
    description: 'Soft-washed denim with a relaxed fit and contrast stitching for a timeless finish.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    name: 'Ribbed Crew Sweater',
    price: 62,
    category: 'Knitwear',
    color: 'Cream',
    description: 'Cozy rib knit in a versatile crewneck style, perfect for layering or wearing on its own.',
    image: 'https://images.unsplash.com/photo-1520975913543-bbd0f4d3d355?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    name: 'Wide-Leg Trousers',
    price: 84,
    category: 'Bottoms',
    color: 'Olive',
    description: 'A relaxed tailored pant crafted with lightweight woven fabric and a comfortable waist.',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 5,
    name: 'Fine Merino Tee',
    price: 42,
    category: 'Basics',
    color: 'White',
    description: 'Soft merino wool tee with breathability and subtle stretch for everyday wear.',
    image: 'https://images.unsplash.com/photo-1495121605193-b116b5b9c5d4?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 6,
    name: 'Faux Leather Tote',
    price: 56,
    category: 'Accessories',
    color: 'Black',
    description: 'Structured tote bag with polished hardware, ideal for commuting and weekend styling.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80'
  }
];

const cart = new Map();
const productGrid = document.getElementById('product-grid');
const cartCount = document.getElementById('cart-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartBackdrop = document.getElementById('cart-backdrop');
const cartClose = document.getElementById('cart-close');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkout-button');
const cartToggle = document.querySelector('.cart-toggle');

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function renderProducts() {
  productGrid.innerHTML = '';
  products.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img class="product-image" src="${product.image}" alt="${product.name}" />
      <div class="product-content">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>${product.color}</span>
        </div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-actions">
          <p class="product-price">${formatPrice(product.price)}</p>
          <button class="btn btn-primary" type="button" data-product-id="${product.id}">Add to cart</button>
        </div>
      </div>
    `;
    productGrid.append(card);
  });
}

function updateCartCount() {
  const totalQuantity = Array.from(cart.values()).reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalQuantity;
}

function updateCartDrawer() {
  cartItemsContainer.innerHTML = '';
  let subtotal = 0;

  if (cart.size === 0) {
    cartItemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty. Add a product to get started.</p>';
  }

  cart.forEach((item) => {
    subtotal += item.product.price * item.quantity;
    const itemElement = document.createElement('div');
    itemElement.className = 'cart-item';
    itemElement.innerHTML = `
      <div class="cart-item-header">
        <strong>${item.product.name}</strong>
        <button class="cart-remove" type="button" data-product-id="${item.product.id}">Remove</button>
      </div>
      <div class="cart-item-meta">
        <span>${item.quantity} × ${formatPrice(item.product.price)}</span>
        <strong>${formatPrice(item.product.price * item.quantity)}</strong>
      </div>
    `;
    cartItemsContainer.append(itemElement);
  });

  cartTotal.textContent = formatPrice(subtotal);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const current = cart.get(productId);
  if (current) {
    cart.set(productId, { product, quantity: current.quantity + 1 });
  } else {
    cart.set(productId, { product, quantity: 1 });
  }

  updateCartCount();
  updateCartDrawer();
  openCart();
}

function removeFromCart(productId) {
  cart.delete(productId);
  updateCartCount();
  updateCartDrawer();
}

function openCart() {
  cartDrawer.classList.add('open');
  cartBackdrop.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartBackdrop.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
}

function handleProductClick(event) {
  const button = event.target.closest('button[data-product-id]');
  if (!button) return;

  const productId = Number(button.dataset.productId);
  addToCart(productId);
}

function handleCartClick(event) {
  const button = event.target.closest('button[data-product-id]');
  if (!button) return;

  const productId = Number(button.dataset.productId);
  removeFromCart(productId);
}

function setupEvents() {
  productGrid.addEventListener('click', handleProductClick);
  cartItemsContainer.addEventListener('click', handleCartClick);
  cartToggle.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);
  checkoutButton.addEventListener('click', () => {
    if (cart.size === 0) {
      alert('Your cart is empty. Add a product first.');
      return;
    }
    alert('Checkout is a demo for this storefront scaffold.');
  });
}

renderProducts();
updateCartCount();
updateCartDrawer();
setupEvents();

const footer = document.querySelector('.site-footer p');
if (footer) {
  footer.textContent = `© ${new Date().getFullYear()} outfitt. Crafted for modern wardrobes.`;
}
