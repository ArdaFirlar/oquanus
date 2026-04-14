/* ============================================================
   OQUANUS – Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Scroll-based Header ─────────────────────────────────────
  const header = document.getElementById('header');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header?.classList.add('scrolled');
      backToTop?.classList.add('visible');
    } else {
      header?.classList.remove('scrolled');
      backToTop?.classList.remove('visible');
    }
  }, { passive: true });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Hamburger Menu ──────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    nav?.classList.toggle('open');
    document.body.style.overflow = nav?.classList.contains('open') ? 'hidden' : '';
  });

  // Close nav when a link is clicked
  nav?.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── Announcement Bar Close ──────────────────────────────────
  document.querySelector('.announcement-close')?.addEventListener('click', (e) => {
    e.currentTarget.closest('.announcement-bar')?.remove();
  });

  // ── Reveal on Scroll ────────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // ── Counter Animation ───────────────────────────────────────
  const counters = document.querySelectorAll('.stat__number[data-target]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => countObserver.observe(c));

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target.toLocaleString('tr-TR');
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current).toLocaleString('tr-TR');
      }
    }, 16);
  }

  // ── Hero Video Autoplay (Mobil Fix) ────────────────────────
  const heroVideo = document.querySelector('.hero__video');
  if (heroVideo) {
    const tryPlay = () => heroVideo.play().catch(() => {});
    tryPlay();
    // Bazı mobil tarayıcılar ilk dokunuşa kadar bekler
    document.addEventListener('touchstart', tryPlay, { once: true });
    document.addEventListener('click', tryPlay, { once: true });
  }

  // ── Hero Particles ──────────────────────────────────────────
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    for (let i = 0; i < 25; i++) {
      createParticle(particlesContainer);
    }
  }

  function createParticle(container) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 6 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;
    container.appendChild(p);
  }

  // ── Product Tabs / Filter ───────────────────────────────────
  const tabBtns = document.querySelectorAll('.tab-btn');
  const productCards = document.querySelectorAll('.product-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.tab;

      productCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ── Cart System ─────────────────────────────────────────────
  let cart = [];
  const cartBtn = document.querySelector('.cart-btn');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartClose = document.getElementById('cart-close');
  const cartCount = document.querySelector('.cart-count');
  const cartItems = document.getElementById('cart-items');
  const cartFooter = document.getElementById('cart-footer');
  const cartTotalPrice = document.getElementById('cart-total-price');

  function openCart() {
    cartOverlay?.classList.add('open');
    cartSidebar?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartOverlay?.classList.remove('open');
    cartSidebar?.classList.remove('open');
    document.body.style.overflow = '';
  }

  cartBtn?.addEventListener('click', (e) => { e.preventDefault(); openCart(); });
  cartClose?.addEventListener('click', closeCart);
  cartOverlay?.addEventListener('click', closeCart);

  function updateCartUI() {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const count = cart.reduce((sum, item) => sum + item.qty, 0);

    if (cartCount) cartCount.textContent = count;
    if (cartTotalPrice) cartTotalPrice.textContent = '₺' + total.toLocaleString('tr-TR');

    if (cartItems) {
      if (cart.length === 0) {
        cartItems.innerHTML = `
          <div class="cart-empty">
            <i class="fas fa-shopping-bag fa-3x"></i>
            <p>Sepetiniz boş</p>
            <a href="pages/urunler.html" class="btn btn--primary btn--sm">Alışverişe Başla</a>
          </div>`;
        if (cartFooter) cartFooter.style.display = 'none';
      } else {
        cartItems.innerHTML = cart.map(item => `
          <div class="cart-item" data-id="${item.id}">
            <div class="cart-item__img" style="background:${item.color};border-radius:8px;width:60px;height:60px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:1.4rem;">${item.icon}</div>
            <div class="cart-item__info" style="flex:1;margin-left:12px;">
              <h4 style="font-size:0.88rem;margin-bottom:4px;">${item.name}</h4>
              <span style="color:var(--color-accent);font-weight:700;">₺${item.price.toLocaleString('tr-TR')}</span>
            </div>
            <div class="cart-item__qty" style="display:flex;align-items:center;gap:8px;margin-left:12px;">
              <button onclick="changeQty(${item.id}, -1)" style="width:28px;height:28px;border-radius:6px;background:rgba(255,255,255,0.08);color:var(--color-text);display:flex;align-items:center;justify-content:center;cursor:pointer;">-</button>
              <span>${item.qty}</span>
              <button onclick="changeQty(${item.id}, 1)" style="width:28px;height:28px;border-radius:6px;background:rgba(255,255,255,0.08);color:var(--color-text);display:flex;align-items:center;justify-content:center;cursor:pointer;">+</button>
            </div>
          </div>`).join('');
        if (cartFooter) cartFooter.style.display = 'block';
      }
    }
  }

  window.changeQty = function(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    updateCartUI();
  };

  // Add to Cart buttons
  document.querySelectorAll('.add-to-cart').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const name = card.querySelector('.product-card__title').textContent;
      const priceStr = card.querySelector('.product-card__price').textContent.replace('₺', '').replace(/\./g, '').replace(',', '.');
      const price = parseFloat(priceStr);
      const icon = card.querySelector('.product-card__img-placeholder i')?.className || '🐟';
      const color = card.querySelector('.product-card__img-placeholder')?.style.background || '#0096c7';

      const existing = cart.find(i => i.name === name);
      if (existing) {
        existing.qty++;
      } else {
        cart.push({ id: Date.now() + index, name, price, qty: 1, icon: `<i class="${icon}"></i>`, color });
      }

      updateCartUI();
      openCart();

      // Button feedback
      btn.innerHTML = '<i class="fas fa-check"></i> Eklendi!';
      btn.style.background = 'var(--color-green)';
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-shopping-bag"></i> Sepete Ekle';
        btn.style.background = '';
      }, 1500);
    });
  });

  // ── Newsletter Form ─────────────────────────────────────────
  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    const btn = e.target.querySelector('button');
    btn.innerHTML = '<i class="fas fa-check"></i> Abone Oldunuz!';
    btn.style.background = 'var(--color-green)';
    input.value = '';
    setTimeout(() => {
      btn.innerHTML = 'Abone Ol <i class="fas fa-paper-plane"></i>';
      btn.style.background = '';
    }, 3000);
  });

  // ── Cookie Notice ───────────────────────────────────────────
  const cookieNotice = document.getElementById('cookie-notice');
  const cookieAccepted = localStorage.getItem('oquanus_cookie_accepted');

  if (!cookieAccepted && cookieNotice) {
    setTimeout(() => cookieNotice.classList.add('show'), 1500);
  }
  document.getElementById('cookie-accept')?.addEventListener('click', () => {
    localStorage.setItem('oquanus_cookie_accepted', 'true');
    cookieNotice?.classList.remove('show');
  });

  // ── Smooth Anchor Scrolling ─────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  updateCartUI();
});
