/* =============================================
   ElectroHogar — script.js
   ============================================= */

// ─── WhatsApp ────────────────────────────────
const WA_NUMBER = '5491160065713';
const WA_BASE   = `https://wa.me/${WA_NUMBER}`;

/**
 * Abre WhatsApp con un mensaje personalizado.
 * @param {string} message - Texto pre-cargado en el chat.
 */
function openWhatsApp(message) {
  const encoded = encodeURIComponent(message || '¡Hola! Me interesa uno de sus productos.');
  const url = `${WA_BASE}?text=${encoded}`;
  window.open(url, '_blank', 'noopener,noreferrer');

  // Pequeño feedback visual en el botón pulsado
  const activeBtn = document.activeElement;
  if (activeBtn && activeBtn.classList.contains('btn-whatsapp')) {
    const original = activeBtn.innerHTML;
    activeBtn.innerHTML = '<i class="fa-solid fa-check"></i> ¡Abriendo WhatsApp!';
    activeBtn.style.background = '#128C7E';
    setTimeout(() => {
      activeBtn.innerHTML = original;
      activeBtn.style.background = '';
    }, 2000);
  }
}

// ─── Navbar: scroll shadow ───────────────────
(function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Estado inicial
})();

// ─── Menú hamburguesa (móvil) ────────────────
(function initHamburger() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('active', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
  });
})();

/** Cierra el menú móvil al hacer click en un enlace interno. */
function closeMobileMenu() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (btn)  btn.classList.remove('active');
  if (menu) menu.classList.remove('open');
}

// ─── Smooth scroll para anchors internos ─────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navHeight = document.getElementById('navbar')?.offsetHeight ?? 68;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - navHeight - 12,
        behavior: 'smooth',
      });
    });
  });
});

// ─── Intersection Observer: animación de cards ─
(function initCardAnimations() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity    = '1';
        entry.target.style.transform  = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  // Inicialmente ocultos para que el observer los revele
  document.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s, border-color 0.3s, box-shadow 0.3s`;
    observer.observe(card);
  });
})();

// ─── Barra de búsqueda (filtro live) ─────────
(function initSearch() {
  const input = document.querySelector('.nav-search input');
  if (!input) return;

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();

    if (!query) {
      document.querySelectorAll('.product-card').forEach(c => c.style.display = '');
      document.querySelectorAll('.product-section').forEach(s => s.style.display = '');
      return;
    }

    document.querySelectorAll('.product-section').forEach(section => {
      const cards = section.querySelectorAll('.product-card');
      let visible = 0;

      cards.forEach(card => {
        const name  = (card.querySelector('h3')?.textContent ?? '').toLowerCase();
        const price = (card.querySelector('.card-price')?.textContent ?? '').toLowerCase();
        const match = name.includes(query) || price.includes(query);
        card.style.display = match ? '' : 'none';
        if (match) visible++;
      });

      // Ocultar sección si no hay resultados
      section.style.display = visible === 0 ? 'none' : '';
    });
  });
})();

// ─── Tracking de clics (console log) ─────────
document.addEventListener('click', e => {
  const btn = e.target.closest('.btn-whatsapp');
  if (!btn) return;
  const name  = btn.closest('.product-card')?.querySelector('h3')?.textContent?.trim();
  const price = btn.closest('.product-card')?.querySelector('.card-price')?.textContent?.trim();
  console.log(`[ElectroHogar] WhatsApp click → ${name} | ${price}`);
});
