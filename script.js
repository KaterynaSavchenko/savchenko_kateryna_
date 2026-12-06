/* ==========================================================================
   Kateryna Savchenko — Portfolio interactions
   Vanilla JS, no dependencies.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Hero load-in ---------- */
  const markLoaded = () => requestAnimationFrame(() => root.classList.add('is-loaded'));
  if (document.fonts && document.fonts.ready) {
    // Wait briefly for fonts so the headline doesn't animate in with a fallback face
    Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 600))]).then(markLoaded);
  } else {
    markLoaded();
  }

  /* ---------- Header: scrolled state + hide on scroll down ---------- */
  const header = document.querySelector('[data-header]');
  let lastY = window.scrollY;
  let ticking = false;

  const updateHeader = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    if (!body.classList.contains('nav-open')) {
      const goingDown = y > lastY && y > 400;
      header.classList.toggle('is-hidden', goingDown);
    }
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateHeader); ticking = true; }
  }, { passive: true });
  updateHeader();

  // Show the header again when keyboard focus moves into it
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));

  /* ---------- Mobile navigation ---------- */
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('site-nav');
  const toggleLabel = toggle.querySelector('.menu-toggle__label');

  const setNav = (open) => {
    body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggleLabel.textContent = open ? 'Close' : 'Menu';
    if (open) header.classList.remove('is-hidden');
  };

  toggle.addEventListener('click', () => setNav(!body.classList.contains('nav-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) {
      setNav(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => {
    if (e.matches) setNav(false);
  });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-media');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    // A fully clipped .reveal-media reports zero intersection in some browsers,
    // so its parent is observed instead and the class goes on the media itself.
    const targets = new Map();
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          targets.get(entry.target).classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach((el) => {
      const watched = el.classList.contains('reveal-media') ? el.parentElement : el;
      targets.set(watched, el);
      revealObserver.observe(watched);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Active navigation link ---------- */
  const navLinks = [...document.querySelectorAll('.nav__link')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((section) => spy.observe(section));
  }

  /* ---------- Project cursor ("View") ---------- */
  const cursor = document.querySelector('[data-cursor]');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  if (cursor && finePointer.matches) {
    const label = cursor.querySelector('.cursor__inner');
    let x = 0, y = 0, cx = 0, cy = 0, raf = null;

    const render = () => {
      const k = reduceMotion.matches ? 1 : 0.2;
      cx += (x - cx) * k;
      cy += (y - cy) * k;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = (Math.abs(x - cx) > 0.1 || Math.abs(y - cy) > 0.1) ? requestAnimationFrame(render) : null;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(render); };

    document.querySelectorAll('[data-cursor-target]').forEach((target) => {
      target.addEventListener('pointerenter', (e) => {
        label.textContent = target.dataset.cursorTarget || 'View';
        x = cx = e.clientX;
        y = cy = e.clientY;
        cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        cursor.classList.add('is-active');
      });
      target.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; queue(); });
      target.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));
    });
  }

  /* ---------- Placeholder links ---------- */
  // Links with href="#" are placeholders until real URLs are added.
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (e) => e.preventDefault());
  });

  /* ---------- Current year ---------- */
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
