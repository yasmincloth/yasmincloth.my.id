const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = [...document.querySelectorAll('.nav-link')];

function closeMenu() {
  if (!menuToggle || !navLinks) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Buka navigasi');
  navLinks.classList.remove('is-open');
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Buka navigasi' : 'Tutup navigasi');
    navLinks.classList.toggle('is-open', !isOpen);
  });

  navItems.forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

const observedSections = navItems
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    if (window.scrollY < 80) return;
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;

    navItems.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${visible.target.id}`;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.15, 0.4, 0.7] });

  observedSections.forEach((section) => sectionObserver.observe(section));
}

const siteHeader = document.querySelector('.site-header');
const updateHeader = () => {
  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 12);
  if (window.scrollY < 80) {
    navItems.forEach((link) => {
      const isHome = link.getAttribute('href') === '#home';
      link.classList.toggle('is-active', isHome);
      if (isHome) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
};
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  const heroItems = document.querySelectorAll('.hero__message > *, .hero__folio');
  gsap.from(heroItems, {
    autoAlpha: 0,
    y: 18,
    duration: 0.85,
    stagger: 0.11,
    ease: 'power2.out',
    clearProps: 'transform'
  });
  gsap.from('.hero__image', {
    scale: 1.035,
    duration: 1.35,
    ease: 'power2.out',
    transformOrigin: 'center center'
  });

  const reveal = (targets, options = {}) => {
    gsap.from(targets, {
      autoAlpha: 0,
      y: 22,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: options.trigger || targets, start: 'top 82%', once: true },
      ...options.animation
    });
  };

  reveal('.about__figure, .about__story > *', { trigger: '.about' });
  reveal('.collection-card', { trigger: '.collection-grid', animation: { stagger: 0.16 } });
  reveal('.lookbook-card', { trigger: '.lookbook-grid', animation: { stagger: 0.14, y: 26 } });
  reveal('.value-card', { trigger: '.values-grid', animation: { stagger: 0.14 } });
  reveal('.gallery-grid img', { trigger: '.gallery-grid', animation: { stagger: 0.1, y: 18 } });
  reveal('.location__heading, .location-map', { trigger: '.location', animation: { stagger: 0.12, y: 18 } });
  reveal('.contact__intro, .contact-list', { trigger: '.contact', animation: { stagger: 0.13 } });
  reveal('.footer-main, .footer-bottom', { trigger: '.site-footer', animation: { stagger: 0.12, y: 16 } });
} else if (prefersReducedMotion) {
  // Keep all content visible and use native, non-animated anchor navigation.
  document.documentElement.style.scrollBehavior = 'auto';
}
