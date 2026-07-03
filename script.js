// Nuvero — interactions

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollReveal();
  initNewsletterForm();
});

// Mobile nav toggle
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.nav-mobile-menu');

  if (!toggle || !mobileMenu) return;

  toggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('nav-open');
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileMenu.classList.remove('nav-open'));
  });
}

// Scroll reveal via IntersectionObserver, staggered for grid items
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  const grids = ['.products-grid', '.before-after-grid'];
  grids.forEach((selector) => {
    const grid = document.querySelector(selector);
    if (!grid) return;
    const items = grid.querySelectorAll('.reveal');
    items.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.12}s`;
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

// Newsletter form
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const button = form.querySelector('button');
    const originalText = button.textContent;

    button.textContent = 'Dziękujemy!';
    button.disabled = true;
    input.value = '';

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, 2500);
  });
}
