/* Lily House Café — Script */

// Nav scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Parallax video on scroll
const heroVideoWrap = document.querySelector('.hero-video-wrap');
window.addEventListener('scroll', () => {
  if (heroVideoWrap) heroVideoWrap.style.transform = `translateY(${window.scrollY * 0.3}px)`;
}, { passive: true });

// Fade-in on scroll
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = entry.target.parentElement.querySelectorAll('.fade-in:not(.visible)');
      siblings.forEach((el, idx) => setTimeout(() => el.classList.add('visible'), idx * 90));
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
fadeEls.forEach(el => observer.observe(el));

// Menu filter
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards  = document.querySelectorAll('.menu-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    menuCards.forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ===========================
// LIGHTBOX
// ===========================
const lightbox        = document.getElementById('lightbox');
const lightboxOverlay = document.getElementById('lightboxOverlay');
const lightboxImg     = document.getElementById('lightboxImg');
const lightboxClose   = document.getElementById('lightboxClose');
const lightboxPrev    = document.getElementById('lightboxPrev');
const lightboxNext    = document.getElementById('lightboxNext');

const triggers = [...document.querySelectorAll('.lightbox-trigger')];
let currentIdx = 0;

function openLightbox(idx) {
  currentIdx = idx;
  const t = triggers[idx];
  lightboxImg.src = t.dataset.src;
  lightboxImg.alt = t.dataset.alt || '';
  lightbox.classList.add('open');
  lightboxOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  lightboxPrev.style.display = triggers.length > 1 ? 'flex' : 'none';
  lightboxNext.style.display = triggers.length > 1 ? 'flex' : 'none';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

function showPrev() {
  currentIdx = (currentIdx - 1 + triggers.length) % triggers.length;
  lightboxImg.src = triggers[currentIdx].dataset.src;
}

function showNext() {
  currentIdx = (currentIdx + 1) % triggers.length;
  lightboxImg.src = triggers[currentIdx].dataset.src;
}

triggers.forEach((el, idx) => el.addEventListener('click', () => openLightbox(idx)));
lightboxClose.addEventListener('click', closeLightbox);
lightboxOverlay.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

// Language toggle
const langToggle = document.getElementById('langToggle');
const translations = {
  '.hero-eyebrow':  { en: 'Est. Qatar', ar: 'تأسست في قطر' },
  '.hero-tagline':  { en: 'Where every cup blooms with intention', ar: 'حيث يتفتح كل كوب بنية صادقة' },
  '.hero-content .btn-ghost': { en: 'Explore Menu', ar: 'استكشف القائمة' },
  '#about .section-label': { en: 'Our Story', ar: 'قصتنا' },
  '#about h2':      { en: 'A Café Built<br/>on Quiet Moments', ar: 'مقهى بُني<br/>على اللحظات الهادئة' },
  '#menu .section-label': { en: 'What We Serve', ar: 'ما نقدمه' },
  '#menu h2':       { en: 'The Menu', ar: 'القائمة' },
  '#menu .section-sub': { en: 'Every cup tells a story. Every bite, a memory.', ar: 'كل كوب يحكي قصة. كل لقمة، ذكرى.' },
  '#visit .section-label': { en: 'Find Us', ar: 'أين نحن' },
  '#visit h2':      { en: 'Visit Us', ar: 'زيارتنا' },
  '#visit .section-sub': { en: 'Two locations to serve you across Qatar.', ar: 'موقعان لخدمتك في أنحاء قطر.' },
  '.footer-brand p': { en: 'Born in Qatar, crafted for every moment.', ar: 'وُلد في قطر، صُنع لكل لحظة.' },
};

let currentLang = 'en';
langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  document.body.setAttribute('data-lang', currentLang);
  document.body.style.direction = currentLang === 'ar' ? 'rtl' : 'ltr';
  langToggle.textContent = currentLang === 'en' ? 'EN / ع' : 'ع / EN';
  document.querySelectorAll('.nav-links a[data-en]').forEach(el => {
    el.textContent = el.dataset[currentLang] || el.dataset.en;
  });
  Object.entries(translations).forEach(([sel, t]) => {
    document.querySelectorAll(sel).forEach(el => {
      el.innerHTML = t[currentLang] || t.en;
    });
  });
});
