// =========================================================
// SIMPLE — Shared interactions
// =========================================================

// Mobile burger menu
const burger = document.querySelector('.nav__burger');
const menu = document.querySelector('.nav__menu');
if (burger && menu) {
  burger.addEventListener('click', () => menu.classList.toggle('open'));
}

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Smooth anchor scroll with offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (menu) menu.classList.remove('open');
    }
  });
});

// Simple form handler (demo)
const form = document.querySelector('.form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form__submit');
    const originalText = btn.innerHTML;
    btn.innerHTML = '✓ Mensaje enviado';
    btn.style.background = 'var(--green)';
    btn.style.color = 'var(--ink)';
    setTimeout(() => {
      form.reset();
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.style.color = '';
    }, 2400);
  });
}
