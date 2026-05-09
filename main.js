// Mobile menu toggle
const menuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile nav when a link is tapped
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// Mobile sticky CTA: show after scrolling past the hero
const mobileCta = document.getElementById('mobileCta');
const hero = document.querySelector('.hero');

if (mobileCta && hero) {
  const showCta = () => {
    const heroBottom = hero.getBoundingClientRect().bottom;
    mobileCta.classList.toggle('visible', heroBottom < 0);
  };
  window.addEventListener('scroll', showCta, { passive: true });
  showCta();
}

// Scroll reveal for sections
const revealElements = document.querySelectorAll(
  '.service-card, .why-photo, .why-item, .area-content, .area-photo-card, .contact-content, .contact-photo, .contact-card'
);

if (revealElements.length > 0) {
  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));
}

// Stagger service cards and why items
document.querySelectorAll('.services-grid .service-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});

document.querySelectorAll('.why-grid .why-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.08}s`;
});

document.querySelectorAll('.process-step').forEach((step, i) => {
  step.style.transitionDelay = `${i * 0.1}s`;
});

// Header shadow on scroll
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10
      ? '0 2px 12px rgba(24, 33, 29, 0.06)'
      : 'none';
  }, { passive: true });
}
