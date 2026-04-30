/* =====================================================
   EMPÓRIO LAERTE'S — script.js
   ===================================================== */

/* ─── NAV: becomes opaque on scroll ─────────────────── */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('is-solid', window.scrollY > 60);
}, { passive: true });


/* ─── HERO: trigger Ken Burns zoom on load ───────────── */
document.querySelector('.hero').classList.add('loaded');


/* ─── SCROLL REVEAL ──────────────────────────────────── */
// Uses IntersectionObserver to animate elements when they enter the viewport.
// Siblings get a small stagger delay so groups animate in sequence.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    const siblings = [...(el.parentElement?.querySelectorAll('.js-reveal') ?? [])];
    const index = siblings.indexOf(el);
    const delay = index * 95; // ms per item

    el.style.transitionDelay = `${delay}ms`;
    el.classList.add('is-visible');
    revealObserver.unobserve(el);
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -48px 0px'
});

document.querySelectorAll('.js-reveal').forEach(el => revealObserver.observe(el));


/* ─── HERO PARALLAX ──────────────────────────────────── */
// Subtle background-shift on scroll for depth.
const heroBgImg = document.querySelector('.hero__bg img');
const heroHeight = () => document.querySelector('.hero').offsetHeight;

window.addEventListener('scroll', () => {
  if (!heroBgImg) return;
  if (window.scrollY < heroHeight() * 1.2) {
    heroBgImg.style.transform = `scale(1) translateY(${window.scrollY * 0.2}px)`;
  }
}, { passive: true });


/* ─── SMOOTH ANCHOR SCROLL ───────────────────────────── */
// Accounts for the fixed nav height so headings are not hidden behind it.
const NAV_OFFSET = 72;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ─── TICKER: seamless infinite loop ─────────────────── */
// Duplicates the ticker content so the CSS translateX(-50%) loop is seamless.
const ticker = document.getElementById('tickerTrack');

if (ticker) {
  const clone = ticker.innerHTML;
  ticker.innerHTML = clone + clone; // two identical sets = clean loop
}


/* ─── FLOATING WHATSAPP: fade out near final CTA ─────── */
// Hides the floating button when the large CTA section is visible to avoid
// two identical call-to-actions competing on screen at the same time.
const waFloat  = document.querySelector('.wa-float');
const ctaFinal = document.getElementById('cta');

if (waFloat && ctaFinal) {
  const waObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      waFloat.style.opacity       = entry.isIntersecting ? '0' : '1';
      waFloat.style.pointerEvents = entry.isIntersecting ? 'none' : 'auto';
    });
  }, { threshold: 0.35 });

  waObserver.observe(ctaFinal);
}


/* ─── MENU CARDS: staggered entrance ─────────────────── */
// Menu cards live inside .menu-grid, so they get their own observer
// that staggers based on their index within the grid.
const menuCards = document.querySelectorAll('.menu-card');

if (menuCards.length) {
  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const allCards = [...menuCards];
      const index    = allCards.indexOf(entry.target);

      entry.target.style.transitionDelay = `${index * 100}ms`;
      entry.target.classList.add('is-visible');
      cardObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

  menuCards.forEach(card => cardObserver.observe(card));
}
