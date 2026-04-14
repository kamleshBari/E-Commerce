let cart = [];
let cartOpen = false;


function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCartUI();
  openCart();
  showAddedFeedback();
}


function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCartUI();
}

function changeQty(name, delta) {
  const item = cart.find(i => i.name === name);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(name);
  } else {
    updateCartUI();
  }
}


function updateCartUI() {
  const cartBody   = document.getElementById('cartBody');
  const cartCount  = document.getElementById('cartCount');
  const cartTotal  = document.getElementById('cartTotal');
  const cartFooter = document.getElementById('cartFooter');

  const totalQty = cart.reduce((acc, i) => acc + i.qty, 0);
  cartCount.textContent = totalQty;

  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  cartTotal.textContent = '₹' + total.toLocaleString('en-IN');

  if (cart.length === 0) {
    cartBody.innerHTML = '<p class="text-muted text-center mt-4">Your cart is empty.</p>';
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';

  let html = '';
  cart.forEach(item => {
    html += `
      <div class="cart-item">
        <span class="cart-item-name">${escapeHTML(item.name)}</span>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty('${item.name.replace(/'/g,"\\'")}', -1)">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.name.replace(/'/g,"\\'")}', 1)">+</button>
        </div>
        <span class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
      </div>
    `;
  });

  cartBody.innerHTML = html;
}


function toggleCart() {
  cartOpen ? closeCart() : openCart();
}

function openCart() {
  cartOpen = true;
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartOpen = false;
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}


function showAddedFeedback() {
  const badge = document.getElementById('cartCount');
  badge.style.transform = 'scale(1.6)';
  badge.style.transition = 'transform 0.15s ease';
  setTimeout(() => {
    badge.style.transform = 'scale(1)';
  }, 200);
}


function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}


document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const target   = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navbarCollapse = document.getElementById('mainNavbar');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      }

      const navHeight = document.querySelector('.main-nav').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  updateCartUI();
});


window.addEventListener('scroll', () => {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link[href^="#"]');
  const navHeight = document.querySelector('.main-nav') ?
                    document.querySelector('.main-nav').offsetHeight : 60;

  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - navHeight - 20;
    if (window.scrollY >= sectionTop) {
      current = '#' + section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === current) {
      link.classList.add('active-link');
    }
  });
});